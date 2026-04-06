import { useState } from 'react'
import { useApp } from '../../../context/AppContext'
import Modal from '../../../components/Modal'

export default function MinhasMidias() {
  const { myMedia, actresses } = useApp()
  const [filterActress, setFilterActress] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const [viewing, setViewing] = useState(null)

  const actressNames = [...new Set(myMedia.map((m) => m.actress))]

  const filtered = myMedia.filter((m) => {
    if (filterActress !== 'all' && m.actress !== filterActress) return false
    if (filterType !== 'all' && m.type !== filterType) return false
    return true
  })

  const typeIcon = { photo: '📸', video: '🎬', audio: '🎤' }
  const typeLabel = { photo: 'Foto', video: 'Vídeo', audio: 'Áudio' }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">Minhas Mídias</h1>
        <p className="text-zinc-400 text-sm">Seu conteúdo exclusivo gerado por IA</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={filterActress}
          onChange={(e) => setFilterActress(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-pink-500"
        >
          <option value="all">Todas as atrizes</option>
          {actressNames.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>

        <div className="flex gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
          {[
            { value: 'all', label: 'Todos' },
            { value: 'photo', label: '📸 Fotos' },
            { value: 'video', label: '🎬 Vídeos' },
            { value: 'audio', label: '🎤 Áudios' },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilterType(f.value)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterType === f.value
                  ? 'bg-pink-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-zinc-500 self-center ml-auto">{filtered.length} item{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-3 xl:grid-cols-4 gap-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setViewing(item)}
              className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden cursor-pointer hover:border-zinc-600 transition-colors group"
            >
              {item.type === 'audio' ? (
                <div className="aspect-square bg-zinc-800 flex flex-col items-center justify-center gap-2">
                  <span className="text-3xl">🎤</span>
                  <span className="text-xs text-zinc-400 text-center px-2 line-clamp-2">{item.name}</span>
                </div>
              ) : (
                <div className="relative aspect-square">
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">▶</div>
                    </div>
                  )}
                  {item.duration && (
                    <span className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
                      {item.duration}
                    </span>
                  )}
                </div>
              )}
              <div className="p-2">
                <p className="text-white text-xs font-medium truncate">{item.name}</p>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-zinc-500 text-xs">{item.actress}</span>
                  <span className="text-zinc-600 text-xs">{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-zinc-600">
          <p className="text-4xl mb-3">🗂️</p>
          <p className="text-sm">Nenhuma mídia encontrada.</p>
          <p className="text-xs mt-1">Solicite conteúdo de uma atriz para aparecer aqui.</p>
        </div>
      )}

      {/* Viewer modal */}
      {viewing && (
        <Modal title={viewing.name} onClose={() => setViewing(null)}>
          <div className="mb-3">
            {viewing.type === 'audio' ? (
              <div className="bg-zinc-800 rounded-xl p-6 text-center">
                <p className="text-4xl mb-3">🎤</p>
                <p className="text-white font-medium mb-1">{viewing.name}</p>
                <p className="text-zinc-400 text-sm mb-4">por {viewing.actress}</p>
                <div className="flex items-center gap-3 bg-zinc-700 rounded-full px-4 py-3">
                  <button className="w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-sm">▶</button>
                  <div className="flex-1 h-1 bg-zinc-600 rounded-full">
                    <div className="h-full bg-pink-500 rounded-full" style={{ width: '35%' }} />
                  </div>
                  <span className="text-xs text-zinc-400">0:12</span>
                </div>
              </div>
            ) : viewing.type === 'photo' ? (
              <img src={viewing.thumbnail} alt={viewing.name} className="w-full rounded-xl object-cover max-h-80" />
            ) : (
              <div className="relative">
                <img src={viewing.thumbnail} alt={viewing.name} className="w-full rounded-xl object-cover max-h-64" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl">▶</div>
                </div>
              </div>
            )}
          </div>
          <div className="flex justify-between text-xs text-zinc-500">
            <span>{typeIcon[viewing.type]} {typeLabel[viewing.type]}</span>
            <span>{viewing.actress}</span>
            <span>{viewing.date}</span>
          </div>
        </Modal>
      )}
    </div>
  )
}
