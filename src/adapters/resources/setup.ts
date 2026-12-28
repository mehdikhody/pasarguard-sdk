import type { RequestOptions } from '../../core/ports'
import type { OpBody, OpQuery, OpResponse } from '../../schema/types'
import { ResourceBase } from './base'

export class SetupResource extends ResourceBase {
  createOwner(
    body: OpBody<'/api/setup/owner', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/setup/owner', 'post'>> {
    return this.httpPost('/api/setup/owner', { ...options, body, skipAuth: true })
  }

  resetOwnerPassword(
    body: OpBody<'/api/setup/owner', 'patch'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/setup/owner', 'patch'>> {
    return this.httpPatch('/api/setup/owner', { ...options, body, skipAuth: true })
  }

  deleteOwner(query: OpQuery<'/api/setup/owner', 'delete'>, options?: RequestOptions): Promise<void> {
    return this.httpDelete('/api/setup/owner', { ...options, query, responseType: 'void', skipAuth: true })
  }

  upgradeOwner(
    body: OpBody<'/api/setup/owner/upgrade', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/setup/owner/upgrade', 'post'>> {
    return this.httpPost('/api/setup/owner/upgrade', { ...options, body, skipAuth: true })
  }
}
