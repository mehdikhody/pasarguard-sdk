import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export type GroupListQuery = NonNullable<OpQuery<'/api/groups', 'get'>>
export type GroupSimpleListQuery = NonNullable<OpQuery<'/api/groups/simple', 'get'>>

export class GroupsResource extends ResourceBase {
  create(body: OpBody<'/api/group', 'post'>, options?: RequestOptions): Promise<OpResponse<'/api/group', 'post'>> {
    return this.httpPost('/api/group', { ...options, body })
  }

  list(query?: GroupListQuery, options?: RequestOptions): Promise<OpResponse<'/api/groups', 'get'>> {
    return this.httpGet('/api/groups', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<GroupListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['GroupResponse'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const page = await this.list({ ...query, offset, limit }, options)
      return { items: page.groups, total: page.total }
    }, options)
  }

  listSimple(query?: GroupSimpleListQuery, options?: RequestOptions): Promise<OpResponse<'/api/groups/simple', 'get'>> {
    return this.httpGet('/api/groups/simple', { ...options, query: query as QueryParams })
  }

  get(groupId: number, options?: RequestOptions): Promise<OpResponse<'/api/group/{group_id}', 'get'>> {
    return this.httpGet(formatPath('/api/group/{group_id}', { group_id: groupId }), options)
  }

  update(
    groupId: number,
    body: OpBody<'/api/group/{group_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/group/{group_id}', 'put'>> {
    return this.httpPut(formatPath('/api/group/{group_id}', { group_id: groupId }), { ...options, body })
  }

  remove(groupId: number, options?: RequestOptions): Promise<void> {
    return this.httpDelete(formatPath('/api/group/{group_id}', { group_id: groupId }), {
      ...options,
      responseType: 'void',
    })
  }

  bulkAddToUsers(
    body: OpBody<'/api/groups/bulk/add', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/groups/bulk/add', 'post'>> {
    return this.httpPost('/api/groups/bulk/add', { ...options, body })
  }

  bulkRemoveFromUsers(
    body: OpBody<'/api/groups/bulk/remove', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/groups/bulk/remove', 'post'>> {
    return this.httpPost('/api/groups/bulk/remove', { ...options, body })
  }

  bulkDelete(
    body: OpBody<'/api/groups/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/groups/bulk/delete', 'post'>> {
    return this.httpPost('/api/groups/bulk/delete', { ...options, body })
  }

  bulkDisable(
    body: OpBody<'/api/groups/bulk/disable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/groups/bulk/disable', 'post'>> {
    return this.httpPost('/api/groups/bulk/disable', { ...options, body })
  }

  bulkEnable(
    body: OpBody<'/api/groups/bulk/enable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/groups/bulk/enable', 'post'>> {
    return this.httpPost('/api/groups/bulk/enable', { ...options, body })
  }
}
