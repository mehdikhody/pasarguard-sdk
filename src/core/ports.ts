export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD'

export type ResponseType = 'json' | 'text' | 'void' | 'headers'

export type QueryPrimitive = string | number | boolean | null | undefined

export type QueryParams = Record<string, QueryPrimitive | readonly QueryPrimitive[]>

export interface RequestOptions {
  signal?: AbortSignal
  timeoutMs?: number
  headers?: Record<string, string>
}

export interface HttpRequest {
  method: HttpMethod
  path: string
  query?: QueryParams
  headers?: Record<string, string>
  body?: unknown
  bodyType?: 'json' | 'form'
  responseType?: ResponseType
  signal?: AbortSignal
  timeoutMs?: number
  skipAuth?: boolean
}

export interface HttpResponse<T = unknown> {
  status: number
  headers: Headers
  data: T
}

export interface StreamRequest {
  method?: 'GET' | 'POST'
  path: string
  query?: QueryParams
  headers?: Record<string, string>
  signal?: AbortSignal
  skipAuth?: boolean
}

export interface HttpTransport {
  request<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>>
  stream(req: StreamRequest): Promise<AsyncIterable<string>>
}

export interface AuthStrategy {
  getAuthHeaders(signal?: AbortSignal): Promise<Record<string, string>>
  onUnauthorized?(signal?: AbortSignal): Promise<boolean>
}

export type NextHandler = (req: HttpRequest) => Promise<HttpResponse<unknown>>

export type Middleware = (req: HttpRequest, next: NextHandler) => Promise<HttpResponse<unknown>>

export interface RetryContext {
  request: HttpRequest
  error: unknown
  attempt: number
}

export interface RetryPolicy {
  readonly maxRetries: number
  shouldRetry(ctx: RetryContext): boolean
  getDelayMs(ctx: RetryContext): number
}
