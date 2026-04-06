import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'
import Modal from '../../../components/Modal'

export default function LiveAction() {
  const { handle } = useParams()
  const { actresses, user, addCreditTransaction, addToMyMedia } = useApp()
  const actress = actresses.find((a) => a.handle === handle)

  const [selectedAction, setSelectedAction] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const [playing, setPlaying] = useState(null)
  const [playProgress, setPlayProgress] = useState(0)
  const [showExpand, setShowExpand] = useState(false)
  const [expandConfirm, setExpandConfirm] = useState(false)
  const [expandDone, setExpandDone] = useState(false)

  if (!actress) return <Navigate to="/catalogo" />
  if (!actress.isUnlocked) return (
    <div className="p-6 text-center pt-20">
      <p className="text-4xl mb-3">🔒</p>
      <p className="text-zinc-400 mb-4">Desbloqueie o acesso a {actress.name} para usar o Live Action.</p>
      <Link to={`/atrizes/${handle}`} className="text-pink-400 hover:text-pink-300">Ver perfil →</Link>
    </div>
  )

  const handleActionClick = (action) => {
    setSelectedAction(action)
    if (action.cost > 0) {
      setShowConfirm(true)
    } else {
      playAction(action)
    }
  }

  const playAction = (action) => {
    setShowConfirm(false)
    setPlaying(action)
    setPlayProgress(0)
    setShowExpand(false)
    setExpandDone(false)

    const interval = setInterval(() => {
      setPlayProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setShowExpand(true)
          return 100
        }
        return p + 4
      })
    }, 120)
  }

  const confirmAction = () => {
    if (user.credits < selectedAction.cost) return
    addCreditTransaction('Live Action', actress.name, selectedAction.cost)
    playAction(selectedAction)
  }

  const expandVideo = () => {
    const expandCost = Math.floor(playing.cost * 0.5) + 100
    if (user.credits < expandCost) return
    addCreditTransaction('Expansão de vídeo', actress.name, expandCost)
    addToMyMedia({
      type: 'video',
      actress: actress.name,
      handle: actress.handle,
      thumbnail: actress.photos[0],
      name: playing.name + ' (expandido)',
      duration: '1:45',
      date: new Date().toLocaleDateString('pt-BR'),
    })
    setExpandConfirm(false)
    setExpandDone(true)
  }

  const expandCost = playing ? Math.floor(playing.cost * 0.5) + 100 : 0

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to={`/atrizes/${handle}`} className="text-zinc-400 hover:text-white">←</Link>
        <img src={actress.avatar} alt={actress.name} className="w-9 h-9 rounded-full" />
        <div>
          <h1 className="text-lg font-bold text-white">Live Action</h1>
          <p className="text-xs text-zinc-400">{actress.name}</p>
        </div>
        <div className="ml-auto text-xs text-zinc-400">
          <span className="text-pink-400 font-medium">{user.credits.toLocaleString('pt-BR')}</span> cr
        </div>
      </div>

      {/* Video player area */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden mb-6">
        {playing ? (
          <div className="relative">
            <img
              src={actress.photos[Math.floor(Math.random() * actress.photos.length)] || actress.avatar}
              alt="video"
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
              {playProgress < 100 ? (
                <>
                  <div className="text-4xl mb-2 animate-pulse">▶️</div>
                  <p className="text-white font-medium text-sm">{playing.name}</p>
                  <p className="text-zinc-300 text-xs mt-1">Reproduzindo...</p>
                </>
              ) : (
                <>
                  <div className="text-4xl mb-2">⏹</div>
                  <p className="text-white font-medium text-sm">{playing.name}</p>
                  <p className="text-green-400 text-xs mt-1">Reprodução concluída</p>
                </>
              )}
            </div>
            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-3">
              <div className="w-full bg-zinc-700 rounded-full h-1.5 mb-1">
                <div
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-600 rounded-full transition-all"
                  style={{ width: `${playProgress}%` }}
                />
              </div>
              <p className="text-xs text-zinc-400">{playing.name}</p>
            </div>
          </div>
        ) : (
          <div className="h-48 flex items-center justify-center">
            <div className="text-center text-zinc-600">
              <p className="text-4xl mb-2">🎬</p>
              <p className="text-sm">Escolha uma ação abaixo para reproduzir</p>
            </div>
          </div>
        )}
      </div>

      {/* Expand option */}
      {showExpand && !expandDone && (
        <div className="bg-zinc-900 border border-pink-500/30 rounded-xl p-4 mb-4 flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">Expandir vídeo</p>
            <p className="text-zinc-400 text-xs">Continue a cena por mais tempo</p>
          </div>
          <button
            onClick={() => setExpandConfirm(true)}
            className="text-xs bg-gradient-to-r from-pink-500 to-rose-600 text-white px-3 py-2 rounded-lg font-medium"
          >
            +{expandCost.toLocaleString('pt-BR')} cr →
          </button>
        </div>
      )}

      {expandDone && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
          <p className="text-green-400 text-sm">✓ Vídeo expandido salvo em Minhas Mídias!</p>
        </div>
      )}

      {/* Actions grid */}
      <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Escolher ação</h2>
      <div className="grid grid-cols-2 gap-3">
        {actress.liveActions.map((action) => (
          <button
            key={action.id}
            onClick={() => handleActionClick(action)}
            className={`p-4 rounded-xl border text-left transition-colors ${
              playing?.id === action.id && playProgress < 100
                ? 'bg-pink-600/20 border-pink-500'
                : 'bg-zinc-900 border-zinc-800 hover:border-zinc-600'
            }`}
          >
            <p className="text-white text-sm font-medium mb-1">{action.name}</p>
            {action.cost === 0 ? (
              <span className="text-xs text-green-400 font-medium">Gratuito</span>
            ) : (
              <span className="text-xs text-pink-400 font-bold">{action.cost.toLocaleString('pt-BR')} cr</span>
            )}
          </button>
        ))}
      </div>

      {/* Confirm action modal */}
      {showConfirm && selectedAction && (
        <Modal title="Confirmar ação" onClose={() => setShowConfirm(false)}>
          <div className="bg-zinc-800 rounded-lg p-3 mb-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Ação</span>
              <span className="text-white">{selectedAction.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Custo</span>
              <span className="text-pink-400 font-bold">{selectedAction.cost.toLocaleString('pt-BR')} cr</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Saldo atual</span>
              <span className="text-white">{user.credits.toLocaleString('pt-BR')} cr</span>
            </div>
          </div>
          {user.credits < selectedAction.cost && (
            <p className="text-red-400 text-xs mb-3">Saldo insuficiente!</p>
          )}
          <div className="flex gap-2">
            <button onClick={() => setShowConfirm(false)} className="flex-1 py-2.5 bg-zinc-800 text-zinc-300 rounded-lg text-sm">
              Cancelar
            </button>
            <button
              onClick={confirmAction}
              disabled={user.credits < selectedAction.cost}
              className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold disabled:opacity-40"
            >
              Confirmar
            </button>
          </div>
        </Modal>
      )}

      {/* Expand confirm modal */}
      {expandConfirm && (
        <Modal title="Expandir vídeo" onClose={() => setExpandConfirm(false)}>
          <div className="bg-zinc-800 rounded-lg p-3 mb-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Custo adicional</span>
              <span className="text-pink-400 font-bold">{expandCost.toLocaleString('pt-BR')} cr</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Saldo após</span>
              <span className={user.credits >= expandCost ? 'text-white' : 'text-red-400'}>
                {(user.credits - expandCost).toLocaleString('pt-BR')} cr
              </span>
            </div>
          </div>
          <p className="text-zinc-400 text-xs mb-4">O vídeo expandido será salvo em Minhas Mídias.</p>
          <div className="flex gap-2">
            <button onClick={() => setExpandConfirm(false)} className="flex-1 py-2.5 bg-zinc-800 text-zinc-300 rounded-lg text-sm">
              Cancelar
            </button>
            <button
              onClick={expandVideo}
              disabled={user.credits < expandCost}
              className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold disabled:opacity-40"
            >
              Expandir
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
