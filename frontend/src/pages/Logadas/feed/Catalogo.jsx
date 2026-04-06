import { useState } from 'react'
import { useApp } from '../../../context/AppContext'
import ActressCard from '../../../components/ActressCard'

export default function Catalogo() {
  const { actresses } = useApp()
  const [filter, setFilter] = useState('all') // all | unlocked | locked
  const [sortBy, setSortBy] = useState('default') // default | price_asc | price_desc

  const filtered = actresses
    .filter((a) => {
      if (filter === 'unlocked') return a.isUnlocked
      if (filter === 'locked') return !a.isUnlocked
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'price_asc') return a.cost1Month - b.cost1Month
      if (sortBy === 'price_desc') return b.cost1Month - a.cost1Month
      return a.id - b.id
    })

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">Catálogo de Atrizes</h1>
        <p className="text-zinc-400 text-sm">{actresses.length} atrizes disponíveis</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="flex gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
          {[
            { value: 'all', label: 'Todas' },
            { value: 'unlocked', label: 'Ativas' },
            { value: 'locked', label: 'Bloqueadas' },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filter === f.value
                  ? 'bg-pink-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-pink-500"
        >
          <option value="default">Ordenar: Padrão</option>
          <option value="price_asc">Menor preço</option>
          <option value="price_desc">Maior preço</option>
        </select>

        <span className="text-xs text-zinc-500 ml-auto">{filtered.length} resultado{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((actress) => (
          <ActressCard key={actress.id} actress={actress} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-zinc-500">
          <p className="text-4xl mb-3">🔍</p>
          <p>Nenhuma atriz encontrada com esse filtro.</p>
        </div>
      )}
    </div>
  )
}
