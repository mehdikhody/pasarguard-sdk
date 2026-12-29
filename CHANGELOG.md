# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [4.0.0] - 2026-12-29

### Added

- OpenAPI sync and verification scripts (`sync:api`, `generate:api`, `check:api`, `update:api` via `scripts/sync-openapi.mjs`).
- Architecture dependency-rule test (`tests/architecture/dependency-rule.test.ts`).

### Changed

- **Breaking:** Replaced `createPasarGuardClient` / `PasarGuardClient` with `new PasarGuard(options)` supporting flat shorthand auth options (`apiKey`, `username`+`password`, `token`) alongside `auth`.
- **Breaking:** `HttpTransport.request()` now returns decoded data `Promise<T>` directly; use `requestRaw()` for `{ status, headers, data }`. Added `get`, `post`, `put`, `patch`, `delete`, `request`, and `requestRaw` helpers on `PasarGuard`.
- Flattened `src/adapters/auth` and `src/adapters/http` into `src/transport/`, and `src/adapters/resources` into `src/resources/`. Auth injection, single 401 refresh, and retry/backoff now live directly in `FetchTransport`.
- Rewrote `README.md` in a concise API-reference format.

### Removed

- **Breaking:** Removed the middleware layer (`Middleware`, `NextHandler`, `composeMiddleware`, `createAuthMiddleware`, `createRetryMiddleware`, `PipelineTransport`, and `options.middleware`).
- Removed repository agent, skill, and husky files (`AGENTS.md`, `CLAUDE.md`, `.agents/`, `.claude/`, `.husky/`, `skills-lock.json`, `commitlint.config.js`, `lint-staged.config.js`).

## [3.0.0] - 2026-12-29

### Added

- Clean-room rewrite targeting PasarGuard panel v5.6.0 with a 3-ring Clean Architecture.
- Zero runtime dependencies using native `fetch`, `AbortSignal`, `ReadableStream`, and `TextDecoder`.
- Type-only OpenAPI code generation via `openapi-typescript` (`src/schema/openapi.d.ts`).
- Auth strategies: `PasswordAuth` (single-flight login and automatic 401 refresh), `ApiKeyAuth` (`X-Api-Key`), `BearerAuth` (static or async provider), `NoAuth`, and custom `AuthStrategy` support.
- Composable middleware pipeline with idempotent retry/backoff and `Retry-After` handling.
- Typed error hierarchy (`AuthenticationError`, `PermissionError`, `NotFoundError`, `ConflictError`, `ValidationError`, `RateLimitError`, `NetworkError`, `TimeoutError`).
- Resource gateways covering all 217 PasarGuard panel v5.6.0 operations across 17 routers, with unified username/id references for users and admins.
- Async iterators for offset pagination (`iterate()`) and Server-Sent Events node log streaming (`nodes.streamLogs()`).
- Unit test suite using Vitest and `FakeTransport`, plus Docker-backed e2e suite.
- GitHub Actions CI, e2e, and OIDC trusted publishing release workflow (`release.yml`).

[Unreleased]: https://github.com/mehdikhody/pasarguard-sdk/compare/v4.0.0...HEAD
[4.0.0]: https://github.com/mehdikhody/pasarguard-sdk/compare/v3.0.0...v4.0.0
[3.0.0]: https://github.com/mehdikhody/pasarguard-sdk/releases/tag/v3.0.0
