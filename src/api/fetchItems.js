import { createMockItems } from '../utils/mockData'

const BASE = '/api'

export async function getItems(page = 1, opts = {}) {
  const size = opts.size ?? 12
  try {
    const res = await fetch(`${BASE}/items?page=${page}&limit=${size}`)
    if (!res.ok) throw new Error('getItems failed')
    const data = await res.json()
    return data.items ?? data
  } catch {
    return createMockItems(size)
  }
}
