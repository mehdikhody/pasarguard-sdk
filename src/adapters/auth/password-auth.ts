import { AuthenticationError } from '../../core/errors'
import type { AuthStrategy, HttpTransport } from '../../core/ports'

export interface PasswordAuthOptions {
  username: string
  password: string
  token?: string
}

interface TokenPayload {
  access_token?: string
}

export class PasswordAuth implements AuthStrategy {
  private readonly transport: HttpTransport
  private readonly username: string
  private readonly password: string
  private token?: string
  private inFlight: Promise<string> | null = null

  constructor(transport: HttpTransport, options: PasswordAuthOptions) {
    if (!options.username || !options.password) {
      throw new Error('username and password are required for password authentication')
    }
    this.transport = transport
    this.username = options.username
    this.password = options.password
    this.token = options.token?.trim() || undefined
  }

  get accessToken(): string | undefined {
    return this.token
  }

  clearToken(): void {
    this.token = undefined
  }

  async authenticate(force = false, signal?: AbortSignal): Promise<string> {
    if (!force && this.token) return this.token
    if (this.inFlight && !force) return this.inFlight

    // Wait for any active login when forcing? No — start a fresh request only if no forced refresh is active.
    const request = this.fetchToken(signal).finally(() => {
      if (this.inFlight === request) {
        this.inFlight = null
      }
    })
    this.inFlight = request
    return request
  }

  async getAuthHeaders(signal?: AbortSignal): Promise<Record<string, string>> {
    const token = await this.authenticate(false, signal)
    return { Authorization: `Bearer ${token}` }
  }

  async onUnauthorized(signal?: AbortSignal): Promise<boolean> {
    this.token = undefined
    await this.authenticate(true, signal)
    return true
  }

  private async fetchToken(signal?: AbortSignal): Promise<string> {
    let response
    try {
      response = await this.transport.request<TokenPayload>({
        method: 'POST',
        path: '/api/admin/token',
        body: { username: this.username, password: this.password },
        bodyType: 'form',
        skipAuth: true,
        signal,
      })
    } catch (error) {
      this.token = undefined
      if (error instanceof AuthenticationError) throw error
      throw new AuthenticationError({
        status: 401,
        detail: error instanceof Error ? error.message : 'Authentication failed',
        cause: error,
      })
    }

    const token = response.data?.access_token
    if (!token) {
      this.token = undefined
      throw new AuthenticationError({
        status: 401,
        detail: 'Authentication response did not include an access_token',
      })
    }

    this.token = token
    return token
  }
}
