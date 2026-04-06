import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'
import Modal from '../../../components/Modal'

export default function SolicitarConteudo() {
  const { handle } = useParams()
  const { actresses, user, addCreditTransaction, addToMyMedia } = useApp()
  const actress = actresses.find((a) => a.handle === handle)

  const [type, setType] = useState('audio') // audio | photo | video
  const [selectedOption, setSelectedOption] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const [status, setStatus] = useState(null) // null | processing | done

  if (!actress) return <Navigate to="/catalogo" />
  if (!actress.isUnlocked) return (
    <div className="p-6 text-center pt-20">
      <p className="text-4xl mb-3">🔒</p>
      <p className="text-zinc-400 mb-4">Desbloqueie {actress.name} para solicitar conteúdo.</p>
      <Link to={`/atrizes/${handle}`} className="text-pink-400 hover:text-pink-300">Ver perfil →</Link>
    </div>
  )

  const optionsMap = {
    audio: actress.audioOptions,
    photo: actress.photoOptions,
    video: actress.videoOptions,
  }

  const typeLabels = {
    audio: { icon: '🎤', label: 'Áudio', mediaType: 'audio' },
    photo: { icon: '📸', label: 'Foto', mediaType: 'photo' },
    video: { icon: '🎬', label: 'Vídeo', mediaType: 'video' },
  }

  const currentOptions = optionsMap[type] || []

  const confirm = () => {
    if (!selectedOption || user.credits < selectedOption.cost) return
    const label = typeLabels[type].label
    addCreditTransaction(label, actress.name, selectedOption.cost)
    setShowConfirm(false)
    setStatus('processing')

    setTimeout(() => {
      addToMyMedia({
        type: typeLabels[type].mediaType,
        actress: actress.name,
        handle: actress.handle,
        name: selectedOption.name,
        thumbnail: type !== 'audio' ? actress.photos[0] : null,
        date: new Date().toLocaleDateString('pt-BR'),
        ...(type === 'video' ? { duration: '0:45' } : {}),
      })
      setStatus('done')
    }, 2500)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to={`/atrizes/${handle}`} className="text-zinc-400 hover:text-white">←</Link>
        <img src={actress.avatar} alt={actress.name} className="w-9 h-9 rounded-full" />
        <div>
          <h1 className="text-lg font-bold text-white">Solicitar Conteúdo</h1>
          <p className="text-xs text-zinc-400">{actress.name}</p>
        </div>
        <div className="ml-auto text-xs text-zinc-400">
          <span className="text-pink-400 font-medium">{user.credits.toLocaleString('pt-BR')}</span> cr
        </div>
      </div>

      {/* Status done */}
      {status === 'done' && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5 text-center mb-6">
          <p className="text-4xl mb-2">✅</p>
          <p className="text-white font-semibold">Conteúdo pronto!</p>
          <p className="text-zinc-400 text-sm mt-1">Disponível em{' '}
            <Link to="/minhas-midias" className="text-pink-400 underline">Minhas Mídias</Link>
          </p>
          <button onClick={() => { setStatus(null); setSelectedOption(null) }} className="mt-4 text-xs text-zinc-400 hover:text-white">
            Solicitar outro →
          </button>
        </div>
      )}

      {status === 'processing' && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 text-center mb-6">
          <p className="text-4xl mb-2 animate-pulse">⏳</p>
          <p className="text-white font-semibold">Gerando conteúdo...</p>
          <p className="text-zinc-400 text-sm mt-1">A IA está criando seu {typeLabels[type].label.toLowerCase()} exclusivo</p>
          <div className="w-full bg-zinc-800 rounded-full h-1.5 mt-4">
            <div className="h-full bg-gradient-to-r from-pink-500 to-rose-600 rounded-full animate-pulse" style={{ width: '60%' }} />
          </div>
        </div>
      )}

      {!status && (
        <>
          {/* Type selector */}
          <div className="flex gap-2 mb-6 bg-zinc-900 border border-zinc-800 rounded-xl p-1">
            {Object.entries(typeLabels).map(([key, val]) => (
              <button
                key={key}
                onClick={() => { setType(key); setSelectedOption(null) }}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  type === key
                    ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>{val.icon}</span>
                <span>{val.label}</span>
              </button>
            ))}
          </div>

          {/* Options */}
          <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
            Escolha uma opção
          </h2>

          {currentOptions.length > 0 ? (
            <div className="space-y-2 mb-6">
              {currentOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedOption(opt)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-sm transition-colors ${
                    selectedOption?.id === opt.id
                      ? 'bg-pink-600/20 border-pink-500 text-pink-300'
                      : 'bg-zinc-900 border-zinc-800 text-white hover:border-zinc-600'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{typeLabels[type].icon}</span>
                    <span>{opt.name}</span>
                  </span>
                  <span className={`text-xs font-bold ${selectedOption?.id === opt.id ? 'text-pink-400' : 'text-zinc-400'}`}>
                    {opt.cost.toLocaleString('pt-BR')} cr
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center mb-6">
              <p className="text-zinc-500 text-sm">Nenhuma opção disponível para este tipo no momento.</p>
            </div>
          )}

          {/* CTA */}
          {selectedOption && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <div className="flex justify-between text-sm mb-3">
                <span className="text-zinc-400">Selecionado</span>
                <span className="text-white">{selectedOption.name}</span>
              </div>
              <div className="flex justify-between text-sm mb-4">
                <span className="text-zinc-400">Custo</span>
                <span className="text-pink-400 font-bold">{selectedOption.cost.toLocaleString('pt-BR')} cr</span>
              </div>
              {user.credits < selectedOption.cost ? (
                <Link
                  to="/creditos/comprar"
                  className="block w-full py-3 text-center bg-zinc-800 border border-zinc-700 text-white rounded-lg text-sm font-semibold"
                >
                  Saldo insuficiente — Comprar créditos →
                </Link>
              ) : (
                <button
                  onClick={() => setShowConfirm(true)}
                  className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold hover:opacity-90"
                >
                  Solicitar {typeLabels[type].label.toLowerCase()} →
                </button>
              )}
            </div>
          )}
        </>
      )}

      {/* Confirm modal */}
      {showConfirm && selectedOption && (
        <Modal title="Confirmar solicitação" onClose={() => setShowConfirm(false)}>
          <div className="flex items-center gap-3 mb-4">
            <img src={actress.avatar} alt={actress.name} className="w-10 h-10 rounded-full" />
            <div>
              <p className="text-white font-medium">{actress.name}</p>
              <p className="text-xs text-zinc-400">{typeLabels[type].icon} {selectedOption.name}</p>
            </div>
          </div>
          <div className="bg-zinc-800 rounded-lg p-3 mb-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Tipo</span>
              <span className="text-white">{typeLabels[type].label}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Opção</span>
              <span className="text-white">{selectedOption.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Custo</span>
              <span className="text-pink-400 font-bold">{selectedOption.cost.toLocaleString('pt-BR')} cr</span>
            </div>
            <div className="flex justify-between text-sm pt-1 border-t border-zinc-700">
              <span className="text-zinc-400">Saldo restante</span>
              <span className="text-white font-medium">{(user.credits - selectedOption.cost).toLocaleString('pt-BR')} cr</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowConfirm(false)} className="flex-1 py-2.5 bg-zinc-800 text-zinc-300 rounded-lg text-sm">
              Cancelar
            </button>
            <button
              onClick={confirm}
              className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold"
            >
              Confirmar
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
