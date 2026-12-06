# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-06

### Added

- Support for the PasarGuard panel 5.6.0 API (185 endpoints, up from 74).
- New API groups on `PasarGuardSDK`: `adminRoles`, `apiKeys`, `clientTemplate`, `passkeys`, `settings`, `setup` and `userHwid`.
- End-to-end test suite against a real panel in Docker: `npm run test:e2e`.

### Changed

- **Breaking:** generated methods and types follow the panel 5.6.0 spec. Check calls whose parameters changed.
- **Breaking:** `logs.connectByNode` streams Server-Sent Events from `GET /api/node/{nodeId}/logs`, as the panel no longer serves WebSocket logs. `onMessage` receives the log line as a string, and `onError` receives the thrown error. Needs a global `fetch` (browsers, Node.js 18+).

### Removed

- **Breaking:** `logs.connectByCore`: the panel has no core log stream any more.
- **Breaking:** the `interval` log option.
- The `ws` dependency.

### Fixed

- Query filters that accept one value or a list, such as `status` and `data_limit_reset_strategy`, were sent one character per parameter. They now send `status=active`, or repeat the key for a list.

## [1.5.1] - 2026-02-04

Republish of 1.5.0 with no code changes.

[2.0.0]: https://github.com/mehdikhody/pasarguard-sdk/compare/v1.5.1...v2.0.0
[1.5.1]: https://github.com/mehdikhody/pasarguard-sdk/compare/v1.5.0...v1.5.1
