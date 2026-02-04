import { LIMIT } from '../constants'

export function createMockItems(count = LIMIT) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    key: `item-${i + 1}`,
    label: `Item ${i + 1}`,
    name: `Item ${i + 1}`,
    status: i % 2 === 0 ? 'active' : 'done',
  }))
}
