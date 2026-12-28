import type { HttpMethod, HttpRequest, HttpTransport, QueryParams, RequestOptions } from '../../core/ports'
import { buildPath } from '../../core/query'
import type { EntityRef } from '../../schema/types'

export type ResourceRequestConfig = RequestOptions & {
  query?: QueryParams
  body?: unknown
  bodyType?: 'json' | 'form'
  responseType?: HttpRequest['responseType']
  skipAuth?: boolean
}

export function entityPath(prefix: string, ref: EntityRef, suffix = ''): string {
  const base = typeof ref === 'number' ? `${prefix}/by-id/${ref}` : `${prefix}/by-username/${encodeURIComponent(ref)}`
  return `${base}${suffix}`
}

export function formatPath(template: string, params: Record<string, string | number>): string {
  return buildPath(template, params)
}

export abstract class ResourceBase {
  protected readonly transport: HttpTransport

  constructor(transport: HttpTransport) {
    this.transport = transport
  }

  protected async send<T>(method: HttpMethod, path: string, config: ResourceRequestConfig = {}): Promise<T> {
    const res = await this.transport.request<T>({
      method,
      path,
      query: config.query,
      headers: config.headers,
      body: config.body,
      bodyType: config.bodyType,
      responseType: config.responseType,
      signal: config.signal,
      timeoutMs: config.timeoutMs,
      skipAuth: config.skipAuth,
    })
    return res.data
  }

  protected httpGet<T>(path: string, config?: ResourceRequestConfig): Promise<T> {
    return this.send<T>('GET', path, config)
  }

  protected httpPost<T>(path: string, config?: ResourceRequestConfig): Promise<T> {
    return this.send<T>('POST', path, config)
  }

  protected httpPut<T>(path: string, config?: ResourceRequestConfig): Promise<T> {
    return this.send<T>('PUT', path, config)
  }

  protected httpPatch<T>(path: string, config?: ResourceRequestConfig): Promise<T> {
    return this.send<T>('PATCH', path, config)
  }

  protected httpDelete<T>(path: string, config?: ResourceRequestConfig): Promise<T> {
    return this.send<T>('DELETE', path, config)
  }

  protected httpHead(path: string, config?: ResourceRequestConfig): Promise<Headers> {
    return this.send<Headers>('HEAD', path, { ...config, responseType: 'headers' })
  }
}
