import type { QueryParams } from './ports'

/**
 * Serializes query parameters for FastAPI-compatible endpoints.
 * Omits `null`/`undefined` values and repeats the key for array values.
 */
export function serializeQuery(params?: QueryParams): string {
  if (!params) return ''

  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined && item !== null) {
          search.append(key, String(item))
        }
      }
    } else {
      search.append(key, String(value))
    }
  }

  const serialized = search.toString()
  return serialized ? `?${serialized}` : ''
}

export function buildPath(template: string, params: Record<string, string | number>): string {
  return template.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    if (!(key in params)) {
      throw new Error(`Missing path parameter "${key}" for template "${template}"`)
    }
    return encodeURIComponent(String(params[key]))
  })
}
