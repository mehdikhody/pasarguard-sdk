import { AuthenticationError, createHttpError, NetworkError, TimeoutError } from '../core/errors'
import type { AuthStrategy, HttpRequest, HttpResponse, HttpTransport, RetryPolicy, StreamRequest } from '../core/ports'
import { serializeQuery } from '../core/query'

export type SleepFn = (ms: number, signal?: AbortSignal) => Promise<void>

export interface FetchTransportOptions {
  baseUrl: string
  auth?: AuthStrategy
  retryPolicy?: RetryPolicy | null
  sleep?: SleepFn
  defaultHeaders?: Record<string, string>
  timeoutMs?: number
  fetch?: typeof globalThis.fetch
}

interface CombinedSignal {
  signal?: AbortSignal
  didTimeout: () => boolean
  cleanup: () => void
}

function hasAuthHeader(headers?: Record<string, string>): boolean {
  if (!headers) return false
  return Object.keys(headers).some(key => {
    const lower = key.toLowerCase()
    return lower === 'authorization' || lower === 'x-api-key'
  })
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

export function combineSignals(callerSignal?: AbortSignal, timeoutMs?: number): CombinedSignal {
  if (!timeoutMs || timeoutMs <= 0) {
    return { signal: callerSignal, didTimeout: () => false, cleanup: () => {} }
  }

  const timeoutController = new AbortController()
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    timeoutController.abort(new TimeoutError('Request timed out', { timeoutMs }))
  }, timeoutMs)

  if (!callerSignal) {
    return {
      signal: timeoutController.signal,
      didTimeout: () => timedOut,
      cleanup: () => clearTimeout(timer),
    }
  }

  if (typeof AbortSignal.any === 'function') {
    return {
      signal: AbortSignal.any([callerSignal, timeoutController.signal]),
      didTimeout: () => timedOut,
      cleanup: () => clearTimeout(timer),
    }
  }

  // Fallback for Node 18 where AbortSignal.any is unavailable.
  const combined = new AbortController()
  const onCallerAbort = () => combined.abort(callerSignal.reason)
  const onTimeoutAbort = () => combined.abort(timeoutController.signal.reason)

  if (callerSignal.aborted) {
    combined.abort(callerSignal.reason)
  } else {
    callerSignal.addEventListener('abort', onCallerAbort, { once: true })
    timeoutController.signal.addEventListener('abort', onTimeoutAbort, { once: true })
  }

  return {
    signal: combined.signal,
    didTimeout: () => timedOut,
    cleanup: () => {
      clearTimeout(timer)
      callerSignal.removeEventListener('abort', onCallerAbort)
      timeoutController.signal.removeEventListener('abort', onTimeoutAbort)
    },
  }
}

function serializeBody(body: unknown, bodyType: 'json' | 'form' | undefined, headers: Headers): BodyInit | undefined {
  if (body === undefined) return undefined

  if (bodyType === 'form') {
    const params = new URLSearchParams()
    for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
      if (value !== undefined && value !== null) {
        params.append(key, String(value))
      }
    }
    if (!headers.has('content-type')) {
      headers.set('content-type', 'application/x-www-form-urlencoded')
    }
    return params
  }

  if (!headers.has('content-type')) {
    headers.set('content-type', 'application/json')
  }
  return JSON.stringify(body)
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError'
}

async function parseErrorDetail(res: Response): Promise<unknown> {
  const contentType = res.headers.get('content-type') ?? ''
  const text = await res.text()
  if (!text) return res.statusText || undefined

  if (contentType.includes('application/json')) {
    try {
      const json = JSON.parse(text) as Record<string, unknown>
      return 'detail' in json ? json.detail : json
    } catch {
      return text
    }
  }
  return text
}

async function* decodeBodyStream(body: ReadableStream<Uint8Array>): AsyncGenerator<string, void, undefined> {
  const reader = body.getReader()
  const decoder = new TextDecoder()
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      const chunk = decoder.decode(value, { stream: true })
      if (chunk) yield chunk
    }
    const tail = decoder.decode()
    if (tail) yield tail
  } finally {
    try {
      await reader.cancel()
    } catch {
      // Ignore cancellation errors on already-closed streams.
    }
    reader.releaseLock()
  }
}

export class FetchTransport implements HttpTransport {
  private readonly baseUrl: string
  private readonly auth?: AuthStrategy
  private readonly retryPolicy?: RetryPolicy | null
  private readonly sleep: SleepFn
  private readonly defaultHeaders: Record<string, string>
  private readonly defaultTimeoutMs?: number
  private readonly fetchImpl: typeof globalThis.fetch

  constructor(options: FetchTransportOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, '')
    this.auth = options.auth
    this.retryPolicy = options.retryPolicy
    this.sleep = options.sleep ?? defaultSleep
    this.defaultHeaders = { ...options.defaultHeaders }
    this.defaultTimeoutMs = options.timeoutMs
    this.fetchImpl = options.fetch ?? globalThis.fetch
    if (typeof this.fetchImpl !== 'function') {
      throw new Error('Global fetch is unavailable; provide a custom fetch implementation or Node.js 18+.')
    }
  }

  async request<T = unknown>(req: HttpRequest): Promise<T> {
    const response = await this.requestRaw<T>(req)
    return response.data
  }

  async requestRaw<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>> {
    let attempt = 0
    while (true) {
      try {
        return await this.executeOnce<T>(req, false)
      } catch (error) {
        if (!this.retryPolicy) throw error
        const ctx = { request: req, error, attempt }
        if (!this.retryPolicy.shouldRetry(ctx)) throw error
        const delayMs = this.retryPolicy.getDelayMs(ctx)
        attempt += 1
        await this.sleep(delayMs, req.signal)
      }
    }
  }

  stream(req: StreamRequest): Promise<AsyncIterable<string>> {
    return this.executeStream(req, false)
  }

  private async resolveHeaders(
    reqHeaders: Record<string, string> | undefined,
    skipAuth: boolean | undefined,
    signal: AbortSignal | undefined
  ): Promise<Headers> {
    const headers = new Headers(this.defaultHeaders)
    const shouldAttachAuth = Boolean(this.auth && !skipAuth && !hasAuthHeader(reqHeaders))
    if (shouldAttachAuth && this.auth) {
      const authHeaders = await this.auth.getAuthHeaders(signal)
      for (const [key, value] of Object.entries(authHeaders)) {
        headers.set(key, value)
      }
    }
    if (reqHeaders) {
      for (const [key, value] of Object.entries(reqHeaders)) {
        headers.set(key, value)
      }
    }
    return headers
  }

  private async executeOnce<T>(req: HttpRequest, retriedAuth: boolean): Promise<HttpResponse<T>> {
    const url = `${this.baseUrl}${req.path}${serializeQuery(req.query)}`
    const headers = await this.resolveHeaders(req.headers, req.skipAuth, req.signal)
    const body = serializeBody(req.body, req.bodyType, headers)
    const timeoutMs = req.timeoutMs ?? this.defaultTimeoutMs
    const { signal, didTimeout, cleanup } = combineSignals(req.signal, timeoutMs)

    let res: Response
    try {
      res = await this.fetchImpl(url, {
        method: req.method,
        headers,
        body,
        signal,
      })
    } catch (error) {
      if (didTimeout()) {
        throw new TimeoutError('Request timed out', { timeoutMs, cause: error })
      }
      if (req.signal?.aborted || isAbortError(error)) {
        throw error
      }
      throw new NetworkError(error instanceof Error ? error.message : 'Network request failed', { cause: error })
    } finally {
      cleanup()
    }

    if (!res.ok) {
      const detail = await parseErrorDetail(res)
      const error = createHttpError(res.status, detail, res.headers, url)
      if (
        error instanceof AuthenticationError &&
        !retriedAuth &&
        this.auth?.onUnauthorized &&
        !req.skipAuth &&
        !hasAuthHeader(req.headers)
      ) {
        const refreshed = await this.auth.onUnauthorized(req.signal)
        if (refreshed) {
          return this.executeOnce<T>(req, true)
        }
      }
      throw error
    }

    const data = await this.parseResponse<T>(res, req)
    return { status: res.status, headers: res.headers, data }
  }

  private async executeStream(req: StreamRequest, retriedAuth: boolean): Promise<AsyncIterable<string>> {
    const url = `${this.baseUrl}${req.path}${serializeQuery(req.query)}`
    const headers = await this.resolveHeaders(req.headers, req.skipAuth, req.signal)
    headers.set('Accept', 'text/event-stream')

    let res: Response
    try {
      res = await this.fetchImpl(url, {
        method: req.method ?? 'GET',
        headers,
        signal: req.signal,
      })
    } catch (error) {
      if (req.signal?.aborted || isAbortError(error)) {
        throw error
      }
      throw new NetworkError(error instanceof Error ? error.message : 'Stream request failed', { cause: error })
    }

    if (!res.ok) {
      const detail = await parseErrorDetail(res)
      const error = createHttpError(res.status, detail, res.headers, url)
      if (
        error instanceof AuthenticationError &&
        !retriedAuth &&
        this.auth?.onUnauthorized &&
        !req.skipAuth &&
        !hasAuthHeader(req.headers)
      ) {
        const refreshed = await this.auth.onUnauthorized(req.signal)
        if (refreshed) {
          return this.executeStream(req, true)
        }
      }
      throw error
    }

    if (!res.body) {
      throw new NetworkError('Stream response did not include a readable body')
    }

    return decodeBodyStream(res.body)
  }

  private async parseResponse<T>(res: Response, req: HttpRequest): Promise<T> {
    if (req.responseType === 'headers' || req.method === 'HEAD') {
      return res.headers as T
    }
    if (req.responseType === 'void' || res.status === 204) {
      return undefined as T
    }
    if (req.responseType === 'text') {
      return (await res.text()) as T
    }

    const contentType = res.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) {
      return (await res.text()) as T
    }

    const text = await res.text()
    if (!text) {
      return undefined as T
    }
    return JSON.parse(text) as T
  }
}
