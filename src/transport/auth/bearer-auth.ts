import type { AuthStrategy } from '../../core/ports'

export type TokenProvider = string | (() => string | Promise<string>)

export class BearerAuth implements AuthStrategy {
  private readonly tokenProvider: TokenProvider

  constructor(token: TokenProvider) {
    if (typeof token === 'string' && token.trim().length === 0) {
      throw new Error('Bearer token must be a non-empty string')
    }
    this.tokenProvider = token
  }

  async getAuthHeaders(): Promise<Record<string, string>> {
    const raw = typeof this.tokenProvider === 'function' ? await this.tokenProvider() : this.tokenProvider
    const token = raw.trim()
    if (!token) {
      throw new Error('Bearer token provider returned an empty token')
    }
    return { Authorization: `Bearer ${token}` }
  }
}
