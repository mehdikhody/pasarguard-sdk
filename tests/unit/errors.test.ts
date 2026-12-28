import { describe, expect, it } from 'vitest'

import {
  AuthenticationError,
  ConflictError,
  createHttpError,
  HttpError,
  NotFoundError,
  parseRetryAfterMs,
  PermissionError,
  RateLimitError,
  ValidationError,
} from '../../src/core/errors'

describe('createHttpError', () => {
  it('maps status codes to specialized error subclasses', () => {
    expect(createHttpError(401, 'bad token')).toBeInstanceOf(AuthenticationError)
    expect(createHttpError(403, 'denied')).toBeInstanceOf(PermissionError)
    expect(createHttpError(404, 'missing')).toBeInstanceOf(NotFoundError)
    expect(createHttpError(409, 'duplicate')).toBeInstanceOf(ConflictError)
    expect(createHttpError(422, { field: 'invalid' })).toBeInstanceOf(ValidationError)

    const rateLimited = createHttpError(429, 'slow down', new Headers({ 'retry-after': '5' }))
    expect(rateLimited).toBeInstanceOf(RateLimitError)
    expect((rateLimited as RateLimitError).retryAfterMs).toBe(5000)

    const generic = createHttpError(500, 'boom', undefined, 'https://panel.local/api/users')
    expect(generic).toBeInstanceOf(HttpError)
    expect(generic.message).toBe('HTTP 500: boom')
    expect(generic.url).toBe('https://panel.local/api/users')
  })
})

describe('parseRetryAfterMs', () => {
  it('parses integer seconds and HTTP-date values', () => {
    const now = Date.UTC(2026, 0, 1, 0, 0, 0)
    expect(parseRetryAfterMs(new Headers({ 'retry-after': '12' }), now)).toBe(12_000)

    const future = new Date(now + 4000).toUTCString()
    expect(parseRetryAfterMs(new Headers({ 'retry-after': future }), now)).toBe(4000)

    const past = new Date(now - 5000).toUTCString()
    expect(parseRetryAfterMs(new Headers({ 'retry-after': past }), now)).toBe(0)

    expect(parseRetryAfterMs(new Headers({ 'retry-after': 'not-a-date' }), now)).toBeUndefined()
    expect(parseRetryAfterMs(undefined, now)).toBeUndefined()
  })
})
