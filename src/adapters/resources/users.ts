import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { EntityRef, OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { entityPath, formatPath, ResourceBase } from './base'

export type UserRef = EntityRef
export type UserListQuery = NonNullable<OpQuery<'/api/users', 'get'>>
export type UserSimpleListQuery = NonNullable<OpQuery<'/api/users/simple', 'get'>>
export type UserUsageQuery = NonNullable<OpQuery<'/api/user/by-id/{user_id}/usage', 'get'>>
export type UsersUsageQuery = NonNullable<OpQuery<'/api/users/usage', 'get'>>
export type UserSubUpdateQuery = NonNullable<OpQuery<'/api/user/by-id/{user_id}/sub_update', 'get'>>
export type UserSubUpdateChartQuery = NonNullable<OpQuery<'/api/users/sub_update/chart', 'get'>>
export type UsersCountMetricQuery = NonNullable<OpQuery<'/api/users/counts/{metric}', 'get'>>
export type ExpiredUsersQuery = NonNullable<OpQuery<'/api/users/expired', 'get'>>

export class UsersResource extends ResourceBase {
  create(body: OpBody<'/api/user', 'post'>, options?: RequestOptions): Promise<OpResponse<'/api/user', 'post'>> {
    return this.httpPost('/api/user', { ...options, body })
  }

  createFromTemplate(
    body: OpBody<'/api/user/from_template', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/from_template', 'post'>> {
    return this.httpPost('/api/user/from_template', { ...options, body })
  }

  get(ref: UserRef, options?: RequestOptions): Promise<OpResponse<'/api/user/by-id/{user_id}', 'get'>> {
    return this.httpGet(entityPath('/api/user', ref), options)
  }

  update(
    ref: UserRef,
    body: OpBody<'/api/user/by-id/{user_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/by-id/{user_id}', 'put'>> {
    return this.httpPut(entityPath('/api/user', ref), { ...options, body })
  }

  updateWithTemplate(
    ref: UserRef,
    body: OpBody<'/api/user/from_template/by-id/{user_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/from_template/by-id/{user_id}', 'put'>> {
    return this.httpPut(entityPath('/api/user/from_template', ref), { ...options, body })
  }

  remove(ref: UserRef, options?: RequestOptions): Promise<void> {
    return this.httpDelete(entityPath('/api/user', ref), { ...options, responseType: 'void' })
  }

  setDisabled(
    ref: UserRef,
    body: OpBody<'/api/user/by-id/{user_id}/disabled', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/by-id/{user_id}/disabled', 'put'>> {
    return this.httpPut(entityPath('/api/user', ref, '/disabled'), { ...options, body })
  }

  resetUsage(ref: UserRef, options?: RequestOptions): Promise<OpResponse<'/api/user/by-id/{user_id}/reset', 'post'>> {
    return this.httpPost(entityPath('/api/user', ref, '/reset'), options)
  }

  revokeSubscription(
    ref: UserRef,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/by-id/{user_id}/revoke_sub', 'post'>> {
    return this.httpPost(entityPath('/api/user', ref, '/revoke_sub'), options)
  }

  setOwner(
    ref: UserRef,
    adminUsername: string,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/by-id/{user_id}/set_owner', 'put'>> {
    return this.httpPut(entityPath('/api/user', ref, '/set_owner'), {
      ...options,
      query: { admin_username: adminUsername },
    })
  }

  activateNextPlan(
    ref: UserRef,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/by-id/{user_id}/active_next', 'post'>> {
    return this.httpPost(entityPath('/api/user', ref, '/active_next'), options)
  }

  getSubscription(
    userId: number,
    clientType: Schemas['ConfigFormat'],
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/{user_id}/subscription/{client_type}', 'get'>> {
    return this.httpGet(
      formatPath('/api/user/{user_id}/subscription/{client_type}', { user_id: userId, client_type: clientType }),
      options
    )
  }

  listSubUpdates(
    ref: UserRef,
    query?: UserSubUpdateQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/by-id/{user_id}/sub_update', 'get'>> {
    return this.httpGet(entityPath('/api/user', ref, '/sub_update'), { ...options, query: query as QueryParams })
  }

  getSubUpdateChart(
    query?: UserSubUpdateChartQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/sub_update/chart', 'get'>> {
    return this.httpGet('/api/users/sub_update/chart', { ...options, query: query as QueryParams })
  }

  list(query?: UserListQuery, options?: RequestOptions): Promise<OpResponse<'/api/users', 'get'>> {
    return this.httpGet('/api/users', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<UserListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['UserListItem'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const page = await this.list({ ...query, offset, limit }, options)
      return { items: page.users, total: page.total }
    }, options)
  }

  listSimple(query?: UserSimpleListQuery, options?: RequestOptions): Promise<OpResponse<'/api/users/simple', 'get'>> {
    return this.httpGet('/api/users/simple', { ...options, query: query as QueryParams })
  }

  getUsage(
    ref: UserRef,
    query?: UserUsageQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/by-id/{user_id}/usage', 'get'>> {
    return this.httpGet(entityPath('/api/user', ref, '/usage'), { ...options, query: query as QueryParams })
  }

  getAllUsage(query?: UsersUsageQuery, options?: RequestOptions): Promise<OpResponse<'/api/users/usage', 'get'>> {
    return this.httpGet('/api/users/usage', { ...options, query: query as QueryParams })
  }

  getCountMetric(
    metric: Schemas['UserCountMetric'],
    query?: UsersCountMetricQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/counts/{metric}', 'get'>> {
    return this.httpGet(formatPath('/api/users/counts/{metric}', { metric }), {
      ...options,
      query: query as QueryParams,
    })
  }

  getExpired(query?: ExpiredUsersQuery, options?: RequestOptions): Promise<OpResponse<'/api/users/expired', 'get'>> {
    return this.httpGet('/api/users/expired', { ...options, query: query as QueryParams })
  }

  deleteExpired(
    query?: ExpiredUsersQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/expired', 'delete'>> {
    return this.httpDelete('/api/users/expired', { ...options, query: query as QueryParams })
  }

  resetAllUsage(options?: RequestOptions): Promise<OpResponse<'/api/users/reset', 'post'>> {
    return this.httpPost('/api/users/reset', options)
  }

  bulkDelete(
    body: OpBody<'/api/users/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/delete', 'post'>> {
    return this.httpPost('/api/users/bulk/delete', { ...options, body })
  }

  bulkResetUsage(
    body: OpBody<'/api/users/bulk/reset', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/reset', 'post'>> {
    return this.httpPost('/api/users/bulk/reset', { ...options, body })
  }

  bulkDisable(
    body: OpBody<'/api/users/bulk/disable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/disable', 'post'>> {
    return this.httpPost('/api/users/bulk/disable', { ...options, body })
  }

  bulkEnable(
    body: OpBody<'/api/users/bulk/enable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/enable', 'post'>> {
    return this.httpPost('/api/users/bulk/enable', { ...options, body })
  }

  bulkRevokeSubscription(
    body: OpBody<'/api/users/bulk/revoke_sub', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/revoke_sub', 'post'>> {
    return this.httpPost('/api/users/bulk/revoke_sub', { ...options, body })
  }

  bulkSetOwner(
    body: OpBody<'/api/users/bulk/set_owner', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/set_owner', 'put'>> {
    return this.httpPut('/api/users/bulk/set_owner', { ...options, body })
  }

  bulkCreateFromTemplate(
    body: OpBody<'/api/users/bulk/from_template', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/from_template', 'post'>> {
    return this.httpPost('/api/users/bulk/from_template', { ...options, body })
  }

  bulkApplyTemplate(
    body: OpBody<'/api/users/bulk/apply_template', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/apply_template', 'post'>> {
    return this.httpPost('/api/users/bulk/apply_template', { ...options, body })
  }

  bulkModifyExpire(
    body: OpBody<'/api/users/bulk/expire', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/expire', 'post'>> {
    return this.httpPost('/api/users/bulk/expire', { ...options, body })
  }

  bulkModifyDataLimit(
    body: OpBody<'/api/users/bulk/data_limit', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/data_limit', 'post'>> {
    return this.httpPost('/api/users/bulk/data_limit', { ...options, body })
  }

  bulkModifyProxySettings(
    body: OpBody<'/api/users/bulk/proxy_settings', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/users/bulk/proxy_settings', 'post'>> {
    return this.httpPost('/api/users/bulk/proxy_settings', { ...options, body })
  }
}
