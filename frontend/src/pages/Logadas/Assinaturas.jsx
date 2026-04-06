import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Search, CheckCircle } from 'lucide-react'

const FILTERS = [
  { id: 'following', label: 'Seguindo' },
  { id: 'expired', label: 'Expirados' },
  { id: 'recent', label: 'Recentes' },
  { id: 'all', label: 'Todos' },
]

export default function Assinaturas() {
  const { actresses } = useApp()
  const [filter, setFilter] = useState('following')
  const [search, setSearch] = useState('')

  const unlocked = actresses.filter((a) => a.isUnlocked)
  const locked = actresses.filter((a) => !a.isUnlocked)

  const getFiltered = () => {
    let list
    if (filter === 'following') list = unlocked
    else if (filter === 'expired') list = locked
    else if (filter === 'recent') list = [...actresses].reverse().slice(0, 6)
    else list = actresses

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter((a) => a.name.toLowerCase().includes(q) || a.handle.toLowerCase().includes(q))
    }
    return list
  }

  const filtered = getFiltered()

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Search */}
      <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-full px-5 py-3 mb-5">
        <Search size={20} className="text-zinc-500 shrink-0" />
        <input
          type="text"
          placeholder="Pesquisar aqui..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
        />
      </div>

      {/* Filter tabs */}
      <div className="flex items-center justify-center gap-6 mb-6">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              filter === f.id
                ? 'text-pink-400 border-pink-400'
                : 'text-zinc-500 border-transparent hover:text-zinc-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Creator grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Search size={32} className="mx-auto mb-3 text-zinc-700" />
          <p className="text-sm text-zinc-500">Nenhum creator encontrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          {filtered.map((a) => (
            <Link
              key={a.handle}
              to={`/atrizes/${a.handle}`}
              className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors"
            >
              {/* Cover */}
              <div className="relative h-28 overflow-hidden">
                <img
                  src={a.cover}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />

                {/* Badge */}
                <span className={`absolute top-2 left-2 text-xs px-2.5 py-0.5 rounded font-medium ${
                  a.isUnlocked
                    ? 'bg-emerald-500/80 text-white'
                    : 'bg-zinc-800/80 text-zinc-300'
                }`}>
                  {a.isUnlocked ? 'Ativo' : 'Gratuito'}
                </span>
              </div>

              {/* Avatar + info */}
              <div className="relative px-3 pb-3 -mt-5">
                <img
                  src={a.avatar}
                  alt={a.name}
                  className="w-11 h-11 rounded-full border-2 border-zinc-900 object-cover mb-1.5"
                />
                <div className="flex items-center gap-1">
                  <p className="text-sm font-bold text-white truncate">{a.name}</p>
                  {a.isUnlocked && <CheckCircle size={13} className="text-pink-400 shrink-0" />}
                </div>
                <p className="text-xs text-zinc-500">@{a.handle}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
