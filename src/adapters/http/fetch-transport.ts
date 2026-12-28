import { createHttpError, NetworkError, TimeoutError } from '../../core/errors'
import type { HttpRequest, HttpResponse, HttpTransport, StreamRequest } from '../../core/ports'
import { serializeQuery } from '../../core/query'

export interface FetchTransportOptions {
  baseUrl: string
  defaultHeaders?: Record<string, string>
  timeoutMs?: number
  fetch?: typeof globalThis.fetch
}

interface CombinedSignal {
  signal?: AbortSignal
  didTimeout: () => boolean
  cleanup: () => void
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
  private readonly defaultHeaders: Record<string, string>
  private readonly defaultTimeoutMs?: number
  private readonly fetchImpl: typeof globalThis.fetch

  constructor(options: FetchTransportOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, '')
    this.defaultHeaders = { ...options.defaultHeaders }
    this.defaultTimeoutMs = options.timeoutMs
    this.fetchImpl = options.fetch ?? globalThis.fetch
    if (typeof this.fetchImpl !== 'function') {
      throw new Error('Global fetch is unavailable; provide a custom fetch implementation or Node.js 18+.')
    }
  }

  async request<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>> {
    const url = `${this.baseUrl}${req.path}${serializeQuery(req.query)}`
    const headers = new Headers(this.defaultHeaders)
    if (req.headers) {
      for (const [key, value] of Object.entries(req.headers)) {
        headers.set(key, value)
      }
    }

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
      throw createHttpError(res.status, detail, res.headers, url)
    }

    const data = await this.parseResponse<T>(res, req)
    return { status: res.status, headers: res.headers, data }
  }

  async stream(req: StreamRequest): Promise<AsyncIterable<string>> {
    const url = `${this.baseUrl}${req.path}${serializeQuery(req.query)}`
    const headers = new Headers(this.defaultHeaders)
    headers.set('Accept', 'text/event-stream')
    if (req.headers) {
      for (const [key, value] of Object.entries(req.headers)) {
        headers.set(key, value)
      }
    }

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
      throw createHttpError(res.status, detail, res.headers, url)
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
