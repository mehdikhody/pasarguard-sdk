import type { components, operations, paths } from './openapi'

export type { components, operations, paths }

export type Schemas = components['schemas']

export type EntityRef = string | number

export type OpQuery<P extends keyof paths, M extends keyof paths[P]> = paths[P][M] extends {
  parameters: { query?: infer Q }
}
  ? Q
  : never

export type OpBody<P extends keyof paths, M extends keyof paths[P]> = paths[P][M] extends {
  requestBody: { content: { 'application/json': infer B } }
}
  ? B
  : paths[P][M] extends { requestBody?: { content: { 'application/json': infer B } } }
    ? B
    : paths[P][M] extends { requestBody: { content: { 'application/x-www-form-urlencoded': infer B } } }
      ? B
      : never

export type OpResponse<P extends keyof paths, M extends keyof paths[P]> = paths[P][M] extends {
  responses: { 200: { content: { 'application/json': infer R } } }
}
  ? R
  : paths[P][M] extends { responses: { 201: { content: { 'application/json': infer R } } } }
    ? R
    : paths[P][M] extends { responses: { 200: { content: { 'text/html': infer R } } } }
      ? R
      : paths[P][M] extends { responses: { 204: unknown } }
        ? void
        : unknown
