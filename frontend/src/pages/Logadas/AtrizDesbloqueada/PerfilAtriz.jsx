import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'
import Modal from '../../../components/Modal'
import {
  Ban, Link2, Flag, BadgeCheck,
  Lock, ChevronDown, ChevronUp, Play, Zap, Mic, Shirt,
} from 'lucide-react'

const MOCK_DURATIONS = ['0:32', '0:45', '1:12', '0:58', '2:04', '1:38', '0:27', '3:11']
const MOCK_OUTFITS = [
  { id: 1, name: 'Lingerie', photo: 0 },
  { id: 2, name: 'Biquíni', photo: 1 },
  { id: 3, name: 'Casual', photo: 2 },
  { id: 4, name: 'Esportivo', photo: 3 },
  { id: 5, name: 'Elegante', photo: 4 },
  { id: 6, name: 'Surpresa', photo: 5 },
]

function InstagramIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function TikTokIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.19 8.19 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15Z" />
    </svg>
  )
}

function XIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

/* ── Modal compartilhado de base ── */
function ModalBase({ onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />
      <div className="relative z-10 flex w-full max-w-3xl bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800/80" style={{ height: 'min(600px, 90vh)' }}>
        {children}
      </div>
    </div>
  )
}

/* ── Painel esquerdo (foto/vídeo) compartilhado ── */
function MediaPanel({ actress, activeItem, isAudio, onClose }) {
  const currentItem = isAudio
    ? actress.audioOptions?.find(a => a.id === activeItem)
    : actress.liveActions?.find(a => a.id === activeItem)

  return (
    <div className="relative w-[42%] shrink-0 bg-black">
      <img
        src={actress.photos?.[0] || actress.avatar}
        alt={actress.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
          <img src={actress.avatar} alt="" className="w-5 h-5 rounded-full object-cover border border-white/20" />
          <span className="text-white text-xs font-semibold">{actress.name}</span>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 transition-colors text-white text-sm"
        >
          ✕
        </button>
      </div>

      {activeItem && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-16 h-16 rounded-full bg-pink-500/25 animate-ping" />
            <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center">
              {isAudio
                ? <Mic size={22} className="text-white" />
                : <Play size={22} className="text-white fill-white ml-1" />
              }
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        {currentItem
          ? <p className="text-white text-sm font-semibold">{currentItem.name}</p>
          : <p className="text-zinc-500 text-xs">Selecione uma opção →</p>
        }
      </div>
    </div>
  )
}

/* ── Modal: Live Action ── */
function LiveActionModal({ actress, unlocked, onClose }) {
  const [activeAction, setActiveAction] = useState(null)

  const handlePlay = (id, cost) => {
    if (!unlocked && cost > 0) return
    setActiveAction(id === activeAction ? null : id)
  }

  return (
    <ModalBase onClose={onClose}>
      <MediaPanel actress={actress} activeItem={activeAction} isAudio={false} onClose={onClose} />

      <div className="flex-1 flex flex-col bg-zinc-950 min-w-0">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-800 shrink-0">
          <Zap size={18} className="text-white" />
          <span className="text-base font-bold text-white">Live Action</span>
          <span className="text-[10px] text-zinc-400 bg-zinc-800 border border-zinc-700 px-2 py-0.5 rounded-full font-medium">Beta</span>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/50">
          {actress.liveActions.map((action) => {
            const isFree = action.cost === 0
            const isLocked = !unlocked && !isFree
            const isPlaying = activeAction === action.id
            return (
              <button
                key={action.id}
                onClick={() => handlePlay(action.id, action.cost)}
                disabled={isLocked}
                className={`w-full flex items-center justify-between px-5 py-4 text-left transition-colors ${
                  isPlaying ? 'bg-pink-600/8' : isLocked ? 'cursor-default' : 'hover:bg-zinc-900/60'
                }`}
              >
                <span className={`text-sm font-medium ${
                  isLocked ? 'blur-[5px] select-none text-zinc-500' : isPlaying ? 'text-pink-400' : 'text-white'
                }`}>
                  {action.name}
                </span>
                <div className="shrink-0 ml-4">
                  {isLocked ? (
                    <div className="w-7 h-7 flex items-center justify-center rounded-full bg-pink-600/80">
                      <Lock size={12} className="text-white" />
                    </div>
                  ) : (
                    <div className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${isPlaying ? 'bg-pink-500' : 'bg-gradient-to-br from-pink-500 to-rose-600 hover:scale-105'}`}>
                      <Play size={13} className="text-white fill-white ml-0.5" />
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </ModalBase>
  )
}

/* ── Modal: Live Audio (Áudios + Outfits) ── */
function LiveAudioModal({ actress, unlocked, onClose }) {
  const [tab, setTab] = useState('audio')
  const [activeAudio, setActiveAudio] = useState(null)

  const handlePlay = (id, cost) => {
    if (!unlocked && cost > 0) return
    setActiveAudio(id === activeAudio ? null : id)
  }

  const TABS = [
    { id: 'audio', label: 'Áudios', icon: Mic },
    { id: 'outfits', label: 'Outfits', icon: Shirt },
  ]

  return (
    <ModalBase onClose={onClose}>
      <MediaPanel actress={actress} activeItem={tab === 'audio' ? activeAudio : null} isAudio={true} onClose={onClose} />

      <div className="flex-1 flex flex-col bg-zinc-950 min-w-0">
        {/* Tabs */}
        <div className="flex border-b border-zinc-800 shrink-0">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setActiveAudio(null) }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-4 text-sm font-semibold transition-colors relative ${
                tab === t.id ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <t.icon size={15} />
              {t.label}
              {tab === t.id && (
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-pink-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* ── Áudios ── */}
        {tab === 'audio' && (
          <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/50">
            <div className="flex items-center justify-between px-5 py-4">
              <span className="text-sm text-zinc-500">Escreva o seu próprio</span>
              <span className="text-xs text-zinc-600 bg-zinc-800 px-2 py-0.5 rounded-full">Em breve</span>
            </div>
            {actress.audioOptions?.map((audio, i) => {
              const isFree = audio.cost === 0
              const isLocked = !unlocked && !isFree
              const isPlaying = activeAudio === audio.id
              const duration = MOCK_DURATIONS[i % MOCK_DURATIONS.length]
              return (
                <button
                  key={audio.id}
                  onClick={() => handlePlay(audio.id, audio.cost)}
                  disabled={isLocked}
                  className={`w-full flex items-center justify-between px-5 py-4 text-left transition-colors ${
                    isPlaying ? 'bg-pink-600/8' : isLocked ? 'cursor-default' : 'hover:bg-zinc-900/60'
                  }`}
                >
                  <span className={`text-sm font-medium flex-1 min-w-0 truncate ${
                    isLocked ? 'blur-[5px] select-none text-zinc-500' : isPlaying ? 'text-pink-400' : 'text-white'
                  }`}>
                    {audio.name}
                  </span>
                  <div className="shrink-0 ml-4 flex items-center gap-2">
                    <span className={`text-xs tabular-nums ${isLocked ? 'text-zinc-600' : 'text-zinc-400'}`}>{duration}</span>
                    {isLocked ? (
                      <div className="w-7 h-7 flex items-center justify-center rounded-full bg-pink-600/80">
                        <Lock size={12} className="text-white" />
                      </div>
                    ) : (
                      <div className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${isPlaying ? 'bg-pink-500' : 'bg-gradient-to-br from-pink-500 to-rose-600 hover:scale-105'}`}>
                        <Play size={13} className="text-white fill-white ml-0.5" />
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        )}

        {/* ── Outfits ── */}
        {tab === 'outfits' && (
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-2 gap-3">
              {MOCK_OUTFITS.map((outfit, i) => {
                const isLocked = !unlocked && i > 1
                const photo = actress.photos?.[outfit.photo % (actress.photos?.length || 1)] || actress.avatar
                return (
                  <div
                    key={outfit.id}
                    className={`relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer group ${isLocked ? 'opacity-70' : ''}`}
                  >
                    <img
                      src={photo}
                      alt={outfit.name}
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${isLocked ? 'blur-sm' : ''}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    {isLocked && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-pink-600/80 flex items-center justify-center">
                          <Lock size={16} className="text-white" />
                        </div>
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 px-3 py-2.5">
                      <p className={`text-xs font-semibold ${isLocked ? 'blur-[3px]' : 'text-white'}`}>{outfit.name}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </ModalBase>
  )
}

function LiveActionButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 flex items-center justify-between bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl px-4 py-3.5 transition-colors group"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-pink-600/15 border border-pink-500/20">
          <Zap size={16} className="text-pink-400" />
        </div>
        <div className="text-left">
          <p className="text-sm font-semibold text-white">Live Action</p>
          <p className="text-[11px] text-zinc-500">Interaja em tempo real</p>
        </div>
      </div>
      <Play size={15} className="text-zinc-400 group-hover:text-pink-400 transition-colors shrink-0" />
    </button>
  )
}

function LiveAudioButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 flex items-center justify-between bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl px-4 py-3.5 transition-colors group"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-rose-600/15 border border-rose-500/20">
          <Mic size={16} className="text-rose-400" />
        </div>
        <div className="text-left">
          <p className="text-sm font-semibold text-white">Live Áudio</p>
          <p className="text-[11px] text-zinc-500">Ouça e veja outfits</p>
        </div>
      </div>
      <Play size={15} className="text-zinc-400 group-hover:text-rose-400 transition-colors shrink-0" />
    </button>
  )
}

function SocialIcons() {
  return (
    <div className="flex items-center gap-2 mt-3">
      <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-700 transition-colors">
        <InstagramIcon size={15} className="text-zinc-400" />
      </a>
      <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-700 transition-colors">
        <TikTokIcon size={14} className="text-zinc-400" />
      </a>
      <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-700 transition-colors">
        <XIcon size={14} className="text-zinc-400" />
      </a>
    </div>
  )
}

export default function PerfilAtriz() {
  const { handle } = useParams()
  const { actresses, user, unlockActress } = useApp()
  const actress = actresses.find((a) => a.handle === handle)

  const [showUnlockModal, setShowUnlockModal] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState(1)
  const [unlockError, setUnlockError] = useState('')
  const [unlockSuccess, setUnlockSuccess] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [showPlans, setShowPlans] = useState(false)
  const [bioExpanded, setBioExpanded] = useState(false)
  const [showLiveAction, setShowLiveAction] = useState(false)
  const [showLiveAudio, setShowLiveAudio] = useState(false)

  if (!actress) return (
    <div className="p-6 text-center text-zinc-400 pt-20">
      <p className="text-4xl mb-3">😕</p>
      <p>Atriz não encontrada.</p>
      <Link to="/catalogo" className="text-pink-400 text-sm mt-2 inline-block">← Voltar ao catálogo</Link>
    </div>
  )

  const cost = selectedPeriod === 1 ? actress.cost1Month : actress.cost3Months
  const hasEnough = user.credits >= cost
  const savings = Math.round((1 - actress.cost3Months / (actress.cost1Month * 3)) * 100)

  const handleUnlock = () => {
    setUnlockError('')
    if (!hasEnough) {
      setUnlockError('Saldo insuficiente.')
      return
    }
    const ok = unlockActress(handle, selectedPeriod)
    if (ok) {
      setUnlockSuccess(true)
      setTimeout(() => { setShowUnlockModal(false); setUnlockSuccess(false) }, 1500)
    }
  }

  const daysLeft = actress.expiresAt
    ? Math.ceil((new Date(actress.expiresAt) - new Date()) / (1000 * 60 * 60 * 24))
    : null

  const bioIsLong = actress.bio.length > 90

  if (!actress.isUnlocked) {
    return (
      <div className="min-h-screen py-6 px-4 flex justify-center">
        <div className="w-full max-w-2xl">

          {/* Banner */}
          <div className="relative w-full h-56 rounded-2xl overflow-hidden">
            <img src={actress.cover} alt="banner" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-zinc-950" />

            <div className="absolute top-3 right-3 z-20">
              <button
                onClick={() => setShowMenu((v) => !v)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              >
                <span className="flex gap-0.5">
                  <span className="w-1 h-1 rounded-full bg-white block" />
                  <span className="w-1 h-1 rounded-full bg-white block" />
                  <span className="w-1 h-1 rounded-full bg-white block" />
                </span>
              </button>

              {showMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                  <div className="absolute right-0 top-10 z-20 bg-zinc-800 border border-zinc-700 rounded-xl shadow-xl overflow-hidden min-w-52">
                    <button
                      onClick={() => setShowMenu(false)}
                      className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3"
                    >
                      <Ban size={15} className="text-zinc-400" /> Bloquear
                    </button>
                    <button
                      onClick={() => { navigator.clipboard.writeText(window.location.href); setShowMenu(false) }}
                      className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3 border-t border-zinc-700"
                    >
                      <Link2 size={15} className="text-zinc-400" /> Copiar link do perfil
                    </button>
                    <button
                      onClick={() => setShowMenu(false)}
                      className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3 border-t border-zinc-700"
                    >
                      <Flag size={15} className="text-zinc-400" /> Denunciar
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Profile card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 pt-5 pb-4 -mt-6 relative z-10">
            <div className="flex flex-col items-start gap-1">
              <div className="-mt-16">
                <img
                  src={actress.avatar}
                  alt={actress.name}
                  className="w-24 h-24 rounded-full border-4 border-zinc-900 object-cover shadow-lg"
                />
              </div>
              <div className="mt-1.5">
                <div className="flex items-center gap-1.5">
                  <h1 className="text-lg font-bold text-white">{actress.name}</h1>
                  <BadgeCheck size={17} className="text-pink-500" />
                </div>
                <p className="text-zinc-500 text-sm">@{actress.handle}</p>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-3">
              <p className={`text-zinc-300 text-sm leading-relaxed ${!bioExpanded && bioIsLong ? 'line-clamp-2' : ''}`}>
                {actress.bio}
              </p>
              {bioIsLong && (
                <button
                  onClick={() => setBioExpanded((v) => !v)}
                  className="text-pink-400 text-xs font-medium mt-1 hover:text-pink-300 transition-colors"
                >
                  {bioExpanded ? 'Ler menos' : 'Ler mais'}
                </button>
              )}
            </div>

            <SocialIcons />
          </div>

          {/* Subscription section */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl mt-3 overflow-hidden">
            {/* Main plan CTA */}
            <div className="p-4">
              <p className="text-xs text-zinc-400 font-semibold uppercase tracking-wider mb-3">Assinatura</p>

              <button
                onClick={() => { setSelectedPeriod(1); setShowUnlockModal(true) }}
                className="w-full flex items-center justify-between bg-gradient-to-r from-pink-500 to-rose-600 text-white px-4 py-3.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <span>1 MÊS</span>
                <span>{actress.cost1Month.toLocaleString('pt-BR')} créditos</span>
              </button>

              {user.credits < actress.cost1Month && (
                <p className="text-xs text-red-400 mt-2 text-center">
                  Saldo: {user.credits.toLocaleString('pt-BR')} cr —{' '}
                  <Link to="/creditos/comprar" className="underline text-pink-400">Comprar créditos</Link>
                </p>
              )}
            </div>

            {/* Expandable plans */}
            <div className="border-t border-zinc-800">
              <button
                onClick={() => setShowPlans((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-3 text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                <span className="text-xs font-semibold uppercase tracking-wider">Pacote de assinatura</span>
                {showPlans ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {showPlans && (
                <div className="px-4 pb-4 space-y-2">
                  <button
                    onClick={() => { setSelectedPeriod(3); setShowUnlockModal(true) }}
                    className="w-full flex items-center justify-between bg-zinc-800 border border-zinc-700 hover:border-zinc-600 text-white px-4 py-3.5 rounded-xl text-sm transition-colors"
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      3 MESES
                      {savings > 0 && (
                        <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                          {savings}% OFF
                        </span>
                      )}
                    </span>
                    <span className="font-semibold text-pink-400">{actress.cost3Months.toLocaleString('pt-BR')} cr</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-3">
            <LiveActionButton onClick={() => setShowLiveAction(true)} />
            <LiveAudioButton onClick={() => setShowLiveAudio(true)} />
          </div>

        </div>

        {showLiveAction && (
          <LiveActionModal actress={actress} unlocked={false} onClose={() => setShowLiveAction(false)} />
        )}
        {showLiveAudio && (
          <LiveAudioModal actress={actress} unlocked={false} onClose={() => setShowLiveAudio(false)} />
        )}

        {/* Unlock confirmation modal */}
        {showUnlockModal && (
          <Modal title="Confirmar desbloqueio" onClose={() => { setShowUnlockModal(false); setUnlockError('') }}>
            {!unlockSuccess ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <img src={actress.avatar} alt={actress.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-semibold text-white">{actress.name}</p>
                    <p className="text-sm text-zinc-400">
                      {selectedPeriod === 1 ? '1 mês de acesso' : '3 meses de acesso'}
                    </p>
                  </div>
                </div>
                <div className="bg-zinc-800 rounded-lg p-3 mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-zinc-400">Custo</span>
                    <span className="text-pink-400 font-bold">{cost.toLocaleString('pt-BR')} créditos</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Saldo após</span>
                    <span className={`font-medium ${hasEnough ? 'text-white' : 'text-red-400'}`}>
                      {(user.credits - cost).toLocaleString('pt-BR')} créditos
                    </span>
                  </div>
                </div>
                {unlockError && <p className="text-red-400 text-xs mb-3">{unlockError}</p>}
                {!hasEnough ? (
                  <Link
                    to="/creditos/comprar"
                    className="block w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm text-center hover:opacity-90"
                  >
                    Comprar créditos →
                  </Link>
                ) : (
                  <button
                    onClick={handleUnlock}
                    className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm hover:opacity-90"
                  >
                    Confirmar desbloqueio
                  </button>
                )}
              </>
            ) : (
              <div className="text-center py-4">
                <p className="text-4xl mb-2">🎉</p>
                <p className="text-white font-semibold">Acesso liberado!</p>
                <p className="text-zinc-400 text-sm">Aproveite o conteúdo de {actress.name}!</p>
              </div>
            )}
          </Modal>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen py-6 px-4 flex justify-center">
      <div className="w-full max-w-2xl">

        {/* Banner */}
        <div className="relative w-full h-56 rounded-2xl overflow-hidden">
          <img src={actress.cover} alt="banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-zinc-950" />

          <div className="absolute top-3 right-3 z-20">
            <button
              onClick={() => setShowMenu((v) => !v)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors"
            >
              <span className="flex gap-0.5">
                <span className="w-1 h-1 rounded-full bg-white block" />
                <span className="w-1 h-1 rounded-full bg-white block" />
                <span className="w-1 h-1 rounded-full bg-white block" />
              </span>
            </button>

            {showMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                <div className="absolute right-0 top-10 z-20 bg-zinc-800 border border-zinc-700 rounded-xl shadow-xl overflow-hidden min-w-52">
                  <button
                    onClick={() => setShowMenu(false)}
                    className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3"
                  >
                    <Ban size={15} className="text-zinc-400" /> Bloquear
                  </button>
                  <button
                    onClick={() => { navigator.clipboard.writeText(window.location.href); setShowMenu(false) }}
                    className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3 border-t border-zinc-700"
                  >
                    <Link2 size={15} className="text-zinc-400" /> Copiar link do perfil
                  </button>
                  <button
                    onClick={() => setShowMenu(false)}
                    className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3 border-t border-zinc-700"
                  >
                    <Flag size={15} className="text-zinc-400" /> Denunciar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Profile card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 pt-5 pb-4 -mt-6 relative z-10">
          <div className="flex flex-col items-start gap-1">
            <div className="-mt-16">
              <img
                src={actress.avatar}
                alt={actress.name}
                className="w-24 h-24 rounded-full border-4 border-zinc-900 object-cover shadow-lg"
              />
            </div>
            <div className="mt-1.5">
              <div className="flex items-center gap-1.5">
                <h1 className="text-lg font-bold text-white">{actress.name}</h1>
                <BadgeCheck size={17} className="text-pink-500" />
              </div>
              <p className="text-zinc-500 text-sm">@{actress.handle}</p>
            </div>
          </div>

          <div className="mt-3">
            <p className={`text-zinc-300 text-sm leading-relaxed ${!bioExpanded && bioIsLong ? 'line-clamp-2' : ''}`}>
              {actress.bio}
            </p>
            {bioIsLong && (
              <button
                onClick={() => setBioExpanded((v) => !v)}
                className="text-pink-400 text-xs font-medium mt-1 hover:text-pink-300 transition-colors"
              >
                {bioExpanded ? 'Ler menos' : 'Ler mais'}
              </button>
            )}
          </div>

          <SocialIcons />

          {/* Subscription status */}
          <div className="mt-4 pt-4 border-t border-zinc-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-green-400 font-medium">Assinatura ativa</span>
              </div>
              {daysLeft !== null && (
                <span className="text-xs text-zinc-500">até {actress.expiresAt}</span>
              )}
            </div>

            {daysLeft !== null && daysLeft <= 7 && (
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-3 mt-3 flex items-center justify-between">
                <p className="text-orange-400 text-sm">Expira em {daysLeft} dia{daysLeft !== 1 ? 's' : ''}!</p>
                <button
                  onClick={() => setShowUnlockModal(true)}
                  className="text-xs bg-orange-500 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-orange-600 transition-colors"
                >
                  Renovar
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3 mt-3">
          <LiveActionButton onClick={() => setShowLiveAction(true)} />
          <LiveAudioButton onClick={() => setShowLiveAudio(true)} />
        </div>

      </div>

      {showLiveAction && (
        <LiveActionModal actress={actress} unlocked={true} onClose={() => setShowLiveAction(false)} />
      )}
      {showLiveAudio && (
        <LiveAudioModal actress={actress} unlocked={true} onClose={() => setShowLiveAudio(false)} />
      )}

      {/* Renewal modal */}
      {showUnlockModal && (
        <Modal title="Renovar acesso" onClose={() => { setShowUnlockModal(false); setUnlockError('') }}>
          {!unlockSuccess ? (
            <>
              <div className="flex items-center gap-3 mb-4">
                <img src={actress.avatar} alt={actress.name} className="w-12 h-12 rounded-full" />
                <div>
                  <p className="font-semibold text-white">{actress.name}</p>
                  <p className="text-sm text-zinc-400">Renovação de assinatura</p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <button
                  onClick={() => setSelectedPeriod(1)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium border transition-colors ${
                    selectedPeriod === 1
                      ? 'bg-pink-600/15 border-pink-500 text-pink-400'
                      : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
                  }`}
                >
                  <span>1 MÊS</span>
                  <span className="font-bold">{actress.cost1Month.toLocaleString('pt-BR')} cr</span>
                </button>
                <button
                  onClick={() => setSelectedPeriod(3)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium border transition-colors ${
                    selectedPeriod === 3
                      ? 'bg-pink-600/15 border-pink-500 text-pink-400'
                      : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    3 MESES
                    {savings > 0 && (
                      <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                        {savings}% OFF
                      </span>
                    )}
                  </span>
                  <span className="font-bold">{actress.cost3Months.toLocaleString('pt-BR')} cr</span>
                </button>
              </div>

              <div className="bg-zinc-800 rounded-lg p-3 mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-zinc-400">Custo</span>
                  <span className="text-pink-400 font-bold">{cost.toLocaleString('pt-BR')} créditos</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Saldo após</span>
                  <span className={`font-medium ${hasEnough ? 'text-white' : 'text-red-400'}`}>
                    {(user.credits - cost).toLocaleString('pt-BR')} créditos
                  </span>
                </div>
              </div>

              {unlockError && <p className="text-red-400 text-xs mb-3">{unlockError}</p>}
              {!hasEnough ? (
                <Link
                  to="/creditos/comprar"
                  className="block w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm text-center hover:opacity-90"
                >
                  Comprar créditos →
                </Link>
              ) : (
                <button
                  onClick={handleUnlock}
                  className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm hover:opacity-90"
                >
                  Confirmar renovação
                </button>
              )}
            </>
          ) : (
            <div className="text-center py-4">
              <p className="text-4xl mb-2">🎉</p>
              <p className="text-white font-semibold">Acesso renovado!</p>
              <p className="text-zinc-400 text-sm">Aproveite o conteúdo de {actress.name}!</p>
            </div>
          )}
        </Modal>
      )}
    </div>
  )
}
