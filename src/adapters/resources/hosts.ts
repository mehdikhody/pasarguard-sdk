import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export type HostListQuery = NonNullable<OpQuery<'/api/hosts', 'get'>>

export class HostsResource extends ResourceBase {
  create(body: OpBody<'/api/host/', 'post'>, options?: RequestOptions): Promise<OpResponse<'/api/host/', 'post'>> {
    // Panel OpenAPI defines the trailing slash on POST /api/host/.
    return this.httpPost('/api/host/', { ...options, body })
  }

  get(hostId: number, options?: RequestOptions): Promise<OpResponse<'/api/host/{host_id}', 'get'>> {
    return this.httpGet(formatPath('/api/host/{host_id}', { host_id: hostId }), options)
  }

  update(
    hostId: number,
    body: OpBody<'/api/host/{host_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/host/{host_id}', 'put'>> {
    return this.httpPut(formatPath('/api/host/{host_id}', { host_id: hostId }), { ...options, body })
  }

  remove(hostId: number, options?: RequestOptions): Promise<void> {
    return this.httpDelete(formatPath('/api/host/{host_id}', { host_id: hostId }), { ...options, responseType: 'void' })
  }

  list(query?: HostListQuery, options?: RequestOptions): Promise<OpResponse<'/api/hosts', 'get'>> {
    return this.httpGet('/api/hosts', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<HostListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['BaseHost'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const items = await this.list({ ...query, offset, limit }, options)
      return { items }
    }, options)
  }

  updateAll(body: OpBody<'/api/hosts', 'put'>, options?: RequestOptions): Promise<OpResponse<'/api/hosts', 'put'>> {
    return this.httpPut('/api/hosts', { ...options, body })
  }

  bulkDelete(
    body: OpBody<'/api/hosts/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/hosts/bulk/delete', 'post'>> {
    return this.httpPost('/api/hosts/bulk/delete', { ...options, body })
  }

  bulkDisable(
    body: OpBody<'/api/hosts/bulk/disable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/hosts/bulk/disable', 'post'>> {
    return this.httpPost('/api/hosts/bulk/disable', { ...options, body })
  }

  bulkEnable(
    body: OpBody<'/api/hosts/bulk/enable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/hosts/bulk/enable', 'post'>> {
    return this.httpPost('/api/hosts/bulk/enable', { ...options, body })
  }
}
