import { describe, expect, it } from 'vitest'

import { createPasarGuardClient } from '../../src/client'
import { FakeTransport } from '../fakes/fake-transport'

describe('PasarGuardClient resources', () => {
  it('routes user and admin references by username or numeric id', async () => {
    const transport = new FakeTransport()
    const sdk = createPasarGuardClient({
      baseUrl: 'https://panel.local',
      auth: { type: 'apiKey', apiKey: 'pg_key_test' },
      transport,
    })

    await sdk.users.get('alice')
    await sdk.users.get(42)
    await sdk.admins.update('ops admin', {})
    await sdk.admins.remove(7)

    expect(transport.requests.map(r => r.path)).toEqual([
      '/api/user/by-username/alice',
      '/api/user/by-id/42',
      '/api/admin/by-username/ops%20admin',
      '/api/admin/by-id/7',
    ])
    expect(transport.requests[0].headers).toEqual({ 'X-Api-Key': 'pg_key_test' })
  })

  it('forwards array query filters and iterates paginated users', async () => {
    const transport = new FakeTransport()
    transport
      .enqueueResponse({ users: [{ username: 'u1' }, { username: 'u2' }], total: 3 })
      .enqueueResponse({ users: [{ username: 'u3' }], total: 3 })

    const sdk = createPasarGuardClient({
      baseUrl: 'https://panel.local',
      auth: { type: 'none' },
      transport,
    })

    const usernames: string[] = []
    for await (const user of sdk.users.iterate({ status: ['active', 'limited'] }, { pageSize: 2 })) {
      usernames.push(user.username)
    }

    expect(usernames).toEqual(['u1', 'u2', 'u3'])
    expect(transport.requests[0].query).toEqual({ status: ['active', 'limited'], offset: 0, limit: 2 })
    expect(transport.requests[1].query).toEqual({ status: ['active', 'limited'], offset: 2, limit: 2 })
  })

  it('streams SSE node log lines via AsyncIterable', async () => {
    const transport = new FakeTransport()
    transport.enqueueStream(['data: boot\n\n', 'data: ready\n\n'])

    const sdk = createPasarGuardClient({
      baseUrl: 'https://panel.local',
      auth: { type: 'bearer', token: 'tok' },
      transport,
    })

    const lines: string[] = []
    for await (const line of sdk.nodes.streamLogs(9)) {
      lines.push(line)
    }

    expect(lines).toEqual(['boot', 'ready'])
    expect(transport.streams[0]).toMatchObject({
      path: '/api/node/9/logs',
      headers: { Authorization: 'Bearer tok' },
    })
  })

  it('keeps trailing slash on POST /api/host/ and skips auth on public endpoints', async () => {
    const transport = new FakeTransport()
    const sdk = createPasarGuardClient({
      baseUrl: 'https://panel.local',
      auth: { type: 'bearer', token: 'tok' },
      transport,
    })

    await sdk.hosts.create({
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
    await sdk.subscriptions.get('sub-tok', { userAgent: 'clash', hwid: 'hw-1' })
    await sdk.setup.createOwner({ key: 'k', username: 'owner', password: 'pw' })
    await sdk.passkeys.loginOptions({ username: 'owner' })
    await sdk.request({ method: 'GET', path: '/api/custom/endpoint' })

    expect(transport.requests[0].path).toBe('/api/host/')
    expect(transport.requests[1]).toMatchObject({
      path: '/sub/sub-tok/',
      skipAuth: true,
      responseType: 'text',
      headers: { 'user-agent': 'clash', 'X-HWID': 'hw-1' },
    })
    expect(transport.requests[2]).toMatchObject({ path: '/api/setup/owner', skipAuth: true })
    expect(transport.requests[3]).toMatchObject({ path: '/api/admin/passkey/login/options', skipAuth: true })
    expect(transport.requests[4]).toMatchObject({
      path: '/api/custom/endpoint',
      headers: { Authorization: 'Bearer tok' },
    })
  })
})
