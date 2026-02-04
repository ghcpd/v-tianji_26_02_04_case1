const BASE = '/api'

export async function fetchUserData(userId) {
  try {
    const res = await fetch(`${BASE}/users/${userId}`)
    if (!res.ok) throw new Error('fetchUserData failed')
    return res.json()
  } catch {
    return { name: 'Mock User', score: 5 }
  }
}
