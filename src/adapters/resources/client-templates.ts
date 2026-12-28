import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export type ClientTemplateListQuery = NonNullable<OpQuery<'/api/client_templates', 'get'>>
export type ClientTemplateSimpleListQuery = NonNullable<OpQuery<'/api/client_templates/simple', 'get'>>

export class ClientTemplatesResource extends ResourceBase {
  create(
    body: OpBody<'/api/client_template', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/client_template', 'post'>> {
    return this.httpPost('/api/client_template', { ...options, body })
  }

  get(templateId: number, options?: RequestOptions): Promise<OpResponse<'/api/client_template/{template_id}', 'get'>> {
    return this.httpGet(formatPath('/api/client_template/{template_id}', { template_id: templateId }), options)
  }

  update(
    templateId: number,
    body: OpBody<'/api/client_template/{template_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/client_template/{template_id}', 'put'>> {
    return this.httpPut(formatPath('/api/client_template/{template_id}', { template_id: templateId }), {
      ...options,
      body,
    })
  }

  remove(templateId: number, options?: RequestOptions): Promise<void> {
    return this.httpDelete(formatPath('/api/client_template/{template_id}', { template_id: templateId }), {
      ...options,
      responseType: 'void',
    })
  }

  list(query?: ClientTemplateListQuery, options?: RequestOptions): Promise<OpResponse<'/api/client_templates', 'get'>> {
    return this.httpGet('/api/client_templates', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<ClientTemplateListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['ClientTemplateResponse'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const page = await this.list({ ...query, offset, limit }, options)
      return { items: page.templates, total: page.count }
    }, options)
  }

  listSimple(
    query?: ClientTemplateSimpleListQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/client_templates/simple', 'get'>> {
    return this.httpGet('/api/client_templates/simple', { ...options, query: query as QueryParams })
  }

  bulkDelete(
    body: OpBody<'/api/client_templates/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/client_templates/bulk/delete', 'post'>> {
    return this.httpPost('/api/client_templates/bulk/delete', { ...options, body })
  }
}
