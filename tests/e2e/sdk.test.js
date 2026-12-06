// Runs the built SDK (dist/) against a real panel. Start it first: npm run test:e2e
import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'

import { PasarGuardSDK } from '../../dist/index.js'
import { PANEL_PASSWORD, PANEL_URL, PANEL_USERNAME } from './env.js'

const sdk = new PasarGuardSDK({
  baseUrl: PANEL_URL,
  username: PANEL_USERNAME,
  password: PANEL_PASSWORD,
  authenticateOnInit: false,
})

const findUsers = (search, status) =>
  sdk.user.getUsers(
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    search,
    status
  )

before(() => sdk.authorize())

describe('auth', () => {
  it('returns the signed-in admin', async () => {
    assert.equal((await sdk.admin.getCurrentAdmin()).username, PANEL_USERNAME)
  })

  it('exposes the access token', async () => {
    assert.ok(await sdk.getAuthToken())
  })
})

describe('read endpoints', () => {
  const reads = {
    'system.getSystemStats': () => sdk.system.getSystemStats(),
    'settings.getSettings': () => sdk.settings.getSettings(),
    'adminRoles.getRoles': () => sdk.adminRoles.getRoles(),
    'apiKeys.listApiKeys': () => sdk.apiKeys.listApiKeys(),
    'clientTemplate.getClientTemplates': () => sdk.clientTemplate.getClientTemplates(),
    'group.getAllGroups': () => sdk.group.getAllGroups(),
    'core.getAllCores': () => sdk.core.getAllCores(),
    'host.getHosts': () => sdk.host.getHosts(),
    'userTemplate.getUserTemplates': () => sdk.userTemplate.getUserTemplates(),
    'node.getNodes': () => sdk.node.getNodes(),
  }
  for (const [name, read] of Object.entries(reads)) {
    it(name, async () => assert.ok(await read()))
  }

  it('node.getNodes accepts a status and a status list', async () => {
    await sdk.node.getNodes(undefined, undefined, undefined, undefined, 'connected')
    await sdk.node.getNodes(undefined, undefined, undefined, undefined, ['connected', 'error'])
  })
})

describe('user lifecycle', () => {
  const username = `sdk_e2e_${Date.now().toString(36)}`

  after(() => sdk.user.removeUserByUsername(username).catch(() => {}))

  it('creates a user', async () => {
    const user = await sdk.user.createUser({ username, data_limit: 1024 ** 3, status: 'active' })
    assert.equal(user.username, username)
    assert.ok(user.subscription_url)
  })

  it('filters users by status', async () => {
    const has = r => r.users.some(u => u.username === username)
    assert.ok(has(await findUsers(username, 'active')))
    assert.ok(!has(await findUsers(username, 'disabled')))
    assert.ok(has(await findUsers(username, ['active', 'disabled'])))
  })

  it('modifies a user', async () => {
    const user = await sdk.user.modifyUserByUsername(username, { data_limit: 2 * 1024 ** 3, note: 'sdk e2e' })
    assert.equal(user.data_limit, 2 * 1024 ** 3)
    assert.equal(user.note, 'sdk e2e')
  })

  it('disables a user', async () => {
    assert.equal((await sdk.user.setUserDisabledByUsername(username, { disabled: true })).status, 'disabled')
  })

  it('resets usage and revokes the subscription', async () => {
    assert.equal((await sdk.user.resetUserDataUsageByUsername(username)).used_traffic, 0)
    const before = (await sdk.user.getUserByUsername(username)).subscription_url
    // Subscription tokens embed the time in whole seconds; wait so the new one differs.
    await new Promise(r => setTimeout(r, 1100))
    const after = (await sdk.user.revokeUserSubscriptionByUsername(username)).subscription_url
    assert.notEqual(after, before)
  })

  it('removes a user', async () => {
    await sdk.user.removeUserByUsername(username)
    await assert.rejects(sdk.user.getUserByUsername(username), e => e.response?.status === 404)
  })
})

describe('logs', () => {
  it('rejects a stream for a missing node', async () => {
    await assert.rejects(sdk.logs.connectByNode(999999, { onMessage: () => {} }), /status 404/)
  })
})
