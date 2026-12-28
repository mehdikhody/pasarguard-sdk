import { describe, expect, it } from 'vitest'

import { buildPath, serializeQuery } from '../../src/core/query'

describe('serializeQuery', () => {
  it('returns empty string for undefined or empty params', () => {
    expect(serializeQuery()).toBe('')
    expect(serializeQuery({})).toBe('')
  })

  it('omits null and undefined values and preserves booleans and numbers', () => {
    expect(serializeQuery({ a: undefined, b: null, enabled: false, limit: 0, q: 'alice' })).toBe(
      '?enabled=false&limit=0&q=alice'
    )
  })

  it('repeats keys for array values and skips nullish items inside arrays', () => {
    expect(serializeQuery({ status: ['active', undefined, 'disabled', null] })).toBe('?status=active&status=disabled')
  })
})

describe('buildPath', () => {
  it('encodes substituted path parameters', () => {
    expect(buildPath('/api/user/{username}/hwids/{hwid}', { username: 'a/b c', hwid: 'id#1' })).toBe(
      '/api/user/a%2Fb%20c/hwids/id%231'
    )
  })

  it('throws when a required placeholder parameter is missing', () => {
    expect(() => buildPath('/api/node/{node_id}', {})).toThrow(/Missing path parameter "node_id"/)
  })
})
