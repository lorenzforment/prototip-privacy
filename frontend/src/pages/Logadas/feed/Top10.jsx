import { useApp } from '../../../context/AppContext'
import { Link } from 'react-router-dom'
import { BadgeCheck } from 'lucide-react'

export default function Top10() {
  const { actresses } = useApp()

  // Gera lista de 100 entradas ciclando as atrizes do mock
  const top100 = Array.from({ length: 100 }, (_, i) => ({
    ...actresses[i % actresses.length],
    rank: i + 1,
    uid: i,
  }))

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">Top 100</h1>
        <p className="text-zinc-400 text-sm">As criadoras mais populares do mês</p>
      </div>

      <div className="space-y-3">
        {top100.map((actress) => (
          <Link
            key={actress.uid}
            to={`/atrizes/${actress.handle}`}
            className="block relative h-40 rounded-2xl overflow-hidden group"
          >
            {/* Banner cover */}
            <img
              src={actress.cover}
              alt=""
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.1) 100%)' }}
            />

            {/* Rank number */}
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 font-black text-white leading-none"
              style={{
                fontSize: actress.rank <= 9 ? '2rem' : actress.rank <= 99 ? '1.6rem' : '1.3rem',
                opacity: 0.9,
                textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                minWidth: '2.5rem',
              }}
            >
              {actress.rank}
            </span>

            {/* Avatar — altura total */}
            <img
              src={actress.avatar}
              alt={actress.name}
              className="absolute top-1/2 -translate-y-1/2 rounded-full object-cover border-2 border-white/30 shrink-0"
              style={{ left: '4rem', width: '100px', height: '100px' }}
            />

            {/* Info */}
            <div className="absolute top-1/2 -translate-y-1/2" style={{ left: '11.5rem' }}>
              <div className="flex items-center gap-1.5">
                <span className="text-white font-bold text-xl">{actress.name}</span>
                <BadgeCheck size={16} className="text-pink-400 fill-pink-400/20 shrink-0" />
              </div>
              <span className="text-white/60 text-sm">@{actress.handle}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
