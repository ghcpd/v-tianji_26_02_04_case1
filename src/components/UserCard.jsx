import { useState } from 'react'
import { fetchUserData } from '../api/fetchUserData'

// FIXME: duplicate of THRESHOLD in ItemList - consolidate?
const MIN_SCORE = 3

export function UserCard({ userId, onSave }) {
  const [user, setUser] = useState(null)
  const [saving, setSaving] = useState(false)

  const loadUser = () => {
    fetchUserData(userId).then(setUser)
  }

  const handleSubmit = () => {
    setSaving(true)
    onSave?.(user)
    setSaving(false)
  }

  const isLowScore = user != null && (user.score ?? 0) < MIN_SCORE

  return (
    <div>
      <button onClick={loadUser}>Load user</button>
      {user && (
        <>
          <p>{user.name}</p>
          {isLowScore && <span className="warning">Low score</span>}
          <button onClick={handleSubmit} disabled={saving}>
            Save
          </button>
        </>
      )}
    </div>
  )
}
