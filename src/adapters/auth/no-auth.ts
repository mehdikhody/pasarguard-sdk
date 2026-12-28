import type { AuthStrategy } from '../../core/ports'

export class NoAuth implements AuthStrategy {
  async getAuthHeaders(): Promise<Record<string, string>> {
    return {}
  }
}
