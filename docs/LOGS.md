# 📡 Node Logs

PasarGuardSDK streams live node logs from the panel over Server-Sent Events (`GET /api/node/{nodeId}/logs`). It uses the global `fetch`, so it works in browsers and Node.js 18+.

## Streaming Node Logs

```ts
const closeNodeLogs = await sdk.logs.connectByNode(nodeId, {
  onMessage: line => console.log('Node log:', line),
  onError: error => console.error('Log stream error:', error),
})

// Later
closeNodeLogs()
```

`connectByNode` resolves once the stream is open and rejects if the panel refuses it. On a `401` or `403` it re-authenticates once and retries.

## Closing All Streams

```ts
sdk.logs.closeAllConnections()
```

## Migrating from 1.x

- The panel no longer serves logs over WebSocket. Logs now use Server-Sent Events.
- `connectByCore` is removed: the panel has no core log stream any more.
- The `interval` option is removed.
- `onMessage` receives the log line as a string.
- `onError` receives the thrown error.
