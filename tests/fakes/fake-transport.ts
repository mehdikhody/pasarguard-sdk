import type { HttpRequest, HttpResponse, HttpTransport, StreamRequest } from '../../src/core/ports'

type RequestHandler = (req: HttpRequest) => HttpResponse<unknown> | Promise<HttpResponse<unknown>> | unknown
type StreamHandler = (req: StreamRequest) => AsyncIterable<string> | Promise<AsyncIterable<string>>

export class FakeTransport implements HttpTransport {
  readonly requests: HttpRequest[] = []
  readonly streams: StreamRequest[] = []

  private readonly requestQueue: RequestHandler[] = []
  private readonly streamQueue: StreamHandler[] = []
  private defaultHandler: RequestHandler = () => ({ status: 200, headers: new Headers(), data: {} })
  private defaultStreamHandler: StreamHandler = async function* () {}

  enqueueResponse(data: unknown, status = 200, headers?: HeadersInit): this {
    this.requestQueue.push(() => ({
      status,
      headers: new Headers(headers),
      data,
    }))
    return this
  }

  enqueueError(error: unknown): this {
    this.requestQueue.push(() => {
      throw error
    })
    return this
  }

  enqueueHandler(handler: RequestHandler): this {
    this.requestQueue.push(handler)
    return this
  }

  onRequest(handler: RequestHandler): this {
    this.defaultHandler = handler
    return this
  }

  enqueueStream(chunks: readonly string[]): this {
    this.streamQueue.push(async function* () {
      for (const chunk of chunks) {
        yield chunk
      }
    })
    return this
  }

  enqueueStreamError(error: unknown): this {
    this.streamQueue.push(() => {
      throw error
    })
    return this
  }

  onStream(handler: StreamHandler): this {
    this.defaultStreamHandler = handler
    return this
  }

  async request<T = unknown>(req: HttpRequest): Promise<T> {
    const response = await this.requestRaw<T>(req)
    return response.data
  }

  async requestRaw<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>> {
    this.requests.push(req)
    const handler = this.requestQueue.shift() ?? this.defaultHandler
    const result = await handler(req)
    if (isHttpResponse(result)) {
      return result as HttpResponse<T>
    }
    return { status: 200, headers: new Headers(), data: result as T }
  }

  async stream(req: StreamRequest): Promise<AsyncIterable<string>> {
    this.streams.push(req)
    const handler = this.streamQueue.shift() ?? this.defaultStreamHandler
    return handler(req)
  }
}

function isHttpResponse(value: unknown): value is HttpResponse<unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    'status' in value &&
    'headers' in value &&
    'data' in value &&
    value.headers instanceof Headers
  )
}
