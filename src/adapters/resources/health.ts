import type { RequestOptions } from '../../core/ports'
import type { OpResponse } from '../../schema/types'
import { ResourceBase } from './base'

export class HealthResource extends ResourceBase {
  base(options?: RequestOptions): Promise<OpResponse<'/', 'get'>> {
    return this.httpGet('/', { ...options, responseType: 'text', skipAuth: true })
  }

  health(options?: RequestOptions): Promise<OpResponse<'/health', 'get'>> {
    return this.httpGet('/health', { ...options, skipAuth: true })
  }
}
