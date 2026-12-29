import { describe, expect, it, vi } from 'vitest'

import { AuthenticationError } from '../../src/core/errors'
import { ApiKeyAuth } from '../../src/transport/auth/api-key-auth'
import { BearerAuth } from '../../src/transport/auth/bearer-auth'
import { NoAuth } from '../../src/transport/auth/no-auth'
import { PasswordAuth } from '../../src/transport/auth/password-auth'
import { FakeTransport } from '../fakes/fake-transport'

describe('ApiKeyAuth', () => {
  it('returns X-Api-Key header and rejects blank keys', async () => {
    const auth = new ApiKeyAuth('  pg_key_123  ')
    expect(await auth.getAuthHeaders()).toEqual({ 'X-Api-Key': 'pg_key_123' })
    expect(() => new ApiKeyAuth('   ')).toThrow()
  })
})

describe('BearerAuth', () => {
  it('supports static tokens and async token providers', async () => {
    const staticAuth = new BearerAuth('tok-static')
    expect(await staticAuth.getAuthHeaders()).toEqual({ Authorization: 'Bearer tok-static' })

    const provider = vi.fn(async () => 'tok-dynamic')
    const dynamicAuth = new BearerAuth(provider)
    expect(await dynamicAuth.getAuthHeaders()).toEqual({ Authorization: 'Bearer tok-dynamic' })
    expect(provider).toHaveBeenCalledTimes(1)
  })
})

describe('NoAuth', () => {
  it('returns empty headers', async () => {
    expect(await new NoAuth().getAuthHeaders()).toEqual({})
  })
})

describe('PasswordAuth', () => {
  it('deduplicates concurrent logins with single-flight locking', async () => {
    const transport = new FakeTransport()
    let resolveLogin!: (value: unknown) => void
    transport.enqueueHandler(
      () =>
        new Promise(resolve => {
          resolveLogin = resolve
        })
    )

    const auth = new PasswordAuth(transport, { username: 'admin', password: 'secret' })
    const p1 = auth.getAuthHeaders()
    const p2 = auth.getAuthHeaders()

    resolveLogin({ access_token: 'jwt-1' })

    const [h1, h2] = await Promise.all([p1, p2])
    expect(h1).toEqual({ Authorization: 'Bearer jwt-1' })
    expect(h2).toEqual({ Authorization: 'Bearer jwt-1' })
    expect(transport.requests).toHaveLength(1)
    expect(transport.requests[0]).toMatchObject({
      method: 'POST',
      path: '/api/admin/token',
      bodyType: 'form',
      skipAuth: true,
    })
  })

  it('refreshes token on force or onUnauthorized and throws AuthenticationError on failure', async () => {
    const transport = new FakeTransport()
    transport.enqueueResponse({ access_token: 'jwt-1' }).enqueueResponse({ access_token: 'jwt-2' }).enqueueResponse({})

    const auth = new PasswordAuth(transport, { username: 'admin', password: 'secret' })
    expect(await auth.authenticate()).toBe('jwt-1')
    expect(await auth.authenticate()).toBe('jwt-1')
    expect(await auth.onUnauthorized()).toBe(true)
    expect(auth.accessToken).toBe('jwt-2')
    await expect(auth.authenticate(true)).rejects.toBeInstanceOf(AuthenticationError)
    expect(auth.accessToken).toBeUndefined()
  })
})
