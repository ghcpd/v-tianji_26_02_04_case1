import { useState, useEffect } from 'react'
import { getItems } from '../api/fetchItems'
import { PAGE_SIZE } from '../constants'

// Was using itemService.loadItemsForPage until Q3 refactor
export function ItemDetail({ id }) {
  const [item, setItem] = useState(null)

  useEffect(() => {
    getItems(1, { size: PAGE_SIZE })
      .then((data) => {
        const list = Array.isArray(data) ? data : []
        const found = list.find((i) => String(i.id) === String(id))
        setItem(found ?? null)
      })
  }, [id])

  if (!item) return <p>Loading...</p>
  return (
    <div>
      <h2>{item.label ?? item.name}</h2>
      <p>{item.status === 'active' ? 'Active' : 'Done'}</p>
    </div>
  )
}
