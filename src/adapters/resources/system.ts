import type { QueryParams, RequestOptions } from '../../core/ports'
import type { OpQuery, OpResponse } from '../../schema/types'
import { ResourceBase } from './base'

export class SystemResource extends ResourceBase {
  getStats(query?: OpQuery<'/api/system', 'get'>, options?: RequestOptions): Promise<OpResponse<'/api/system', 'get'>> {
    return this.httpGet('/api/system', { ...options, query: query as QueryParams })
  }

  getResources(options?: RequestOptions): Promise<OpResponse<'/api/system/resources', 'get'>> {
    return this.httpGet('/api/system/resources', options)
  }

  getUsersStats(
    query?: OpQuery<'/api/system/users', 'get'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/system/users', 'get'>> {
    return this.httpGet('/api/system/users', { ...options, query: query as QueryParams })
  }

  getInbounds(options?: RequestOptions): Promise<OpResponse<'/api/inbounds', 'get'>> {
    return this.httpGet('/api/inbounds', options)
  }

  getInboundDetails(options?: RequestOptions): Promise<OpResponse<'/api/inbounds/details', 'get'>> {
    return this.httpGet('/api/inbounds/details', options)
  }

  getWireguardSubnets(options?: RequestOptions): Promise<OpResponse<'/api/wireguard/subnets', 'get'>> {
    return this.httpGet('/api/wireguard/subnets', options)
  }

  getWorkersHealth(options?: RequestOptions): Promise<OpResponse<'/api/workers/health', 'get'>> {
    return this.httpGet('/api/workers/health', options)
  }
}
