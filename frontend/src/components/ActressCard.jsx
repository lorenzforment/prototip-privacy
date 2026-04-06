import { Link } from 'react-router-dom'

export default function ActressCard({ actress, rank }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition-colors group">
      {rank && (
        <div className="absolute top-2 left-2 z-10 bg-black/80 text-pink-400 font-bold text-sm px-2 py-0.5 rounded-full border border-pink-500/30">
          #{rank}
        </div>
      )}
      <div className="relative">
        <img
          src={actress.photos[0] || actress.avatar}
          alt={actress.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {actress.isUnlocked && (
          <span className="absolute top-2 right-2 bg-green-500/90 text-white text-xs px-2 py-0.5 rounded-full font-medium">
            ✓ Ativo
          </span>
        )}
        {!actress.isUnlocked && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        )}
      </div>
      <div className="p-3">
        <div className="flex items-center gap-2 mb-1">
          <img src={actress.avatar} alt={actress.name} className="w-7 h-7 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold text-white">{actress.name}</p>
            <p className="text-xs text-zinc-500">@{actress.handle}</p>
          </div>
        </div>
        <p className="text-xs text-zinc-400 mb-3 line-clamp-2">{actress.bio}</p>
        {!actress.isUnlocked ? (
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400">
              A partir de <span className="text-pink-400 font-semibold">{actress.cost1Month.toLocaleString('pt-BR')} cr</span>
            </span>
            <Link
              to={`/atrizes/${actress.handle}`}
              className="text-xs bg-gradient-to-r from-pink-500 to-rose-600 text-white px-3 py-1.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Ver perfil
            </Link>
          </div>
        ) : (
          <Link
            to={`/atrizes/${actress.handle}`}
            className="block text-center text-xs bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-1.5 rounded-lg font-medium transition-colors border border-zinc-700"
          >
            Acessar →
          </Link>
        )}
      </div>
    </div>
  )
}
