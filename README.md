# pasarguard-sdk

Zero-dependency TypeScript SDK for the [PasarGuard](https://github.com/PasarGuard/panel) panel API (`v5.6.0`, OpenAPI 3.1.0). Node.js `>=18`, dual ESM + CJS, strict TypeScript.

## How to Setup

```bash
npm install pasarguard-sdk
```

Scoped API keys (`pg_key_...`) are recommended. OAuth2 password login (single-flight + automatic 401 refresh) and bearer tokens (static or async provider) are also supported.

```ts
import { PasarGuard } from 'pasarguard-sdk'

const client = new PasarGuard({
  baseUrl: process.env.PASARGUARD_BASE_URL!,
  apiKey: process.env.PASARGUARD_API_KEY!,
})

// Or password login (auto-refreshes on 401)
// const client = new PasarGuard({
//   baseUrl: process.env.PASARGUARD_BASE_URL!,
//   username: process.env.PASARGUARD_USERNAME!,
//   password: process.env.PASARGUARD_PASSWORD!,
// })

// Or static / async bearer token
// const client = new PasarGuard({
//   baseUrl: process.env.PASARGUARD_BASE_URL!,
//   token: () => getJwtToken(),
//   retries: 2,
//   timeoutMs: 15_000,
// })
```

## Examples

### Users (Create / Update / List / Iterate / Delete)

> `data_limit` is stored in **bytes** (`GB * 1024 ** 3`), and `expire` accepts Unix **seconds** or an ISO date-time string. Per-user methods accept either a `username` (`string`) or numeric `id` (`number`).

```ts
const GB = 1024 ** 3
const DAY_SEC = 86_400

// Create
const user = await client.users.create({
  username: 'alice',
  data_limit: 50 * GB,
  expire: Math.floor(Date.now() / 1000) + 30 * DAY_SEC,
  status: 'active',
})

// Update by username or numeric id
await client.users.update('alice', { data_limit: 100 * GB, note: 'vip' })
await client.users.update(user.id, { note: 'updated by id' })

// Filter by single or multiple statuses
const page = await client.users.list({ search: 'alice', status: ['active', 'limited'] })
console.log(page.total, page.users)

// Iterate across all pages lazily
for await (const item of client.users.iterate({ status: ['active', 'limited'] }, { pageSize: 50 })) {
  console.log(item.username, item.used_traffic)
}

// Delete
await client.users.remove('alice')
```

### Nodes & Live Logs (SSE)

```ts
const nodes = await client.nodes.list({ status: ['connected', 'error'] })
const stats = await client.nodes.getRealtimeStats(1)
console.log(nodes.total, stats)

const controller = new AbortController()
for await (const line of client.nodes.streamLogs(1, { signal: controller.signal })) {
  console.log(line)
}
```

### Subscriptions

```ts
const sub = await client.subscriptions.get('sub-token', { userAgent: 'clash', hwid: 'device-1' })
const info = await client.subscriptions.getInfo('sub-token')
const clash = await client.subscriptions.getByClientType('sub-token', 'clash')
console.log(info, sub, clash)
```

### Error Handling & Raw Requests

```ts
import { NotFoundError, RateLimitError, ValidationError } from 'pasarguard-sdk'

try {
  await client.users.get('missing-user')
} catch (error) {
  if (error instanceof NotFoundError) {
    console.log('User not found')
  } else if (error instanceof RateLimitError) {
    console.log('Retry after ms:', error.retryAfterMs)
  } else if (error instanceof ValidationError) {
    console.log('Validation detail:', error.detail)
  }
}

// Call any new or custom endpoint directly
const data = await client.get('/api/users', { limit: 10 })
const created = await client.post('/api/user', { username: 'bob' })
const raw = await client.requestRaw({ method: 'GET', path: '/api/system' })
console.log(data, created, raw.status, raw.headers, raw.data)
```

## API Reference

| Resource                 | Methods                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `client.users`           | `create`, `createFromTemplate`, `get`, `update`, `updateWithTemplate`, `remove`, `setDisabled`, `resetUsage`, `revokeSubscription`, `setOwner`, `activateNextPlan`, `getSubscription`, `listSubUpdates`, `getSubUpdateChart`, `list`, `iterate`, `listSimple`, `getUsage`, `getAllUsage`, `getCountMetric`, `getExpired`, `deleteExpired`, `resetAllUsage`, `bulkDelete`, `bulkResetUsage`, `bulkDisable`, `bulkEnable`, `bulkRevokeSubscription`, `bulkSetOwner`, `bulkCreateFromTemplate`, `bulkApplyTemplate`, `bulkModifyExpire`, `bulkModifyDataLimit`, `bulkModifyProxySettings` |
| `client.admins`          | `login`, `loginMiniApp`, `getCurrent`, `create`, `list`, `iterate`, `listSimple`, `update`, `remove`, `getUsage`, `resetUsage`, `disableUsers`, `activateUsers`, `removeUsers`, `bulkDelete`, `bulkResetUsage`, `bulkDisable`, `bulkEnable`, `bulkDisableUsers`, `bulkActivateUsers`, `bulkRemoveUsers`                                                                                                                                                                                                                                                                                |
| `client.adminRoles`      | `list`, `iterate`, `listSimple`, `get`, `create`, `update`, `remove`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `client.apiKeys`         | `create`, `list`, `iterate`, `get`, `update`, `remove`, `revoke`, `bulkDelete`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `client.nodes`           | `getSettings`, `getUsage`, `getOutboundUsage`, `getUserCountMetric`, `list`, `iterate`, `listSimple`, `reconnectAll`, `reorder`, `create`, `get`, `update`, `remove`, `triggerUpdate`, `updateCore`, `updateGeofiles`, `resetUsage`, `reconnect`, `sync`, `streamLogs`, `getStats`, `getRealtimeStats`, `getAllRealtimeStats`, `getOutboundsLatency`, `getUserOnlineIpsAllNodes`, `getUserOnlineStats`, `getUserOnlineIps`, `clearUsageData`, `bulkDelete`, `bulkDisable`, `bulkEnable`, `bulkResetUsage`, `bulkReconnect`, `bulkUpdate`                                               |
| `client.hosts`           | `create`, `get`, `update`, `remove`, `list`, `iterate`, `updateAll`, `bulkDelete`, `bulkDisable`, `bulkEnable`                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `client.groups`          | `create`, `list`, `iterate`, `listSimple`, `get`, `update`, `remove`, `bulkAddToUsers`, `bulkRemoveFromUsers`, `bulkDelete`, `bulkDisable`, `bulkEnable`                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `client.cores`           | `create`, `scanRealityTarget`, `reorder`, `get`, `update`, `remove`, `list`, `iterate`, `listSimple`, `restart`, `bulkDelete`                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `client.clientTemplates` | `create`, `get`, `update`, `remove`, `list`, `iterate`, `listSimple`, `bulkDelete`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `client.userTemplates`   | `create`, `get`, `update`, `remove`, `list`, `iterate`, `listSimple`, `bulkDelete`, `bulkDisable`, `bulkEnable`                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `client.userHwid`        | `list`, `remove`, `reset`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `client.subscriptions`   | `get`, `getHeaders`, `getInfo`, `getRaw`, `getApps`, `getUsage`, `getByClientType`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `client.passkeys`        | `list`, `listForAdmin`, `remove`, `removeForAdmin`, `loginOptions`, `loginVerify`, `registerOptions`, `registerVerify`, `adminRegisterOptions`, `adminRegisterVerify`                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `client.settings`        | `get`, `update`, `getGeneral`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `client.setup`           | `createOwner`, `resetOwnerPassword`, `deleteOwner`, `upgradeOwner`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `client.system`          | `getStats`, `getResources`, `getUsersStats`, `getInbounds`, `getInboundDetails`, `getWireguardSubnets`, `getWorkersHealth`                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `client.health`          | `base`, `health`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `client` (raw & auth)    | `authorize`, `getAuthHeaders`, `request`, `requestRaw`, `get`, `post`, `put`, `patch`, `delete`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

## Development & OpenAPI Sync

```bash
npm run sync:api      # Export latest PasarGuard panel openapi.json (Docker or --url) and regenerate types
npm run generate:api  # Regenerate src/schema/openapi.d.ts from local openapi/openapi.json
npm run check:api     # Verify src/schema/openapi.d.ts matches openapi/openapi.json
npm run update:api    # Sync OpenAPI, typecheck, lint, build, and run tests
npm run typecheck     # Strict TypeScript check
npm run lint          # ESLint + Prettier + layer import rules
npm run build         # Dual ESM + CJS build via tsup
npm test              # Unit and architecture tests
npm run test:e2e      # Docker-backed PasarGuard panel e2e suite
```

## License

MIT
