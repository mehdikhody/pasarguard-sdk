import { AuthService } from './AuthService'

export interface LogOptions {
  /** Called with each log line */
  onMessage: (data: string) => void
  /** Called when the stream fails */
  onError?: (error: unknown) => void
}

export class LogsApi {
  private basePath: string
  private authService: AuthService
  private activeConnections: Set<AbortController> = new Set()

  /**
   * Creates an API instance for streaming logs over Server-Sent Events.
   * @param basePath The base URL of the panel.
   * @param authService Authentication service for managing tokens.
   */
  constructor(basePath: string, authService: AuthService) {
    this.basePath = basePath.replace(/\/+$/, '')
    this.authService = authService
  }

  private async open(url: string, signal: AbortSignal, retried = false): Promise<Response> {
    await this.authService.waitForAuth()
    const res = await fetch(url, {
      headers: { Accept: 'text/event-stream', Authorization: `Bearer ${this.authService.accessToken}` },
      signal,
    })
    if ((res.status === 401 || res.status === 403) && !retried) {
      await this.authService.retryAuth()
      return this.open(url, signal, true)
    }
    if (!res.ok || !res.body) throw new Error(`Log stream failed with status ${res.status}`)
    return res
  }

  /**
   * Streams logs of a specific node (`GET /api/node/{nodeId}/logs`).
   * @param nodeId The ID of the node whose logs should be streamed.
   * @param options Callbacks for log lines and errors.
   * @returns A function that closes the stream.
   */
  async connectByNode(nodeId: number | string, options: LogOptions): Promise<() => void> {
    const controller = new AbortController()
    this.activeConnections.add(controller)
    const close = () => {
      controller.abort()
      this.activeConnections.delete(controller)
    }

    const res = await this.open(`${this.basePath}/api/node/${nodeId}/logs`, controller.signal).catch(e => {
      close()
      throw e
    })

    void (async () => {
      const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader()
      let buffer = ''
      try {
        for (;;) {
          const { value, done } = await reader.read()
          if (done) break
          buffer += value
          const events = buffer.split(/\r?\n\r?\n/)
          buffer = events.pop()!
          for (const event of events) {
            const data = event
              .split(/\r?\n/)
              .filter(line => line.startsWith('data:'))
              .map(line => line.slice(line.startsWith('data: ') ? 6 : 5))
            if (data.length) options.onMessage(data.join('\n'))
          }
        }
      } catch (e) {
        if (!controller.signal.aborted) options.onError?.(e)
      } finally {
        this.activeConnections.delete(controller)
      }
    })()

    return close
  }

  /**
   * Closes all active log streams.
   */
  closeAllConnections() {
    this.activeConnections.forEach(controller => controller.abort())
    this.activeConnections.clear()
  }
}
