import { describe, expect, it, vi } from 'vitest'

import { paginateOffset } from '../../src/core/pagination'

describe('paginateOffset', () => {
  it('stops when offset reaches total', async () => {
    const fetchPage = vi.fn(async (offset: number, limit: number) => {
      const all = [1, 2, 3, 4]
      return { items: all.slice(offset, offset + limit), total: all.length }
    })

    const collected: number[] = []
    for await (const item of paginateOffset(fetchPage, { pageSize: 2 })) {
      collected.push(item)
    }

    expect(collected).toEqual([1, 2, 3, 4])
    expect(fetchPage).toHaveBeenCalledTimes(2)
    expect(fetchPage).toHaveBeenNthCalledWith(1, 0, 2)
    expect(fetchPage).toHaveBeenNthCalledWith(2, 2, 2)
  })

  it('stops on short page without total and on empty page', async () => {
    const fetchPage = vi
      .fn<(offset: number, limit: number) => Promise<{ items: string[] }>>()
      .mockResolvedValueOnce({ items: ['a', 'b'] })
      .mockResolvedValueOnce({ items: ['c'] })

    const collected: string[] = []
    for await (const item of paginateOffset(fetchPage, { pageSize: 2, startOffset: 10 })) {
      collected.push(item)
    }

    expect(collected).toEqual(['a', 'b', 'c'])
    expect(fetchPage).toHaveBeenNthCalledWith(1, 10, 2)
    expect(fetchPage).toHaveBeenNthCalledWith(2, 12, 2)

    const empty = vi
      .fn<(offset: number, limit: number) => Promise<{ items: string[] }>>()
      .mockResolvedValue({ items: [] })
    const none: string[] = []
    for await (const item of paginateOffset(empty, { pageSize: 5 })) {
      none.push(item)
    }
    expect(none).toEqual([])
    expect(empty).toHaveBeenCalledTimes(1)
  })

  it('stops fetching when caller breaks early', async () => {
    const fetchPage = vi.fn(async (offset: number, limit: number) => ({
      items: Array.from({ length: limit }, (_, i) => offset + i),
      total: 100,
    }))

    const collected: number[] = []
    for await (const item of paginateOffset(fetchPage, { pageSize: 3 })) {
      collected.push(item)
      if (collected.length === 2) break
    }

    expect(collected).toEqual([0, 1])
    expect(fetchPage).toHaveBeenCalledTimes(1)
  })

  it('rejects invalid pageSize or startOffset', async () => {
    const noop = async () => ({ items: [] })
    await expect(paginateOffset(noop, { pageSize: 0 }).next()).rejects.toThrow(RangeError)
    await expect(paginateOffset(noop, { pageSize: 1.5 }).next()).rejects.toThrow(RangeError)
    await expect(paginateOffset(noop, { startOffset: -1 }).next()).rejects.toThrow(RangeError)
  })
})
