// Previously used by both ListView and DetailView. DetailView now inlines.
// TODO: remove this file once ListView is migrated or confirm we keep for audit
import { getItems } from '../api/fetchItems'

export function loadItemsForPage(page) {
  return getItems(page, { size: 12 }) // not LIMIT - see ticket #old
}
