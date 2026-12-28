# pasarguard-sdk

Zero-dependency, strictly typed TypeScript SDK for the [PasarGuard](https://github.com/PasarGuard/panel) panel API (`v5.6.0`), built on native `fetch` for Node.js 18+ and browsers.

## Features

- Zero runtime dependencies (uses native `fetch`, `AbortSignal`, `ReadableStream`, and `TextDecoder`)
- Full type coverage generated directly from `openapi/openapi.json` via `openapi-typescript`
- Multiple auth strategies: OAuth2 password (single-flight login + automatic 401 refresh), API key (`X-Api-Key`), bearer token (static or async provider), custom strategy, or unauthenticated
- Typed error hierarchy (`AuthenticationError`, `PermissionError`, `NotFoundError`, `ConflictError`, `ValidationError`, `RateLimitError`, `NetworkError`, `TimeoutError`)
- Middleware pipeline with retry/backoff (`Retry-After` aware, idempotent methods by default)
- Async iterators for offset pagination (`sdk.users.iterate()`) and SSE node logs (`sdk.nodes.streamLogs()`)
- Escape-hatch `sdk.request()` for calling new or custom endpoints immediately

## Installation

```sh
npm install pasarguard-sdk
```

## Quick Start

### Password authentication

```ts
import { createPasarGuardClient } from 'pasarguard-sdk'

const sdk = createPasarGuardClient({
  baseUrl: 'https://panel.example.com',
  auth: {
    type: 'password',
    username: 'admin',
    password: 'secret',
  },
})

const me = await sdk.admins.getCurrent()
const user = await sdk.users.create({ username: 'alice', data_limit: 1024 ** 3, status: 'active' })
```

### API key authentication

```ts
import { createPasarGuardClient } from 'pasarguard-sdk'

const sdk = createPasarGuardClient({
  baseUrl: 'https://panel.example.com',
  auth: {
    type: 'apiKey',
    apiKey: 'pg_key_...',
  },
})

const stats = await sdk.system.getStats()
```

## Pagination

```ts
for await (const user of sdk.users.iterate({ status: ['active', 'limited'] }, { pageSize: 50 })) {
  console.log(user.username, user.used_traffic)
}
```

## Streaming Node Logs (SSE)

```ts
const controller = new AbortController()

for await (const line of sdk.nodes.streamLogs(1, { signal: controller.signal })) {
  console.log(line)
}
```

## Error Handling

```ts
import { NotFoundError, RateLimitError, ValidationError } from 'pasarguard-sdk'

try {
  await sdk.users.get('missing-user')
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

## Custom Transport & Middleware

```ts
import { createPasarGuardClient, type Middleware } from 'pasarguard-sdk'

const logger: Middleware = async (req, next) => {
  const start = Date.now()
  const res = await next(req)
  console.log(req.method, req.path, res.status, `${Date.now() - start}ms`)
  return res
}

const sdk = createPasarGuardClient({
  baseUrl: 'https://panel.example.com',
  auth: { type: 'bearer', token: () => getJwtToken() },
  middleware: [logger],
  retries: 2,
  timeoutMs: 15_000,
})
```

## Architecture

The codebase follows a 3-ring Clean Architecture with ESLint-enforced dependency rules:

- `src/core/`: pure ports (`HttpTransport`, `AuthStrategy`, `Middleware`, `RetryPolicy`), error hierarchy, query/path serialization, SSE frame parser, pagination iterator, and retry policy. Zero external deps and no global `fetch`.
- `src/schema/`: OpenAPI-generated types (`openapi.d.ts`) and helper extractors (`types.ts`).
- `src/adapters/`:
  - `auth/`: `PasswordAuth`, `ApiKeyAuth`, `BearerAuth`, `NoAuth`
  - `http/`: `FetchTransport`, `PipelineTransport`, `composeMiddleware`, `createAuthMiddleware`, `createRetryMiddleware`
  - `resources/`: 17 cohesive resource gateways covering all 217 panel v5.6.0 operations
- `src/client.ts`: composition root and `PasarGuardClient` facade.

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
