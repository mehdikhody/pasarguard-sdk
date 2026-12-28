import type { RequestOptions } from '../../core/ports'
import type { OpBody, OpResponse } from '../../schema/types'
import { ResourceBase } from './base'

export class SettingsResource extends ResourceBase {
  get(options?: RequestOptions): Promise<OpResponse<'/api/settings', 'get'>> {
    return this.httpGet('/api/settings', options)
  }

  update(body: OpBody<'/api/settings', 'put'>, options?: RequestOptions): Promise<OpResponse<'/api/settings', 'put'>> {
    return this.httpPut('/api/settings', { ...options, body })
  }

  getGeneral(options?: RequestOptions): Promise<OpResponse<'/api/settings/general', 'get'>> {
    return this.httpGet('/api/settings/general', options)
  }
}
