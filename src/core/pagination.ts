export interface OffsetPage<T> {
  items: readonly T[]
  total?: number
}

export interface PaginationOptions {
  pageSize?: number
  startOffset?: number
}

export async function* paginateOffset<T>(
  fetchPage: (offset: number, limit: number) => Promise<OffsetPage<T>>,
  options: PaginationOptions = {}
): AsyncGenerator<T, void, undefined> {
  const pageSize = options.pageSize ?? 50
  const startOffset = options.startOffset ?? 0

  if (!Number.isInteger(pageSize) || pageSize <= 0) {
    throw new RangeError('pageSize must be a positive integer')
  }
  if (!Number.isInteger(startOffset) || startOffset < 0) {
    throw new RangeError('startOffset must be a non-negative integer')
  }

  let offset = startOffset
  while (true) {
    const page = await fetchPage(offset, pageSize)
    if (page.items.length === 0) return

    for (const item of page.items) {
      yield item
    }

    offset += page.items.length
    if (page.items.length < pageSize) return
    if (page.total !== undefined && offset >= page.total) return
  }
}
