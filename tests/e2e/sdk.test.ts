import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { NotFoundError, PasarGuard } from '../../dist/index.js'
import { PANEL_PASSWORD, PANEL_URL, PANEL_USERNAME } from './env.js'

const pg = new PasarGuard({
  baseUrl: PANEL_URL,
  username: PANEL_USERNAME,
  password: PANEL_PASSWORD,
})

beforeAll(async () => {
  await pg.authorize()
})

describe('auth', () => {
  it('authenticates with password and reads current admin', async () => {
    const admin = await pg.admins.getCurrent()
    expect(admin.username).toBe(PANEL_USERNAME)
  })

  it('creates an API key and authenticates a second client with apiKey', async () => {
    const created = await pg.apiKeys.create({
      name: `e2e_${Date.now().toString(36)}`,
      inherit_permissions: true,
      delete_on_limit: false,
    })
    try {
      expect(created.api_key).toBeTruthy()
      const apiKeyClient = new PasarGuard({
        baseUrl: PANEL_URL,
        apiKey: created.api_key,
      })
      const admin = await apiKeyClient.admins.getCurrent()
      expect(admin.username).toBe(PANEL_USERNAME)
    } finally {
      await pg.apiKeys.remove(created.id)
    }
  })
})

describe('read endpoints', () => {
  it('reads core resources', async () => {
    const [stats, settings, roles, keys, clientTemplates, groups, cores, hosts, userTemplates, nodes] =
      await Promise.all([
        pg.system.getStats(),
        pg.settings.get(),
        pg.adminRoles.list(),
        pg.apiKeys.list(),
        pg.clientTemplates.list(),
        pg.groups.list(),
        pg.cores.list(),
        pg.hosts.list(),
        pg.userTemplates.list(),
        pg.nodes.list(),
      ])

    for (const result of [stats, settings, roles, keys, clientTemplates, groups, cores, hosts, userTemplates, nodes]) {
      expect(result).toBeTruthy()
    }
  })

  it('accepts single and array status filters on nodes.list', async () => {
    await pg.nodes.list({ status: 'connected' })
    await pg.nodes.list({ status: ['connected', 'error'] })
  })
})

describe('user lifecycle', () => {
  const username = `sdk_e2e_${Date.now().toString(36)}`
  let userId: number

  afterAll(async () => {
    await pg.users.remove(username).catch(() => {})
  })

  it('creates, filters, iterates, modifies, disables, resets, revokes, and removes a user', async () => {
    const created = await pg.users.create({ username, data_limit: 1024 ** 3, status: 'active' })
    userId = created.id
    expect(created.username).toBe(username)
    expect(created.subscription_url).toBeTruthy()

    const active = await pg.users.list({ search: username, status: 'active' })
    expect(active.users.some(u => u.username === username)).toBe(true)

    const disabledList = await pg.users.list({ search: username, status: 'disabled' })
    expect(disabledList.users.some(u => u.username === username)).toBe(false)

    const multi = await pg.users.list({ search: username, status: ['active', 'disabled'] })
    expect(multi.users.some(u => u.username === username)).toBe(true)

    const iterated: string[] = []
    for await (const user of pg.users.iterate({ search: username }, { pageSize: 1 })) {
      iterated.push(user.username)
    }
    expect(iterated).toContain(username)

    const modifiedByName = await pg.users.update(username, { data_limit: 2 * 1024 ** 3, note: 'sdk e2e' })
    expect(modifiedByName.data_limit).toBe(2 * 1024 ** 3)
    expect(modifiedByName.note).toBe('sdk e2e')

    const modifiedById = await pg.users.update(userId, { note: 'sdk e2e id' })
    expect(modifiedById.note).toBe('sdk e2e id')

    const disabled = await pg.users.setDisabled(username, { disabled: true })
    expect(disabled.status).toBe('disabled')

    const reset = await pg.users.resetUsage(username)
    expect(reset.used_traffic).toBe(0)

    const before = (await pg.users.get(username)).subscription_url
    await new Promise(resolve => setTimeout(resolve, 1100))
    const after = (await pg.users.revokeSubscription(username)).subscription_url
    expect(after).not.toBe(before)

    await pg.users.remove(username)
    await expect(pg.users.get(username)).rejects.toBeInstanceOf(NotFoundError)
  })
})

describe('logs', () => {
  it('rejects a log stream for a missing node with NotFoundError', async () => {
    const iterator = pg.nodes.streamLogs(999999)
    await expect(iterator.next()).rejects.toBeInstanceOf(NotFoundError)
  })
})
