# pasarguard-sdk

Zero-dependency, strictly typed TypeScript SDK for the [PasarGuard](https://github.com/PasarGuard/panel) panel API (`v5.6.0`), built on native `fetch` for Node.js 18+ and browsers.

## Features

- Zero runtime dependencies (uses native `fetch`, `AbortSignal`, `ReadableStream`, and `TextDecoder`)
- Full type coverage generated directly from `openapi/openapi.json` via `openapi-typescript`
- Multiple auth strategies: OAuth2 password (single-flight login + automatic 401 refresh), API key (`X-Api-Key`), bearer token (static or async provider), custom strategy, or unauthenticated
- Built-in retry/backoff (`Retry-After` aware, idempotent methods by default) directly in `FetchTransport`
- Typed error hierarchy (`AuthenticationError`, `PermissionError`, `NotFoundError`, `ConflictError`, `ValidationError`, `RateLimitError`, `NetworkError`, `TimeoutError`)
- Async iterators for offset pagination (`pg.users.iterate()`) and SSE node logs (`pg.nodes.streamLogs()`)
- Raw HTTP helpers (`pg.get`, `pg.post`, `pg.put`, `pg.patch`, `pg.delete`, `pg.request`, `pg.requestRaw`) for calling new or custom endpoints immediately

## Installation

```sh
npm install pasarguard-sdk
```

## Quick Start

### Password authentication

```ts
import { PasarGuard } from 'pasarguard-sdk'

const pg = new PasarGuard({
  baseUrl: 'https://panel.example.com',
  username: 'admin',
  password: 'secret',
})

const me = await pg.admins.getCurrent()
const user = await pg.users.create({ username: 'alice', data_limit: 1024 ** 3, status: 'active' })
```

### API key authentication

```ts
import { PasarGuard } from 'pasarguard-sdk'

const pg = new PasarGuard({
  baseUrl: 'https://panel.example.com',
  apiKey: 'pg_key_...',
})

const stats = await pg.system.getStats()
```

### Bearer token or custom auth

```ts
import { PasarGuard } from 'pasarguard-sdk'

const pg = new PasarGuard({
  baseUrl: 'https://panel.example.com',
  token: () => getJwtToken(),
  retries: 2,
  timeoutMs: 15_000,
})
```

## Pagination

```ts
for await (const user of pg.users.iterate({ status: ['active', 'limited'] }, { pageSize: 50 })) {
  console.log(user.username, user.used_traffic)
}
```

## Streaming Node Logs (SSE)

```ts
const controller = new AbortController()

for await (const line of pg.nodes.streamLogs(1, { signal: controller.signal })) {
  console.log(line)
}
```

## Error Handling

```ts
import { NotFoundError, RateLimitError, ValidationError } from 'pasarguard-sdk'

try {
  await pg.users.get('missing-user')
} catch (error) {
  if (error instanceof NotFoundError) {
    console.log('User not found')
  } else if (error instanceof RateLimitError) {
    console.log('Retry after ms:', error.retryAfterMs)
  } else if (error instanceof ValidationError) {
    console.log('Validation detail:', error.detail)
  }
}
```

## Raw Requests & Custom Transport

```ts
const data = await pg.get('/api/users', { limit: 10 })
const created = await pg.post('/api/user', { username: 'bob' })
const raw = await pg.requestRaw({ method: 'GET', path: '/api/system' })
console.log(raw.status, raw.headers, raw.data)
```

Pass a custom `transport` implementing `HttpTransport` (or a custom `fetch` implementation) to override HTTP behavior without extra layers.

## Architecture

The codebase follows a clean inward-dependency layout enforced by both ESLint and `tests/architecture/dependency-rule.test.ts`:

- `src/core/`: pure ports (`HttpTransport`, `AuthStrategy`, `RetryPolicy`), error hierarchy, query/path serialization, SSE frame parser, pagination iterator, and retry policy. Zero external deps and no global `fetch`.
- `src/schema/`: OpenAPI-generated types (`openapi.d.ts`) and helper extractors (`types.ts`).
- `src/transport/`: `FetchTransport` (auth injection, single 401 refresh, retry/backoff, SSE streaming) and `auth/` strategies (`PasswordAuth`, `ApiKeyAuth`, `BearerAuth`, `NoAuth`).
- `src/resources/`: 17 cohesive resource gateways covering all 217 panel v5.6.0 operations.
- `src/client.ts`: `PasarGuard` facade and composition root.

## Development

```sh
npm run schema:generate
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e # requires Docker
```

## License

MIT
