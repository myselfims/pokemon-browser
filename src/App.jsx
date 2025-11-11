import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import PokemonList from './pages/PokemonList'
import PokemonDetail from './pages/PokemonDetail'

export default function App(){
  return (
    <div className="max-w-4xl mx-auto p-4">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Pokémon Browser</h1>
        <Link to="/" className="text-sm text-blue-600">Home</Link>
      </header>

      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </div>
  )
}
