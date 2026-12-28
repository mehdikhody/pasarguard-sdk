export interface SseEvent {
  event?: string
  data: string
  id?: string
  retry?: number
}

function parseFrame(frame: string): SseEvent | null {
  if (!frame) return null

  let event: string | undefined
  let id: string | undefined
  let retry: number | undefined
  const dataLines: string[] = []

  for (const line of frame.split(/\r?\n/)) {
    if (line.length === 0 || line.startsWith(':')) continue

    const colonIndex = line.indexOf(':')
    const field = colonIndex === -1 ? line : line.slice(0, colonIndex)
    let value = colonIndex === -1 ? '' : line.slice(colonIndex + 1)
    if (value.startsWith(' ')) value = value.slice(1)

    switch (field) {
      case 'event':
        event = value
        break
      case 'data':
        dataLines.push(value)
        break
      case 'id':
        if (!value.includes('\0')) id = value
        break
      case 'retry':
        if (/^\d+$/.test(value)) retry = Number(value)
        break
    }
  }

  if (dataLines.length === 0) return null

  const parsed: SseEvent = { data: dataLines.join('\n') }
  if (event !== undefined) parsed.event = event
  if (id !== undefined) parsed.id = id
  if (retry !== undefined) parsed.retry = retry
  return parsed
}

export async function* parseSseStream(chunks: AsyncIterable<string>): AsyncGenerator<SseEvent, void, undefined> {
  let buffer = ''

  for await (const chunk of chunks) {
    buffer += chunk
    const frames = buffer.split(/\r?\n\r?\n/)
    buffer = frames.pop() ?? ''

    for (const frame of frames) {
      const parsed = parseFrame(frame)
      if (parsed) yield parsed
    }
  }

  const trailing = parseFrame(buffer)
  if (trailing) yield trailing
}
