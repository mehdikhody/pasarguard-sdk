import { describe, expect, it, vi } from 'vitest'

import { AuthenticationError, TimeoutError, ValidationError } from '../../src/core/errors'
import type { AuthStrategy } from '../../src/core/ports'
import { createDefaultRetryPolicy } from '../../src/core/retry'
import { FetchTransport } from '../../src/transport/fetch-transport'

function makeStream(chunks: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder()
  return new ReadableStream({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk))
      }
      controller.close()
    },
  })
}

describe('FetchTransport', () => {
  it('handles JSON, form-urlencoded, 204 void, HEAD headers, text, and requestRaw responses', async () => {
    const mockFetch = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
      const url = String(input)
      if (url.endsWith('/api/admin/token')) {
        expect(init?.body).toBeInstanceOf(URLSearchParams)
        expect(new Headers(init?.headers).get('content-type')).toBe('application/x-www-form-urlencoded')
        return new Response(JSON.stringify({ access_token: 'tok' }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      if (url.endsWith('/api/void')) {
        return new Response(null, { status: 204 })
      }
      if (init?.method === 'HEAD') {
        return new Response(null, { status: 200, headers: { 'x-sub': 'ok' } })
      }
      if (url.endsWith('/api/text')) {
        return new Response('plain body', { status: 200, headers: { 'content-type': 'text/plain' } })
      }
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json', 'x-req': '1' },
      })
    }) as unknown as typeof globalThis.fetch

    const transport = new FetchTransport({ baseUrl: 'https://panel.local/', fetch: mockFetch })

    const form = await transport.request<{ access_token: string }>({
      method: 'POST',
      path: '/api/admin/token',
      body: { username: 'a', password: 'b' },
      bodyType: 'form',
    })
    expect(form.access_token).toBe('tok')

    const empty = await transport.request({ method: 'DELETE', path: '/api/void', responseType: 'void' })
    expect(empty).toBeUndefined()

    const head = await transport.request<Headers>({ method: 'HEAD', path: '/sub/t/', responseType: 'headers' })
    expect(head.get('x-sub')).toBe('ok')

    const text = await transport.request<string>({ method: 'GET', path: '/api/text', responseType: 'text' })
    expect(text).toBe('plain body')

    const raw = await transport.requestRaw<{ ok: boolean }>({ method: 'GET', path: '/api/ok' })
    expect(raw.status).toBe(200)
    expect(raw.headers.get('x-req')).toBe('1')
    expect(raw.data.ok).toBe(true)
  })

  it('parses JSON detail errors and non-JSON error bodies', async () => {
    const mockFetch = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ detail: { username: 'required' } }), {
          status: 422,
          headers: { 'content-type': 'application/json' },
        })
      )
      .mockResolvedValueOnce(
        new Response('Bad Gateway', { status: 502, headers: { 'content-type': 'text/plain' } })
      ) as unknown as typeof globalThis.fetch

    const transport = new FetchTransport({ baseUrl: 'https://panel.local', fetch: mockFetch })

    await expect(transport.request({ method: 'POST', path: '/api/user', body: {} })).rejects.toBeInstanceOf(
      ValidationError
    )
    await expect(transport.request({ method: 'GET', path: '/api/users' })).rejects.toThrow(/Bad Gateway/)
  })

  it('maps request timeouts to TimeoutError', async () => {
    const mockFetch = vi.fn((_url: string | URL | Request, init?: RequestInit) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init.signal?.reason ?? new Error('aborted')))
      })
    }) as unknown as typeof globalThis.fetch

    const transport = new FetchTransport({ baseUrl: 'https://panel.local', timeoutMs: 15, fetch: mockFetch })
    await expect(transport.request({ method: 'GET', path: '/api/slow' })).rejects.toBeInstanceOf(TimeoutError)
  })

  it('injects auth headers, skips when skipAuth or explicit auth header is set, and refreshes once on 401', async () => {
    let token = 'expired'
    const auth: AuthStrategy = {
      getAuthHeaders: vi.fn(async () => ({ Authorization: `Bearer ${token}` })),
      onUnauthorized: vi.fn(async () => {
        token = 'fresh'
        return true
      }),
    }

    const mockFetch = vi
      .fn<(input: string | URL | Request, init?: RequestInit) => Promise<Response>>()
      .mockResolvedValueOnce(new Response('unauthorized', { status: 401 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } })
      )
      .mockResolvedValueOnce(new Response('still unauthorized', { status: 401 }))
      .mockResolvedValueOnce(new Response('still unauthorized', { status: 401 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ public: true }), { status: 200, headers: { 'content-type': 'application/json' } })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ manual: true }), { status: 200, headers: { 'content-type': 'application/json' } })
      )

    const transport = new FetchTransport({ baseUrl: 'https://panel.local', auth, fetch: mockFetch })

    const res = await transport.request<{ ok: boolean }>({ method: 'GET', path: '/api/users' })
    expect(res.ok).toBe(true)
    expect(auth.onUnauthorized).toHaveBeenCalledTimes(1)
    expect(new Headers(mockFetch.mock.calls[1][1]?.headers).get('authorization')).toBe('Bearer fresh')

    await expect(transport.request({ method: 'GET', path: '/api/users' })).rejects.toBeInstanceOf(AuthenticationError)
    expect(auth.onUnauthorized).toHaveBeenCalledTimes(2)

    await transport.request({ method: 'GET', path: '/health', skipAuth: true })
    await transport.request({ method: 'GET', path: '/api/users', headers: { 'x-api-key': 'manual' } })
    expect(auth.getAuthHeaders).toHaveBeenCalledTimes(4)
  })

  it('retries 503, 429, network errors, and timeouts on idempotent methods only', async () => {
    const sleep = vi.fn(async () => {})
    const retryPolicy = createDefaultRetryPolicy({ maxRetries: 4, baseDelayMs: 100, random: () => 0.5 })
    const mockFetch = vi
      .fn()
      .mockResolvedValueOnce(new Response('unavailable', { status: 503 }))
      .mockResolvedValueOnce(new Response('limit', { status: 429, headers: { 'retry-after': '1' } }))
      .mockRejectedValueOnce(new TypeError('socket hang up'))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } })
      )
      .mockResolvedValueOnce(new Response('bad', { status: 400 }))
      .mockResolvedValueOnce(new Response('missing', { status: 404 }))
      .mockResolvedValueOnce(new Response('unavailable', { status: 503 })) as unknown as typeof globalThis.fetch

    const transport = new FetchTransport({ baseUrl: 'https://panel.local', retryPolicy, sleep, fetch: mockFetch })

    const res = await transport.request<{ ok: boolean }>({ method: 'GET', path: '/api/users' })
    expect(res.ok).toBe(true)
    expect(mockFetch).toHaveBeenCalledTimes(4)
    expect(sleep).toHaveBeenNthCalledWith(2, 1000, undefined)

    await expect(transport.request({ method: 'GET', path: '/api/users' })).rejects.toThrow(/400/)
    await expect(transport.request({ method: 'GET', path: '/api/users' })).rejects.toThrow(/404/)
    await expect(transport.request({ method: 'POST', path: '/api/user', body: {} })).rejects.toThrow(/503/)

    const controller = new AbortController()
    controller.abort()
    const abortedFetch = vi.fn().mockRejectedValue(new TypeError('aborted')) as unknown as typeof globalThis.fetch
    const abortedTransport = new FetchTransport({
      baseUrl: 'https://panel.local',
      retryPolicy,
      sleep,
      fetch: abortedFetch,
    })
    await expect(
      abortedTransport.request({ method: 'GET', path: '/api/users', signal: controller.signal })
    ).rejects.toThrow()
    expect(abortedFetch).toHaveBeenCalledTimes(1)
  })

  it('refreshes auth once on 401 for SSE streams and releases readers on early break', async () => {
    let token = 'stale'
    const auth: AuthStrategy = {
      getAuthHeaders: vi.fn(async () => ({ Authorization: `Bearer ${token}` })),
      onUnauthorized: vi.fn(async () => {
        token = 'fresh'
        return true
      }),
    }

    let cancelled = false
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        const enc = new TextEncoder()
        controller.enqueue(enc.encode('data: one\n\n'))
        controller.enqueue(enc.encode('data: two\n\n'))
      },
      cancel() {
        cancelled = true
      },
    })

    const mockFetch = vi
      .fn<(input: string | URL | Request, init?: RequestInit) => Promise<Response>>()
      .mockResolvedValueOnce(new Response('unauthorized', { status: 401 }))
      .mockResolvedValueOnce(new Response(stream, { status: 200 }))
      .mockResolvedValueOnce(new Response(makeStream(['a', 'b']), { status: 200 }))

    const transport = new FetchTransport({ baseUrl: 'https://panel.local', auth, fetch: mockFetch })

    const chunks = await transport.stream({ path: '/api/node/1/logs' })
    const collected: string[] = []
    for await (const chunk of chunks) {
      collected.push(chunk)
      break
    }

    expect(collected).toEqual(['data: one\n\n'])
    expect(cancelled).toBe(true)
    expect(auth.onUnauthorized).toHaveBeenCalledTimes(1)
    expect(new Headers(mockFetch.mock.calls[1][1]?.headers).get('authorization')).toBe('Bearer fresh')

    const all: string[] = []
    for await (const chunk of await transport.stream({ path: '/api/node/2/logs' })) {
      all.push(chunk)
    }
    expect(all.join('')).toBe('ab')
  })
})
