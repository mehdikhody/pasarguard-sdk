import { describe, expect, it, vi } from 'vitest'

import { PasarGuard } from '../../src/client'
import { FakeTransport } from '../fakes/fake-transport'

describe('PasarGuard resources', () => {
  it('routes user and admin references by username or numeric id', async () => {
    const transport = new FakeTransport()
    const pg = new PasarGuard({
      baseUrl: 'https://panel.local',
      apiKey: 'pg_key_test',
      transport,
    })

    await pg.users.get('alice')
    await pg.users.get(42)
    await pg.admins.update('ops admin', {})
    await pg.admins.remove(7)

    expect(transport.requests.map(r => r.path)).toEqual([
      '/api/user/by-username/alice',
      '/api/user/by-id/42',
      '/api/admin/by-username/ops%20admin',
      '/api/admin/by-id/7',
    ])
    expect(await pg.getAuthHeaders()).toEqual({ 'X-Api-Key': 'pg_key_test' })
  })

  it('supports flat shorthand auth options (apiKey, username+password, token)', async () => {
    const apiKeyClient = new PasarGuard({
      baseUrl: 'https://panel.local',
      apiKey: 'pg_key_flat',
      transport: new FakeTransport(),
    })
    expect(await apiKeyClient.getAuthHeaders()).toEqual({ 'X-Api-Key': 'pg_key_flat' })

    const tokenClient = new PasarGuard({
      baseUrl: 'https://panel.local',
      token: 'jwt-flat',
      transport: new FakeTransport(),
    })
    expect(await tokenClient.getAuthHeaders()).toEqual({ Authorization: 'Bearer jwt-flat' })

    const passwordTransport = new FakeTransport().enqueueResponse({ access_token: 'jwt-login' })
    const passwordClient = new PasarGuard({
      baseUrl: 'https://panel.local',
      username: 'admin',
      password: 'secret',
      transport: passwordTransport,
    })
    expect(await passwordClient.authorize()).toBe('jwt-login')
    expect(await passwordClient.getAuthHeaders()).toEqual({ Authorization: 'Bearer jwt-login' })

    const mockFetch = vi.fn<(input: string | URL | Request, init?: RequestInit) => Promise<Response>>(
      async () =>
        new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } })
    )
    const wiredClient = new PasarGuard({
      baseUrl: 'https://panel.local',
      apiKey: 'pg_key_wired',
      fetch: mockFetch,
    })
    await wiredClient.get('/api/users')
    expect(new Headers(mockFetch.mock.calls[0][1]?.headers).get('x-api-key')).toBe('pg_key_wired')
  })

  it('forwards array query filters and iterates paginated users', async () => {
    const transport = new FakeTransport()
    transport
      .enqueueResponse({ users: [{ username: 'u1' }, { username: 'u2' }], total: 3 })
      .enqueueResponse({ users: [{ username: 'u3' }], total: 3 })

    const pg = new PasarGuard({ baseUrl: 'https://panel.local', transport })

    const usernames: string[] = []
    for await (const user of pg.users.iterate({ status: ['active', 'limited'] }, { pageSize: 2 })) {
      usernames.push(user.username)
    }

    expect(usernames).toEqual(['u1', 'u2', 'u3'])
    expect(transport.requests[0].query).toEqual({ status: ['active', 'limited'], offset: 0, limit: 2 })
    expect(transport.requests[1].query).toEqual({ status: ['active', 'limited'], offset: 2, limit: 2 })
  })

  it('streams SSE node log lines via AsyncIterable', async () => {
    const transport = new FakeTransport()
    transport.enqueueStream(['data: boot\n\n', 'data: ready\n\n'])

    const pg = new PasarGuard({ baseUrl: 'https://panel.local', token: 'tok', transport })

    const lines: string[] = []
    for await (const line of pg.nodes.streamLogs(9)) {
      lines.push(line)
    }

    expect(lines).toEqual(['boot', 'ready'])
    expect(transport.streams[0]).toMatchObject({ path: '/api/node/9/logs' })
  })

  it('keeps trailing slash on POST /api/host/, skips auth on public endpoints, and exposes raw helpers', async () => {
    const transport = new FakeTransport()
    const pg = new PasarGuard({ baseUrl: 'https://panel.local', token: 'tok', transport })

    await pg.hosts.create({
      remark: 'edge',
      address: ['edge.example.com'],
      inbound_tag: 'vless',
      security: 'inbound_default',
      fingerprint: '',
      is_disabled: false,
      random_user_agent: false,
      use_sni_as_host: false,
      priority: 0,
    })
    await pg.subscriptions.get('sub-tok', { userAgent: 'clash', hwid: 'hw-1' })
    await pg.setup.createOwner({ key: 'k', username: 'owner', password: 'pw' })
    await pg.passkeys.loginOptions({ username: 'owner' })
    await pg.get('/api/custom', { page: 1 })
    await pg.post('/api/custom', { a: 1 })
    await pg.request({ method: 'GET', path: '/api/custom/raw' })
    const raw = await pg.requestRaw({ method: 'GET', path: '/api/custom/envelope' })

    expect(raw.status).toBe(200)
    expect(transport.requests[0].path).toBe('/api/host/')
    expect(transport.requests[1]).toMatchObject({
      path: '/sub/sub-tok/',
      skipAuth: true,
      responseType: 'text',
      headers: { 'user-agent': 'clash', 'X-HWID': 'hw-1' },
    })
    expect(transport.requests[2]).toMatchObject({ path: '/api/setup/owner', skipAuth: true })
    expect(transport.requests[3]).toMatchObject({ path: '/api/admin/passkey/login/options', skipAuth: true })
    expect(transport.requests[4]).toMatchObject({ method: 'GET', path: '/api/custom', query: { page: 1 } })
    expect(transport.requests[5]).toMatchObject({ method: 'POST', path: '/api/custom', body: { a: 1 } })
    expect(transport.requests[6]).toMatchObject({ method: 'GET', path: '/api/custom/raw' })
    expect(transport.requests[7]).toMatchObject({ method: 'GET', path: '/api/custom/envelope' })
  })
})
