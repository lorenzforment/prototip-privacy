import { useState, useRef } from 'react'
import { useApp } from '../../../context/AppContext'
import { Link } from 'react-router-dom'
import { Search, Clock, BadgeCheck, Lock, X, ChevronLeft, ChevronRight } from 'lucide-react'

const recentlyViewed = [
  { handle: 'camila', name: 'Camila', avatar: 'https://i.pravatar.cc/300?img=1' },
  { handle: 'fernanda', name: 'Fernanda', avatar: 'https://i.pravatar.cc/300?img=5' },
  { handle: 'julia', name: 'Júlia', avatar: 'https://i.pravatar.cc/300?img=9' },
]

export default function Busca() {
  const { actresses } = useApp()
  const [tab, setTab] = useState('descobrir')
  const [query, setQuery] = useState('')
  const top10Ref = useRef(null)

  const results = query.trim()
    ? actresses.filter(
        (a) =>
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.handle.toLowerCase().includes(query.toLowerCase())
      )
    : []

  return (
    <div className="py-6 px-4">

      {/* Tabs */}
      <div className="flex items-center justify-center gap-0 mb-6">
        <button
          onClick={() => setTab('descobrir')}
          className={`px-8 py-2.5 text-xl font-bold transition-colors ${
            tab === 'descobrir' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Descobrir
        </button>
        <span className="text-zinc-700 text-xl select-none">|</span>
        <button
          onClick={() => setTab('pesquisar')}
          className={`px-8 py-2.5 text-xl font-bold transition-colors ${
            tab === 'pesquisar' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Pesquisar
        </button>
      </div>

      {/* ── DESCOBRIR ── */}
      {tab === 'descobrir' && (
        <div className="space-y-10">

          {/* Top 10 */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-bold text-base">Top 10</h2>
              <Link to="/top10" className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1">
                Ver mais <Search size={11} />
              </Link>
            </div>
            <div className="relative">
              <div ref={top10Ref} className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
                {actresses.slice(0, 10).map((actress, i) => (
                  <Link
                    key={actress.id}
                    to={`/atrizes/${actress.handle}`}
                    className="relative rounded-2xl overflow-hidden group shrink-0"
                    style={{ width: 'calc((100% - 48px) / 6)', minWidth: 'calc((100% - 48px) / 6)', height: '280px' }}
                  >
                    <img src={actress.photos[0]} alt={actress.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <span className="absolute top-2 left-3 text-5xl font-black text-white drop-shadow-lg leading-none">{i + 1}</span>
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center gap-1 mb-0.5">
                        <p className="text-xl font-bold text-white truncate">{actress.name}</p>
                        <BadgeCheck size={16} className="text-pink-400 shrink-0" />
                      </div>
                      <p className="text-base text-zinc-300">@{actress.handle}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <button
                onClick={() => top10Ref.current?.scrollBy({ left: -300, behavior: 'smooth' })}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-lg"
                style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
              >
                <ChevronLeft size={18} className="text-white" />
              </button>
              <button
                onClick={() => top10Ref.current?.scrollBy({ left: 300, behavior: 'smooth' })}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-lg"
                style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
              >
                <ChevronRight size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Criadores em destaque */}
          <div>
            <h2 className="text-white font-bold text-base mb-4">Destaque</h2>
            <div className="grid grid-cols-3 gap-3">
              {actresses.slice(0, 12).map((actress) => (
                <Link
                  key={actress.id}
                  to={`/atrizes/${actress.handle}`}
                  className="relative rounded-2xl overflow-hidden group block"
                  style={{ height: '280px' }}
                >
                  <img src={actress.avatar} alt={actress.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center gap-1 mb-1">
                      <span className="text-lg font-bold text-white truncate">{actress.name}</span>
                      <BadgeCheck size={15} className="text-pink-400 shrink-0" />
                    </div>
                    <span className="text-sm text-zinc-300">@{actress.handle}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Os que mais cresceram — grid 2x5 com banner */}
          <div>
            <h2 className="text-white font-bold text-base mb-4">Os que mais cresceram</h2>
            <div className="grid grid-cols-5 gap-3">
              {actresses.slice(0, 10).map((actress, i) => (
                <Link
                  key={actress.id}
                  to={`/atrizes/${actress.handle}`}
                  className="relative h-20 rounded-xl overflow-hidden group"
                >
                  <img src={actress.cover} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.3))' }} />
                  <div className="absolute inset-0 flex items-center gap-2 px-3">
                    <span className="text-white font-black text-lg w-5 text-center shrink-0 drop-shadow">{i + 1}</span>
                    <img src={actress.avatar} alt={actress.name} className="w-10 h-10 rounded-full object-cover border-2 border-white/30 shrink-0" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <p className="text-xs font-bold text-white truncate">{actress.name}</p>
                        <BadgeCheck size={11} className="text-pink-400 shrink-0" />
                      </div>
                      <p className="text-xs text-white/60 truncate">@{actress.handle}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ── PESQUISAR ── */}
      {tab === 'pesquisar' && (
        <div>
          {/* Input */}
          <div className="relative mb-6">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar criadores..."
              autoFocus
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-10 py-3 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500 transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Results */}
          {query.trim() ? (
            <>
              <p className="text-xs text-zinc-500 mb-3">
                {results.length} resultado{results.length !== 1 ? 's' : ''} para "{query}"
              </p>
              {results.length > 0 ? (
                <div className="space-y-0">
                  {results.map((actress) => (
                    <Link
                      key={actress.id}
                      to={`/atrizes/${actress.handle}`}
                      className="rounded-xl p-2 flex items-center gap-3 transition-colors hover:bg-zinc-900"
                      style={{ backgroundColor: '#09090b' }}
                    >
                      <img src={actress.avatar} alt={actress.name} className="w-12 h-12 rounded-full object-cover border border-zinc-700 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="font-semibold text-white">{actress.name}</p>
                          <BadgeCheck size={13} className="text-pink-400" />
                        </div>
                        <p className="text-xs text-zinc-500">@{actress.handle}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-zinc-500">
                  <p className="text-3xl mb-2">😕</p>
                  <p className="text-sm">Nenhuma atriz encontrada para "{query}"</p>
                </div>
              )}
            </>
          ) : (
            /* Vistos recentemente */
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock size={14} className="text-zinc-500" />
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Vistos recentemente</p>
              </div>
              <div className="space-y-2">
                {recentlyViewed.map((item) => (
                  <Link
                    key={item.handle}
                    to={`/atrizes/${item.handle}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-900 transition-colors group"
                  >
                    <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full object-cover border border-zinc-800" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white">{item.name}</p>
                      <p className="text-xs text-zinc-500">@{item.handle}</p>
                    </div>
                    <Search size={14} className="text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  )
}
