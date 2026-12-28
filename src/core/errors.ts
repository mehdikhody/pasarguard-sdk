export class PasarGuardError extends Error {
  readonly cause?: unknown

  constructor(message: string, options?: { cause?: unknown }) {
    super(message)
    this.name = new.target.name
    this.cause = options?.cause
  }
}

export interface HttpErrorOptions {
  status: number
  detail: unknown
  headers?: Headers
  url?: string
  message?: string
  cause?: unknown
}

export class HttpError extends PasarGuardError {
  readonly status: number
  readonly detail: unknown
  readonly headers?: Headers
  readonly url?: string

  constructor(options: HttpErrorOptions) {
    super(options.message ?? formatHttpErrorMessage(options.status, options.detail), { cause: options.cause })
    this.status = options.status
    this.detail = options.detail
    this.headers = options.headers
    this.url = options.url
  }
}

export class AuthenticationError extends HttpError {}
export class PermissionError extends HttpError {}
export class NotFoundError extends HttpError {}
export class ConflictError extends HttpError {}
export class ValidationError extends HttpError {}

export class RateLimitError extends HttpError {
  readonly retryAfterMs?: number

  constructor(options: HttpErrorOptions & { retryAfterMs?: number }) {
    super(options)
    this.retryAfterMs = options.retryAfterMs
  }
}

export class NetworkError extends PasarGuardError {
  constructor(message = 'Network request failed', options?: { cause?: unknown }) {
    super(message, options)
  }
}

export class TimeoutError extends PasarGuardError {
  readonly timeoutMs?: number

  constructor(message = 'Request timed out', options?: { timeoutMs?: number; cause?: unknown }) {
    super(message, options)
    this.timeoutMs = options?.timeoutMs
  }
}

function formatHttpErrorMessage(status: number, detail: unknown): string {
  if (typeof detail === 'string' && detail.length > 0) {
    return `HTTP ${status}: ${detail}`
  }
  if (detail !== null && detail !== undefined) {
    try {
      return `HTTP ${status}: ${JSON.stringify(detail)}`
    } catch {
      return `HTTP ${status}`
    }
  }
  return `HTTP ${status}`
}

export function parseRetryAfterMs(headers?: Headers, now = Date.now()): number | undefined {
  const raw = headers?.get('retry-after')?.trim()
  if (!raw) return undefined

  if (/^\d+$/.test(raw)) {
    const seconds = Number(raw)
    return Number.isFinite(seconds) ? seconds * 1000 : undefined
  }

  const timestamp = Date.parse(raw)
  if (!Number.isNaN(timestamp)) {
    return Math.max(0, timestamp - now)
  }

  return undefined
}

export function createHttpError(status: number, detail: unknown, headers?: Headers, url?: string): HttpError {
  const base: HttpErrorOptions = { status, detail, headers, url }
  switch (status) {
    case 401:
      return new AuthenticationError(base)
    case 403:
      return new PermissionError(base)
    case 404:
      return new NotFoundError(base)
    case 409:
      return new ConflictError(base)
    case 422:
      return new ValidationError(base)
    case 429:
      return new RateLimitError({ ...base, retryAfterMs: parseRetryAfterMs(headers) })
    default:
      return new HttpError(base)
  }
}
