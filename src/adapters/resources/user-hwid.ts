import type { RequestOptions } from '../../core/ports'
import type { OpResponse } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export class UserHwidResource extends ResourceBase {
  list(userId: number, options?: RequestOptions): Promise<OpResponse<'/api/user/{user_id}/hwids', 'get'>> {
    return this.httpGet(formatPath('/api/user/{user_id}/hwids', { user_id: userId }), options)
  }

  remove(
    userId: number,
    hwid: string,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/user/{user_id}/hwids/{hwid}', 'delete'>> {
    return this.httpDelete(formatPath('/api/user/{user_id}/hwids/{hwid}', { user_id: userId, hwid }), options)
  }

  reset(userId: number, options?: RequestOptions): Promise<OpResponse<'/api/user/{user_id}/hwids/reset', 'post'>> {
    return this.httpPost(formatPath('/api/user/{user_id}/hwids/reset', { user_id: userId }), options)
  }
}
