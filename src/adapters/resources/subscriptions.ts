import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export interface SubscriptionHeaders {
  userAgent?: string
  hwid?: string
  deviceOs?: string
  verOs?: string
  deviceModel?: string
}

export type SubscriptionUsageQuery = NonNullable<OpQuery<'/sub/{token}/usage', 'get'>>

function toSubHeaders(input?: SubscriptionHeaders, extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = { ...extra }
  if (input?.userAgent !== undefined) headers['user-agent'] = input.userAgent
  if (input?.hwid !== undefined) headers['X-HWID'] = input.hwid
  if (input?.deviceOs !== undefined) headers['X-Device-OS'] = input.deviceOs
  if (input?.verOs !== undefined) headers['X-Ver-OS'] = input.verOs
  if (input?.deviceModel !== undefined) headers['X-Device-Model'] = input.deviceModel
  return headers
}

export class SubscriptionsResource extends ResourceBase {
  get(token: string, client?: SubscriptionHeaders, options?: RequestOptions): Promise<string> {
    return this.getText(formatPath('/sub/{token}/', { token }), client, options)
  }

  getHeaders(token: string, userAgent?: string, options?: RequestOptions): Promise<Headers> {
    return this.httpHead(formatPath('/sub/{token}/', { token }), {
      ...options,
      headers: toSubHeaders(userAgent !== undefined ? { userAgent } : undefined, options?.headers),
      skipAuth: true,
    })
  }

  getInfo(token: string, options?: RequestOptions): Promise<OpResponse<'/sub/{token}/info', 'get'>> {
    return this.httpGet(formatPath('/sub/{token}/info', { token }), { ...options, skipAuth: true })
  }

  getRaw(token: string, options?: RequestOptions): Promise<OpResponse<'/sub/{token}/raw', 'get'>> {
    return this.httpGet(formatPath('/sub/{token}/raw', { token }), { ...options, skipAuth: true })
  }

  getApps(token: string, options?: RequestOptions): Promise<OpResponse<'/sub/{token}/apps', 'get'>> {
    return this.httpGet(formatPath('/sub/{token}/apps', { token }), { ...options, skipAuth: true })
  }

  getUsage(
    token: string,
    query?: SubscriptionUsageQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/sub/{token}/usage', 'get'>> {
    return this.httpGet(formatPath('/sub/{token}/usage', { token }), {
      ...options,
      query: query as QueryParams,
      skipAuth: true,
    })
  }

  getByClientType(
    token: string,
    clientType: Schemas['ConfigFormat'],
    client?: Omit<SubscriptionHeaders, 'userAgent'>,
    options?: RequestOptions
  ): Promise<string> {
    return this.getText(formatPath('/sub/{token}/{client_type}', { token, client_type: clientType }), client, options)
  }

  private getText(path: string, client?: SubscriptionHeaders, options?: RequestOptions): Promise<string> {
    return this.httpGet<string>(path, {
      ...options,
      headers: toSubHeaders(client, options?.headers),
      responseType: 'text',
      skipAuth: true,
    })
  }
}
