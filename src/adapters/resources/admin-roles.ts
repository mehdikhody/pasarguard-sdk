import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export type AdminRoleListQuery = NonNullable<OpQuery<'/api/admin-roles', 'get'>>

export class AdminRolesResource extends ResourceBase {
  list(query?: AdminRoleListQuery, options?: RequestOptions): Promise<OpResponse<'/api/admin-roles', 'get'>> {
    return this.httpGet('/api/admin-roles', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<AdminRoleListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['AdminRoleResponse'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const page = await this.list({ ...query, offset, limit }, options)
      return { items: page.roles, total: page.total }
    }, options)
  }

  listSimple(options?: RequestOptions): Promise<OpResponse<'/api/admin-roles/simple', 'get'>> {
    return this.httpGet('/api/admin-roles/simple', options)
  }

  get(roleId: number, options?: RequestOptions): Promise<OpResponse<'/api/admin-role/{role_id}', 'get'>> {
    return this.httpGet(formatPath('/api/admin-role/{role_id}', { role_id: roleId }), options)
  }

  create(
    body: OpBody<'/api/admin-role', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin-role', 'post'>> {
    return this.httpPost('/api/admin-role', { ...options, body })
  }

  update(
    roleId: number,
    body: OpBody<'/api/admin-role/{role_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin-role/{role_id}', 'put'>> {
    return this.httpPut(formatPath('/api/admin-role/{role_id}', { role_id: roleId }), { ...options, body })
  }

  remove(roleId: number, options?: RequestOptions): Promise<void> {
    return this.httpDelete(formatPath('/api/admin-role/{role_id}', { role_id: roleId }), {
      ...options,
      responseType: 'void',
    })
  }
}
