import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Pagination from '../components/Pagination'

const LIMIT = 20

export default function PokemonList() {
  const [page, setPage] = useState(0) // 0-based
  const [list, setList] = useState([])
  const [count, setCount] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    async function fetchList() {
      setLoading(true); setError(null)
      const offset = page * LIMIT
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${offset}`, { signal: controller.signal })
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setList(data.results)
        setCount(data.count)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally { setLoading(false) }
    }
    fetchList()
    return () => controller.abort()
  }, [page])

  const totalPages = count ? Math.ceil(count / LIMIT) : null

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Pokémon List</h2>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">Error: {error}</div>}

      <ul className="space-y-3">
        {list.map(p => (
          <li key={p.name} className="flex items-center justify-between p-3 bg-white rounded shadow-sm">
            <div className="capitalize">{p.name}</div>
            <Link to={`/pokemon/${p.name}`} className="text-sm px-3 py-1 bg-blue-600 text-white rounded">
              View Details
            </Link>
          </li>
        ))}
      </ul>

      <Pagination
        page={page}
        onPrev={() => setPage(s => Math.max(0, s - 1))}
        onNext={() => setPage(s => s + 1)}
        disablePrev={page === 0}
        disableNext={totalPages !== null ? page + 1 >= totalPages : false}
      />
    </div>
  )
}
