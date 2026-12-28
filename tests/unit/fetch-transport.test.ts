import { describe, expect, it, vi } from 'vitest'

import { FetchTransport } from '../../src/adapters/http/fetch-transport'
import { TimeoutError, ValidationError } from '../../src/core/errors'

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
  it('handles JSON, form-urlencoded, 204 void, HEAD headers, and text responses', async () => {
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
        headers: { 'content-type': 'application/json' },
      })
    }) as unknown as typeof globalThis.fetch

    const transport = new FetchTransport({ baseUrl: 'https://panel.local/', fetch: mockFetch })

    const form = await transport.request<{ access_token: string }>({
      method: 'POST',
      path: '/api/admin/token',
      body: { username: 'a', password: 'b' },
      bodyType: 'form',
    })
    expect(form.data.access_token).toBe('tok')

    const empty = await transport.request({ method: 'DELETE', path: '/api/void', responseType: 'void' })
    expect(empty.data).toBeUndefined()

    const head = await transport.request<Headers>({ method: 'HEAD', path: '/sub/t/', responseType: 'headers' })
    expect(head.data.get('x-sub')).toBe('ok')

    const text = await transport.request<string>({ method: 'GET', path: '/api/text', responseType: 'text' })
    expect(text.data).toBe('plain body')

    const json = await transport.request<{ ok: boolean }>({ method: 'GET', path: '/api/ok' })
    expect(json.data.ok).toBe(true)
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

  it('streams chunks and releases the reader on early break', async () => {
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
    const mockFetch = vi.fn(async () => new Response(stream, { status: 200 })) as unknown as typeof globalThis.fetch
    const transport = new FetchTransport({ baseUrl: 'https://panel.local', fetch: mockFetch })

    const chunks = await transport.stream({ path: '/api/node/1/logs' })
    const collected: string[] = []
    for await (const chunk of chunks) {
      collected.push(chunk)
      break
    }

    expect(collected).toEqual(['data: one\n\n'])
    expect(cancelled).toBe(true)

    const mockFull = vi.fn(
      async () => new Response(makeStream(['a', 'b']), { status: 200 })
    ) as unknown as typeof globalThis.fetch
    const fullTransport = new FetchTransport({ baseUrl: 'https://panel.local', fetch: mockFull })
    const all: string[] = []
    for await (const chunk of await fullTransport.stream({ path: '/api/node/2/logs' })) {
      all.push(chunk)
    }
    expect(all.join('')).toBe('ab')
  })
})
