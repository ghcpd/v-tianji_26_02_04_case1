import { useState } from 'react'
import { ItemList } from './components/ItemList'
import { ItemDetail } from './components/ItemDetail'
import { UserCard } from './components/UserCard'

export default function App() {
  const [view, setView] = useState('list')
  const [selectedId, setSelectedId] = useState(null)

  return (
    <div style={{ padding: 16 }}>
      <nav>
        <button
          className={view === 'list' ? 'active' : ''}
          onClick={() => setView('list')}
        >
          List
        </button>
        <button
          className={view === 'detail' ? 'active' : ''}
          onClick={() => setView('detail')}
        >
          Detail
        </button>
        <button
          className={view === 'user' ? 'active' : ''}
          onClick={() => setView('user')}
        >
          User
        </button>
      </nav>
      {view === 'list' && <ItemList />}
      {view === 'detail' && (
        <ItemDetail id={selectedId ?? '1'} />
      )}
      {view === 'user' && (
        <UserCard
          userId="u1"
          onSave={(data) => console.log('saved', data)}
        />
      )}
    </div>
  )
}
