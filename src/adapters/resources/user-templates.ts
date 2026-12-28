import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export type UserTemplateListQuery = NonNullable<OpQuery<'/api/user_templates', 'get'>>
export type UserTemplateSimpleListQuery = NonNullable<OpQuery<'/api/user_templates/simple', 'get'>>

export class UserTemplatesResource extends ResourceBase {
  create(
    body: OpBody<'/api/user_template', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user_template', 'post'>> {
    return this.httpPost('/api/user_template', { ...options, body })
  }

  get(templateId: number, options?: RequestOptions): Promise<OpResponse<'/api/user_template/{template_id}', 'get'>> {
    return this.httpGet(formatPath('/api/user_template/{template_id}', { template_id: templateId }), options)
  }

  update(
    templateId: number,
    body: OpBody<'/api/user_template/{template_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user_template/{template_id}', 'put'>> {
    return this.httpPut(formatPath('/api/user_template/{template_id}', { template_id: templateId }), {
      ...options,
      body,
    })
  }

  remove(templateId: number, options?: RequestOptions): Promise<void> {
    return this.httpDelete(formatPath('/api/user_template/{template_id}', { template_id: templateId }), {
      ...options,
      responseType: 'void',
    })
  }

  list(query?: UserTemplateListQuery, options?: RequestOptions): Promise<OpResponse<'/api/user_templates', 'get'>> {
    return this.httpGet('/api/user_templates', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<UserTemplateListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['UserTemplateResponse'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const items = await this.list({ ...query, offset, limit }, options)
      return { items }
    }, options)
  }

  listSimple(
    query?: UserTemplateSimpleListQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user_templates/simple', 'get'>> {
    return this.httpGet('/api/user_templates/simple', { ...options, query: query as QueryParams })
  }

  bulkDelete(
    body: OpBody<'/api/user_templates/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user_templates/bulk/delete', 'post'>> {
    return this.httpPost('/api/user_templates/bulk/delete', { ...options, body })
  }

  bulkDisable(
    body: OpBody<'/api/user_templates/bulk/disable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user_templates/bulk/disable', 'post'>> {
    return this.httpPost('/api/user_templates/bulk/disable', { ...options, body })
  }

  bulkEnable(
    body: OpBody<'/api/user_templates/bulk/enable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user_templates/bulk/enable', 'post'>> {
    return this.httpPost('/api/user_templates/bulk/enable', { ...options, body })
  }
}
