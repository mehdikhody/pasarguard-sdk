import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export type CoreListQuery = NonNullable<OpQuery<'/api/cores', 'get'>>
export type CoreSimpleListQuery = NonNullable<OpQuery<'/api/cores/simple', 'get'>>

export class CoresResource extends ResourceBase {
  create(body: OpBody<'/api/core', 'post'>, options?: RequestOptions): Promise<OpResponse<'/api/core', 'post'>> {
    return this.httpPost('/api/core', { ...options, body })
  }

  scanRealityTarget(
    body: OpBody<'/api/core/reality-scan', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/core/reality-scan', 'post'>> {
    return this.httpPost('/api/core/reality-scan', { ...options, body })
  }

  reorder(body: OpBody<'/api/cores/order', 'put'>, options?: RequestOptions): Promise<void> {
    return this.httpPut('/api/cores/order', { ...options, body, responseType: 'void' })
  }

  get(coreId: number, options?: RequestOptions): Promise<OpResponse<'/api/core/{core_id}', 'get'>> {
    return this.httpGet(formatPath('/api/core/{core_id}', { core_id: coreId }), options)
  }

  update(
    coreId: number,
    params: OpQuery<'/api/core/{core_id}', 'put'> & { body: OpBody<'/api/core/{core_id}', 'put'> },
    options?: RequestOptions
  ): Promise<OpResponse<'/api/core/{core_id}', 'put'>> {
    const { body, ...query } = params
    return this.httpPut(formatPath('/api/core/{core_id}', { core_id: coreId }), {
      ...options,
      query: query as QueryParams,
      body,
    })
  }

  remove(coreId: number, query?: OpQuery<'/api/core/{core_id}', 'delete'>, options?: RequestOptions): Promise<void> {
    return this.httpDelete(formatPath('/api/core/{core_id}', { core_id: coreId }), {
      ...options,
      query: query as QueryParams,
      responseType: 'void',
    })
  }

  list(query?: CoreListQuery, options?: RequestOptions): Promise<OpResponse<'/api/cores', 'get'>> {
    return this.httpGet('/api/cores', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<CoreListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['CoreResponse'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const page = await this.list({ ...query, offset, limit }, options)
      return { items: page.cores, total: page.count }
    }, options)
  }

  listSimple(query?: CoreSimpleListQuery, options?: RequestOptions): Promise<OpResponse<'/api/cores/simple', 'get'>> {
    return this.httpGet('/api/cores/simple', { ...options, query: query as QueryParams })
  }

  restart(coreId: number, options?: RequestOptions): Promise<void> {
    return this.httpPost(formatPath('/api/core/{core_id}/restart', { core_id: coreId }), {
      ...options,
      responseType: 'void',
    })
  }

  bulkDelete(
    body: OpBody<'/api/cores/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/cores/bulk/delete', 'post'>> {
    return this.httpPost('/api/cores/bulk/delete', { ...options, body })
  }
}
