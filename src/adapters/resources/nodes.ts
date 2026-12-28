import { paginateOffset, type PaginationOptions } from '../../core/pagination'
import type { QueryParams, RequestOptions } from '../../core/ports'
import { parseSseStream } from '../../core/sse'
import type { OpBody, OpQuery, OpResponse, Schemas } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export type NodeListQuery = NonNullable<OpQuery<'/api/nodes', 'get'>>
export type NodeSimpleListQuery = NonNullable<OpQuery<'/api/nodes/simple', 'get'>>
export type NodeUsageQuery = NonNullable<OpQuery<'/api/node/usage', 'get'>>
export type NodeOutboundUsageQuery = NonNullable<OpQuery<'/api/node/usage/outbounds', 'get'>>
export type NodeUserCountMetricQuery = NonNullable<OpQuery<'/api/node/user_counts/{metric}', 'get'>>
export type NodeStatsQuery = NonNullable<OpQuery<'/api/node/{node_id}/stats', 'get'>>
export type NodeOutboundsLatencyQuery = NonNullable<OpQuery<'/api/node/{node_id}/outbounds_latency', 'get'>>
export type NodeClearUsageQuery = NonNullable<OpQuery<'/api/nodes/clear_usage_data/{table}', 'delete'>>

export class NodesResource extends ResourceBase {
  getSettings(options?: RequestOptions): Promise<OpResponse<'/api/node/settings', 'get'>> {
    return this.httpGet('/api/node/settings', options)
  }

  getUsage(query?: NodeUsageQuery, options?: RequestOptions): Promise<OpResponse<'/api/node/usage', 'get'>> {
    return this.httpGet('/api/node/usage', { ...options, query: query as QueryParams })
  }

  getOutboundUsage(
    query?: NodeOutboundUsageQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/usage/outbounds', 'get'>> {
    return this.httpGet('/api/node/usage/outbounds', { ...options, query: query as QueryParams })
  }

  getUserCountMetric(
    metric: Schemas['UserCountMetric'],
    query?: NodeUserCountMetricQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/user_counts/{metric}', 'get'>> {
    return this.httpGet(formatPath('/api/node/user_counts/{metric}', { metric }), {
      ...options,
      query: query as QueryParams,
    })
  }

  list(query?: NodeListQuery, options?: RequestOptions): Promise<OpResponse<'/api/nodes', 'get'>> {
    return this.httpGet('/api/nodes', { ...options, query: query as QueryParams })
  }

  iterate(
    query: Omit<NodeListQuery, 'offset' | 'limit'> = {},
    options?: PaginationOptions & RequestOptions
  ): AsyncGenerator<Schemas['NodeResponse'], void, undefined> {
    return paginateOffset(async (offset, limit) => {
      const page = await this.list({ ...query, offset, limit }, options)
      return { items: page.nodes, total: page.total }
    }, options)
  }

  listSimple(query?: NodeSimpleListQuery, options?: RequestOptions): Promise<OpResponse<'/api/nodes/simple', 'get'>> {
    return this.httpGet('/api/nodes/simple', { ...options, query: query as QueryParams })
  }

  reconnectAll(
    query?: OpQuery<'/api/nodes/reconnect', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/nodes/reconnect', 'post'>> {
    return this.httpPost('/api/nodes/reconnect', { ...options, query: query as QueryParams })
  }

  reorder(body: OpBody<'/api/nodes/order', 'put'>, options?: RequestOptions): Promise<void> {
    return this.httpPut('/api/nodes/order', { ...options, body, responseType: 'void' })
  }

  create(body: OpBody<'/api/node', 'post'>, options?: RequestOptions): Promise<OpResponse<'/api/node', 'post'>> {
    return this.httpPost('/api/node', { ...options, body })
  }

  get(nodeId: number, options?: RequestOptions): Promise<OpResponse<'/api/node/{node_id}', 'get'>> {
    return this.httpGet(formatPath('/api/node/{node_id}', { node_id: nodeId }), options)
  }

  update(
    nodeId: number,
    body: OpBody<'/api/node/{node_id}', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}', 'put'>> {
    return this.httpPut(formatPath('/api/node/{node_id}', { node_id: nodeId }), { ...options, body })
  }

  remove(nodeId: number, options?: RequestOptions): Promise<void> {
    return this.httpDelete(formatPath('/api/node/{node_id}', { node_id: nodeId }), { ...options, responseType: 'void' })
  }

  triggerUpdate(nodeId: number, options?: RequestOptions): Promise<OpResponse<'/api/node/{node_id}/update', 'post'>> {
    return this.httpPost(formatPath('/api/node/{node_id}/update', { node_id: nodeId }), options)
  }

  updateCore(
    nodeId: number,
    body: OpBody<'/api/node/{node_id}/core_update', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}/core_update', 'post'>> {
    return this.httpPost(formatPath('/api/node/{node_id}/core_update', { node_id: nodeId }), { ...options, body })
  }

  updateGeofiles(
    nodeId: number,
    body: OpBody<'/api/node/{node_id}/geofiles', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}/geofiles', 'post'>> {
    return this.httpPost(formatPath('/api/node/{node_id}/geofiles', { node_id: nodeId }), { ...options, body })
  }

  resetUsage(nodeId: number, options?: RequestOptions): Promise<OpResponse<'/api/node/{node_id}/reset', 'post'>> {
    return this.httpPost(formatPath('/api/node/{node_id}/reset', { node_id: nodeId }), options)
  }

  reconnect(nodeId: number, options?: RequestOptions): Promise<OpResponse<'/api/node/{node_id}/reconnect', 'post'>> {
    return this.httpPost(formatPath('/api/node/{node_id}/reconnect', { node_id: nodeId }), options)
  }

  sync(
    nodeId: number,
    query?: OpQuery<'/api/node/{node_id}/sync', 'put'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}/sync', 'put'>> {
    return this.httpPut(formatPath('/api/node/{node_id}/sync', { node_id: nodeId }), {
      ...options,
      query: query as QueryParams,
    })
  }

  async *streamLogs(nodeId: number, options?: RequestOptions): AsyncGenerator<string, void, undefined> {
    const chunks = await this.transport.stream({
      method: 'GET',
      path: formatPath('/api/node/{node_id}/logs', { node_id: nodeId }),
      headers: options?.headers,
      signal: options?.signal,
    })
    for await (const event of parseSseStream(chunks)) {
      yield event.data
    }
  }

  getStats(
    nodeId: number,
    query?: NodeStatsQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}/stats', 'get'>> {
    return this.httpGet(formatPath('/api/node/{node_id}/stats', { node_id: nodeId }), {
      ...options,
      query: query as QueryParams,
    })
  }

  getRealtimeStats(
    nodeId: number,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}/realtime_stats', 'get'>> {
    return this.httpGet(formatPath('/api/node/{node_id}/realtime_stats', { node_id: nodeId }), options)
  }

  getAllRealtimeStats(options?: RequestOptions): Promise<OpResponse<'/api/nodes/realtime_stats', 'get'>> {
    return this.httpGet('/api/nodes/realtime_stats', options)
  }

  getOutboundsLatency(
    nodeId: number,
    query?: NodeOutboundsLatencyQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}/outbounds_latency', 'get'>> {
    return this.httpGet(formatPath('/api/node/{node_id}/outbounds_latency', { node_id: nodeId }), {
      ...options,
      query: query as QueryParams,
    })
  }

  getUserOnlineIpsAllNodes(
    userId: number,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/online_stats/{user_id}/ip', 'get'>> {
    return this.httpGet(formatPath('/api/node/online_stats/{user_id}/ip', { user_id: userId }), options)
  }

  getUserOnlineStats(
    nodeId: number,
    userId: number,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}/online_stats/{user_id}', 'get'>> {
    return this.httpGet(
      formatPath('/api/node/{node_id}/online_stats/{user_id}', { node_id: nodeId, user_id: userId }),
      options
    )
  }

  getUserOnlineIps(
    nodeId: number,
    userId: number,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/node/{node_id}/online_stats/{user_id}/ip', 'get'>> {
    return this.httpGet(
      formatPath('/api/node/{node_id}/online_stats/{user_id}/ip', { node_id: nodeId, user_id: userId }),
      options
    )
  }

  clearUsageData(
    table: Schemas['UsageTable'],
    query?: NodeClearUsageQuery,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/nodes/clear_usage_data/{table}', 'delete'>> {
    return this.httpDelete(formatPath('/api/nodes/clear_usage_data/{table}', { table }), {
      ...options,
      query: query as QueryParams,
    })
  }

  bulkDelete(
    body: OpBody<'/api/nodes/bulk/delete', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/nodes/bulk/delete', 'post'>> {
    return this.httpPost('/api/nodes/bulk/delete', { ...options, body })
  }

  bulkDisable(
    body: OpBody<'/api/nodes/bulk/disable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/nodes/bulk/disable', 'post'>> {
    return this.httpPost('/api/nodes/bulk/disable', { ...options, body })
  }

  bulkEnable(
    body: OpBody<'/api/nodes/bulk/enable', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/nodes/bulk/enable', 'post'>> {
    return this.httpPost('/api/nodes/bulk/enable', { ...options, body })
  }

  bulkResetUsage(
    body: OpBody<'/api/nodes/bulk/reset', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/nodes/bulk/reset', 'post'>> {
    return this.httpPost('/api/nodes/bulk/reset', { ...options, body })
  }

  bulkReconnect(
    body: OpBody<'/api/nodes/bulk/reconnect', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/nodes/bulk/reconnect', 'post'>> {
    return this.httpPost('/api/nodes/bulk/reconnect', { ...options, body })
  }

  bulkUpdate(
    body: OpBody<'/api/nodes/bulk/update', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/nodes/bulk/update', 'post'>> {
    return this.httpPost('/api/nodes/bulk/update', { ...options, body })
  }
}
