import { HttpError, NetworkError, RateLimitError, TimeoutError } from './errors'
import type { HttpMethod, RetryContext, RetryPolicy } from './ports'

export interface RetryOptions {
  maxRetries?: number
  baseDelayMs?: number
  maxDelayMs?: number
  retryMethods?: readonly HttpMethod[]
  random?: () => number
}

const DEFAULT_RETRY_METHODS: readonly HttpMethod[] = ['GET', 'HEAD', 'PUT', 'DELETE']
const RETRYABLE_STATUSES = new Set([429, 502, 503, 504])

export function createDefaultRetryPolicy(options: RetryOptions = {}): RetryPolicy {
  const maxRetries = options.maxRetries ?? 3
  const baseDelayMs = options.baseDelayMs ?? 300
  const maxDelayMs = options.maxDelayMs ?? 10_000
  const retryMethods = new Set<HttpMethod>(options.retryMethods ?? DEFAULT_RETRY_METHODS)
  const random = options.random ?? Math.random

  return {
    maxRetries,
    shouldRetry(ctx: RetryContext): boolean {
      if (ctx.attempt >= maxRetries) return false
      if (ctx.request.signal?.aborted) return false
      if (!retryMethods.has(ctx.request.method)) return false

      if (ctx.error instanceof NetworkError || ctx.error instanceof TimeoutError) return true
      if (ctx.error instanceof HttpError && RETRYABLE_STATUSES.has(ctx.error.status)) return true
      return false
    },
    getDelayMs(ctx: RetryContext): number {
      if (ctx.error instanceof RateLimitError && ctx.error.retryAfterMs !== undefined) {
        return Math.min(ctx.error.retryAfterMs, maxDelayMs)
      }
      const exponential = Math.min(baseDelayMs * 2 ** ctx.attempt, maxDelayMs)
      const jitter = 0.5 + random() * 0.5
      return Math.round(exponential * jitter)
    },
  }
}
