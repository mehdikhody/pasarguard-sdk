import { describe, expect, it, vi } from 'vitest'

import { composeMiddleware, createAuthMiddleware, createRetryMiddleware } from '../../src/adapters/http/middleware'
import { AuthenticationError, createHttpError, NetworkError, RateLimitError, TimeoutError } from '../../src/core/errors'
import type { AuthStrategy, HttpRequest, HttpResponse } from '../../src/core/ports'
import { createDefaultRetryPolicy } from '../../src/core/retry'

const baseReq: HttpRequest = { method: 'GET', path: '/api/users' }
const okRes: HttpResponse = { status: 200, headers: new Headers(), data: { ok: true } }

describe('composeMiddleware', () => {
  it('executes middleware in onion order', async () => {
    const order: string[] = []
    const composed = composeMiddleware(
      [
        async (req, next) => {
          order.push('m1:before')
          const res = await next(req)
          order.push('m1:after')
          return res
        },
        async (req, next) => {
          order.push('m2:before')
          const res = await next(req)
          order.push('m2:after')
          return res
        },
      ],
      async () => {
        order.push('terminal')
        return okRes
      }
    )

    await composed(baseReq)
    expect(order).toEqual(['m1:before', 'm2:before', 'terminal', 'm2:after', 'm1:after'])
  })
})

describe('createAuthMiddleware', () => {
  it('refreshes and replays once on 401, without looping on repeated 401', async () => {
    let token = 'expired'
    const auth: AuthStrategy = {
      getAuthHeaders: vi.fn(async () => ({ Authorization: `Bearer ${token}` })),
      onUnauthorized: vi.fn(async () => {
        token = 'fresh'
        return true
      }),
    }

    const next = vi
      .fn()
      .mockRejectedValueOnce(new AuthenticationError({ status: 401, detail: 'expired' }))
      .mockResolvedValueOnce(okRes)

    const middleware = createAuthMiddleware(auth)
    const res = await middleware(baseReq, next)

    expect(res).toBe(okRes)
    expect(auth.onUnauthorized).toHaveBeenCalledTimes(1)
    expect(next).toHaveBeenCalledTimes(2)
    expect(next.mock.calls[1][0].headers).toEqual({ Authorization: 'Bearer fresh' })

    const always401 = vi.fn().mockRejectedValue(new AuthenticationError({ status: 401, detail: 'still bad' }))
    await expect(middleware(baseReq, always401)).rejects.toBeInstanceOf(AuthenticationError)
    expect(always401).toHaveBeenCalledTimes(2)
  })

  it('skips auth injection when skipAuth or explicit auth header is present', async () => {
    const auth: AuthStrategy = { getAuthHeaders: vi.fn(async () => ({ Authorization: 'Bearer auto' })) }
    const next = vi.fn(async () => okRes)
    const middleware = createAuthMiddleware(auth)

    await middleware({ ...baseReq, skipAuth: true }, next)
    await middleware({ ...baseReq, headers: { 'x-api-key': 'manual' } }, next)

    expect(auth.getAuthHeaders).not.toHaveBeenCalled()
  })
})

describe('createRetryMiddleware', () => {
  it('retries 503, 429, NetworkError, and TimeoutError on idempotent methods', async () => {
    const sleep = vi.fn(async () => {})
    const policy = createDefaultRetryPolicy({ maxRetries: 4, baseDelayMs: 100, random: () => 0.5 })
    const middleware = createRetryMiddleware(policy, sleep)

    const next = vi
      .fn()
      .mockRejectedValueOnce(createHttpError(503, 'unavailable'))
      .mockRejectedValueOnce(new RateLimitError({ status: 429, detail: 'limit', retryAfterMs: 250 }))
      .mockRejectedValueOnce(new NetworkError('reset'))
      .mockRejectedValueOnce(new TimeoutError('timeout'))
      .mockResolvedValueOnce(okRes)

    const res = await middleware(baseReq, next)
    expect(res).toBe(okRes)
    expect(next).toHaveBeenCalledTimes(5)
    expect(sleep).toHaveBeenNthCalledWith(2, 250, undefined)
  })

  it('does not retry 400, 404, POST, or aborted requests', async () => {
    const sleep = vi.fn(async () => {})
    const policy = createDefaultRetryPolicy({ maxRetries: 3 })
    const middleware = createRetryMiddleware(policy, sleep)

    const err400 = vi.fn().mockRejectedValue(createHttpError(400, 'bad'))
    await expect(middleware(baseReq, err400)).rejects.toThrow(/400/)
    expect(err400).toHaveBeenCalledTimes(1)

    const err404 = vi.fn().mockRejectedValue(createHttpError(404, 'missing'))
    await expect(middleware(baseReq, err404)).rejects.toThrow(/404/)
    expect(err404).toHaveBeenCalledTimes(1)

    const post503 = vi.fn().mockRejectedValue(createHttpError(503, 'unavailable'))
    await expect(middleware({ method: 'POST', path: '/api/user' }, post503)).rejects.toThrow(/503/)
    expect(post503).toHaveBeenCalledTimes(1)

    const controller = new AbortController()
    controller.abort()
    const aborted = vi.fn().mockRejectedValue(new NetworkError('aborted'))
    await expect(middleware({ ...baseReq, signal: controller.signal }, aborted)).rejects.toBeInstanceOf(NetworkError)
    expect(aborted).toHaveBeenCalledTimes(1)
    expect(sleep).not.toHaveBeenCalled()
  })
})
