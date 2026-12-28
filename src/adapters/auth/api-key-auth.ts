import type { AuthStrategy } from '../../core/ports'

export class ApiKeyAuth implements AuthStrategy {
  private readonly apiKey: string

  constructor(apiKey: string) {
    if (!apiKey || apiKey.trim().length === 0) {
      throw new Error('apiKey must be a non-empty string')
    }
    this.apiKey = apiKey.trim()
  }

  async getAuthHeaders(): Promise<Record<string, string>> {
    return { 'X-Api-Key': this.apiKey }
  }
}
