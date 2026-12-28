import { describe, expect, it } from 'vitest'

import { parseSseStream, type SseEvent } from '../../src/core/sse'

async function* fromChunks(chunks: string[]): AsyncGenerator<string> {
  for (const chunk of chunks) {
    yield chunk
  }
}

async function collect(chunks: string[]): Promise<SseEvent[]> {
  const events: SseEvent[] = []
  for await (const event of parseSseStream(fromChunks(chunks))) {
    events.push(event)
  }
  return events
}

describe('parseSseStream', () => {
  it('parses frames split across chunk boundaries and CRLF endings', async () => {
    const events = await collect(['event: log\r\nid: 1\r\nda', 'ta: line one\r\nretry: 3000\r\n\r\n'])
    expect(events).toEqual([{ event: 'log', id: '1', retry: 3000, data: 'line one' }])
  })

  it('joins multi-line data fields and skips comment frames', async () => {
    const events = await collect([': heartbeat\n\ndata: alpha\ndata:beta\n\n'])
    expect(events).toEqual([{ data: 'alpha\nbeta' }])
  })

  it('flushes a trailing event without a terminating blank line at EOF', async () => {
    const events = await collect(['data: final message'])
    expect(events).toEqual([{ data: 'final message' }])
  })

  it('ignores invalid retry values and ids containing null bytes', async () => {
    const events = await collect(['id: bad\0id\nretry: abc\ndata: ok\n\n'])
    expect(events).toEqual([{ data: 'ok' }])
  })
})
