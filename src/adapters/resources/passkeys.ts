import type { RequestOptions } from '../../core/ports'
import type { OpBody, OpResponse } from '../../schema/types'
import { formatPath, ResourceBase } from './base'

export class PasskeysResource extends ResourceBase {
  list(options?: RequestOptions): Promise<OpResponse<'/api/admin/passkey', 'get'>> {
    return this.httpGet('/api/admin/passkey', options)
  }

  listForAdmin(
    adminId: number,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/passkey/admins/{admin_id}', 'get'>> {
    return this.httpGet(formatPath('/api/admin/passkey/admins/{admin_id}', { admin_id: adminId }), options)
  }

  remove(
    passkeyId: number,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/passkey/{passkey_id}', 'delete'>> {
    return this.httpDelete(formatPath('/api/admin/passkey/{passkey_id}', { passkey_id: passkeyId }), options)
  }

  removeForAdmin(
    adminId: number,
    passkeyId: number,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/passkey/admins/{admin_id}/{passkey_id}', 'delete'>> {
    return this.httpDelete(
      formatPath('/api/admin/passkey/admins/{admin_id}/{passkey_id}', { admin_id: adminId, passkey_id: passkeyId }),
      options
    )
  }

  loginOptions(
    body: OpBody<'/api/admin/passkey/login/options', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/passkey/login/options', 'post'>> {
    return this.httpPost('/api/admin/passkey/login/options', { ...options, body, skipAuth: true })
  }

  loginVerify(
    body: OpBody<'/api/admin/passkey/login/verify', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/passkey/login/verify', 'post'>> {
    return this.httpPost('/api/admin/passkey/login/verify', { ...options, body, skipAuth: true })
  }

  registerOptions(options?: RequestOptions): Promise<OpResponse<'/api/admin/passkey/register/options', 'post'>> {
    return this.httpPost('/api/admin/passkey/register/options', options)
  }

  registerVerify(
    body: OpBody<'/api/admin/passkey/register/verify', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/passkey/register/verify', 'post'>> {
    return this.httpPost('/api/admin/passkey/register/verify', { ...options, body })
  }

  adminRegisterOptions(
    adminId: number,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/passkey/admins/{admin_id}/register/options', 'post'>> {
    return this.httpPost(
      formatPath('/api/admin/passkey/admins/{admin_id}/register/options', { admin_id: adminId }),
      options
    )
  }

  adminRegisterVerify(
    adminId: number,
    body: OpBody<'/api/admin/passkey/admins/{admin_id}/register/verify', 'post'>,
    options?: RequestOptions
  ): Promise<OpResponse<'/api/admin/passkey/admins/{admin_id}/register/verify', 'post'>> {
    return this.httpPost(formatPath('/api/admin/passkey/admins/{admin_id}/register/verify', { admin_id: adminId }), {
      ...options,
      body,
    })
  }
}
