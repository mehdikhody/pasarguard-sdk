import { AuthenticationError } from '../../core/errors'
import type {
  AuthStrategy,
  HttpRequest,
  HttpResponse,
  HttpTransport,
  Middleware,
  StreamRequest,
} from '../../core/ports'
import { composeMiddleware, hasAuthHeader } from './middleware'

export class PipelineTransport implements HttpTransport {
  private readonly inner: HttpTransport
  private readonly pipeline: (req: HttpRequest) => Promise<HttpResponse<unknown>>
  private readonly auth?: AuthStrategy

  constructor(inner: HttpTransport, middlewares: readonly Middleware[], auth?: AuthStrategy) {
    this.inner = inner
    this.auth = auth
    this.pipeline = composeMiddleware(middlewares, req => inner.request(req))
  }

  request<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>> {
    return this.pipeline(req) as Promise<HttpResponse<T>>
  }

  async stream(req: StreamRequest): Promise<AsyncIterable<string>> {
    if (!this.auth || req.skipAuth || hasAuthHeader(req.headers)) {
      return this.inner.stream(req)
    }

    const authHeaders = await this.auth.getAuthHeaders(req.signal)
    try {
      return await this.inner.stream({ ...req, headers: { ...authHeaders, ...req.headers } })
    } catch (error) {
      if (error instanceof AuthenticationError && this.auth.onUnauthorized) {
        const refreshed = await this.auth.onUnauthorized(req.signal)
        if (refreshed) {
          const nextHeaders = await this.auth.getAuthHeaders(req.signal)
          return this.inner.stream({ ...req, headers: { ...nextHeaders, ...req.headers } })
        }
      }
      throw error
    }
  }
}
