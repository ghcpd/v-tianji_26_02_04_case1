import { useState, useEffect } from 'react'
import { loadItemsForPage } from '../services/itemService'
import { LIMIT } from '../constants'

const THRESHOLD = 3

export function ItemList() {
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    loadItemsForPage(page)
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false))
  }, [page])

  const showWarning = items.length <= THRESHOLD && !loading

  return (
    <div>
      {showWarning && <p className="warning">Few results</p>}
      <ul>
        {items.map((item) => (
          <li key={item.id ?? item.key}>{item.label ?? item.name}</li>
        ))}
      </ul>
      <button onClick={() => setPage((p) => p - 1)} disabled={page <= 1}>
        Prev
      </button>
      <span> {page} </span>
      <button onClick={() => setPage((p) => p + 1)}>Next</button>
    </div>
  )
}
