import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { EntityRef, OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { entityPath, ResourceBase } from './base'

export type AdminRef = EntityRef
export type AdminListQuery = NonNullable<OpQuery<'/api/admins', 'get'>>
export type AdminSimpleListQuery = NonNullable<OpQuery<'/api/admins/simple', 'get'>>
export type AdminUsageQuery = NonNullable<OpQuery<'/api/admin/by-id/{admin_id}/usage', 'get'>>

export class AdminsResource extends ResourceBase {
  login(
    body: OpBody<'/api/admin/token', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/token', 'post'>> {
    return this.httpPost('/api/admin/token', { ...options, body, bodyType: 'form', skipAuth: true })
  }

  loginMiniApp(
    telegramAuthorization: string,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/miniapp/token', 'post'>> {
    return this.httpPost('/api/admin/miniapp/token', {
      ...options,
      headers: { ...options?.headers, 'x-telegram-authorization': telegramAuthorization },
      skipAuth: true,
    })
  }

  getCurrent(options?: RequestOptions): Promise<OpResponse<'/api/admin', 'get'>> {
    return this.httpGet('/api/admin', options)
  }

  create(body: OpBody<'/api/admin', 'post'>, options?: RequestOptions): Promise<OpResponse<'/api/admin', 'post'>> {
    return this.httpPost('/api/admin', { ...options, body })
  }

  list(query?: AdminListQuery, options?: RequestOptions): Promise<OpResponse<'/api/admins', 'get'>> {
    return this.httpGet('/api/admins', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<AdminListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['AdminDetails'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const page = await this.list({ ...query, offset, limit }, options)
      return { items: page.admins, total: page.total }
    }, options)
  }

  listSimple(query?: AdminSimpleListQuery, options?: RequestOptions): Promise<OpResponse<'/api/admins/simple', 'get'>> {
    return this.httpGet('/api/admins/simple', { ...options, query: query as QueryParams })
  }

  update(
    ref: AdminRef,
    body: OpBody<'/api/admin/by-id/{admin_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/by-id/{admin_id}', 'put'>> {
    return this.httpPut(entityPath('/api/admin', ref), { ...options, body })
  }

  remove(ref: AdminRef, options?: RequestOptions): Promise<void> {
    return this.httpDelete(entityPath('/api/admin', ref), { ...options, responseType: 'void' })
  }

  getUsage(
    ref: AdminRef,
    query?: AdminUsageQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/by-id/{admin_id}/usage', 'get'>> {
    return this.httpGet(entityPath('/api/admin', ref, '/usage'), { ...options, query: query as QueryParams })
  }

  resetUsage(
    ref: AdminRef,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/by-id/{admin_id}/reset', 'post'>> {
    return this.httpPost(entityPath('/api/admin', ref, '/reset'), options)
  }

  disableUsers(
    ref: AdminRef,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/by-id/{admin_id}/users/disable', 'post'>> {
    return this.httpPost(entityPath('/api/admin', ref, '/users/disable'), options)
  }

  activateUsers(
    ref: AdminRef,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/by-id/{admin_id}/users/activate', 'post'>> {
    return this.httpPost(entityPath('/api/admin', ref, '/users/activate'), options)
  }

  removeUsers(
    ref: AdminRef,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/by-id/{admin_id}/users', 'delete'>> {
    return this.httpDelete(entityPath('/api/admin', ref, '/users'), options)
  }

  bulkDelete(
    body: OpBody<'/api/admins/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admins/bulk/delete', 'post'>> {
    return this.httpPost('/api/admins/bulk/delete', { ...options, body })
  }

  bulkResetUsage(
    body: OpBody<'/api/admins/bulk/reset', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admins/bulk/reset', 'post'>> {
    return this.httpPost('/api/admins/bulk/reset', { ...options, body })
  }

  bulkDisable(
    body: OpBody<'/api/admins/bulk/disable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admins/bulk/disable', 'post'>> {
    return this.httpPost('/api/admins/bulk/disable', { ...options, body })
  }

  bulkEnable(
    body: OpBody<'/api/admins/bulk/enable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admins/bulk/enable', 'post'>> {
    return this.httpPost('/api/admins/bulk/enable', { ...options, body })
  }

  bulkDisableUsers(
    body: OpBody<'/api/admins/bulk/users/disable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admins/bulk/users/disable', 'post'>> {
    return this.httpPost('/api/admins/bulk/users/disable', { ...options, body })
  }

  bulkActivateUsers(
    body: OpBody<'/api/admins/bulk/users/activate', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admins/bulk/users/activate', 'post'>> {
    return this.httpPost('/api/admins/bulk/users/activate', { ...options, body })
  }

  bulkRemoveUsers(
    body: OpBody<'/api/admins/bulk/users', 'delete'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admins/bulk/users', 'delete'>> {
    return this.httpDelete('/api/admins/bulk/users', { ...options, body })
  }
}
