import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function PokemonDetail() {
    const { name } = useParams()
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!name) return
        let mounted = true
        setLoading(true)
        setError(null)
        setData(null)

        fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
            .then(res => {
                if (!res.ok) throw new Error('Pokémon not found')
                return res.json()
            })
            .then(json => { if (mounted) setData(json) })
            .catch(err => { if (mounted) setError(err.message) })
            .finally(() => { if (mounted) setLoading(false) })

        return () => { mounted = false }
    }, [name])

    return (
        <div>
            <Link to="/" className="text-sm text-blue-600 mb-4 inline-block">← Back to list</Link>
            {loading && <div>Loading...</div>}
            {error && <div className="text-red-600">Error: {error}</div>}
            {data && (
                <div className="mt-4 p-4 bg-white rounded shadow max-w-md">
                    <div className="flex items-center gap-4">
                        <img
                            src={data.sprites?.front_default || ''}
                            alt={data.name}
                            className="w-24 h-24"
                        />
                        <div>
                            <h3 className="text-2xl font-bold capitalize">{data.name}</h3>
                            <p>ID: <span className="font-medium">{data.id}</span></p>
                            <p>Weight: <span className="font-medium">{data.weight}</span></p>
                            <p>Types: {data.types.map(t => <span key={t.slot} className="capitalize mr-2">{t.type.name}</span>)}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
