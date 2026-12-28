import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export type ApiKeyListQuery = NonNullable<OpQuery<'/api/api_keys', 'get'>>

export class ApiKeysResource extends ResourceBase {
  create(body: OpBody<'/api/api_key', 'post'>, options?: RequestOptions): Promise<OpResponse<'/api/api_key', 'post'>> {
    return this.httpPost('/api/api_key', { ...options, body })
  }

  list(query?: ApiKeyListQuery, options?: RequestOptions): Promise<OpResponse<'/api/api_keys', 'get'>> {
    return this.httpGet('/api/api_keys', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<ApiKeyListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['APIKeyResponse'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const page = await this.list({ ...query, offset, limit }, options)
      return { items: page.api_keys, total: page.total }
    }, options)
  }

  get(keyId: number, options?: RequestOptions): Promise<OpResponse<'/api/api_key/{key_id}', 'get'>> {
    return this.httpGet(formatPath('/api/api_key/{key_id}', { key_id: keyId }), options)
  }

  update(
    keyId: number,
    body: OpBody<'/api/api_key/{key_id}', 'patch'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/api_key/{key_id}', 'patch'>> {
    return this.httpPatch(formatPath('/api/api_key/{key_id}', { key_id: keyId }), { ...options, body })
  }

  remove(keyId: number, options?: RequestOptions): Promise<void> {
    return this.httpDelete(formatPath('/api/api_key/{key_id}', { key_id: keyId }), { ...options, responseType: 'void' })
  }

  revoke(keyId: number, options?: RequestOptions): Promise<OpResponse<'/api/api_key/{key_id}/revoke', 'post'>> {
    return this.httpPost(formatPath('/api/api_key/{key_id}/revoke', { key_id: keyId }), options)
  }

  bulkDelete(
    body: OpBody<'/api/api_keys/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/api_keys/bulk/delete', 'post'>> {
    return this.httpPost('/api/api_keys/bulk/delete', { ...options, body })
  }
}
