import { AuthenticationError } from '../../core/errors'
import type { AuthStrategy, HttpRequest, Middleware, NextHandler, RetryPolicy } from '../../core/ports'

export function composeMiddleware(middlewares: readonly Middleware[], terminal: NextHandler): NextHandler {
  return middlewares.reduceRight<NextHandler>((next, middleware) => req => middleware(req, next), terminal)
}

export function hasAuthHeader(headers?: Record<string, string>): boolean {
  if (!headers) return false
  return Object.keys(headers).some(key => {
    const lower = key.toLowerCase()
    return lower === 'authorization' || lower === 'x-api-key'
  })
}

export function createAuthMiddleware(auth: AuthStrategy): Middleware {
  return async (req: HttpRequest, next: NextHandler) => {
    if (req.skipAuth || hasAuthHeader(req.headers)) {
      return next(req)
    }

    const authHeaders = await auth.getAuthHeaders(req.signal)
    const authedRequest: HttpRequest = {
      ...req,
      headers: { ...authHeaders, ...req.headers },
    }

    try {
      return await next(authedRequest)
    } catch (error) {
      if (error instanceof AuthenticationError && auth.onUnauthorized) {
        const refreshed = await auth.onUnauthorized(req.signal)
        if (refreshed) {
          const nextHeaders = await auth.getAuthHeaders(req.signal)
          return next({
            ...req,
            headers: { ...nextHeaders, ...req.headers },
          })
        }
      }
      throw error
    }
  }
}

export function defaultSleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (ms <= 0) return Promise.resolve()
  if (signal?.aborted) {
    return Promise.reject(signal.reason ?? new DOMException('The operation was aborted.', 'AbortError'))
  }

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)

    const onAbort = () => {
      clearTimeout(timer)
      reject(signal?.reason ?? new DOMException('The operation was aborted.', 'AbortError'))
    }

    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

export function createRetryMiddleware(
  policy: RetryPolicy,
  sleep: (ms: number, signal?: AbortSignal) => Promise<void> = defaultSleep
): Middleware {
  return async (req: HttpRequest, next: NextHandler) => {
    let attempt = 0
    while (true) {
      try {
        return await next(req)
      } catch (error) {
        const ctx = { request: req, error, attempt }
        if (!policy.shouldRetry(ctx)) throw error
        const delayMs = policy.getDelayMs(ctx)
        attempt += 1
        await sleep(delayMs, req.signal)
      }
    }
  }
}
