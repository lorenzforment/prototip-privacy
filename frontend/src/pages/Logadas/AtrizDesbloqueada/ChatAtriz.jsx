import { useState, useRef, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'
import { Volume2, Send, Mic, Play, Pause, X } from 'lucide-react'
import Modal from '../../../components/Modal'

function RecordedAudioPlayer({ isUser }) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const toggle = () => {
    setPlaying((p) => !p)
    if (!playing) {
      let p = 0
      const interval = setInterval(() => {
        p += 0.02; setProgress(p)
        if (p >= 1) { clearInterval(interval); setPlaying(false); setProgress(0) }
      }, 60)
    }
  }
  return (
    <div className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2xl min-w-[180px] ${isUser ? 'bg-gradient-to-r from-pink-500 to-rose-600 rounded-br-sm' : 'bg-zinc-800 rounded-bl-sm'}`}>
      <button onClick={toggle} className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center shrink-0 transition-colors">
        {playing ? <Pause size={13} className="text-white" /> : <Play size={13} className="text-white fill-white" />}
      </button>
      <div className="flex items-center gap-[2px] flex-1">
        {[3,5,8,5,10,7,12,8,6,10,9,6,11,7,9,5,8,6,4,3].map((h, i) => (
          <div key={i} style={{ height: `${h}px` }} className={`w-[2px] rounded-full transition-colors ${i / 20 < progress ? 'bg-white' : 'bg-white/40'}`} />
        ))}
      </div>
      <span className="text-white/70 text-xs shrink-0">0:03</span>
    </div>
  )
}

export default function ChatAtriz() {
  const { handle } = useParams()
  const { actresses, user, addChatMessage, addCreditTransaction, addToMyMedia } = useApp()
  const actress = actresses.find((a) => a.handle === handle)
  const messagesEndRef = useRef(null)

  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showAudioModal, setShowAudioModal] = useState(false)
  const [selectedAudio, setSelectedAudio] = useState(null)
  const [audioConfirmStep, setAudioConfirmStep] = useState('select')
  const [playingMsgId, setPlayingMsgId] = useState(null)
  const [isRecording, setIsRecording] = useState(false)
  const [recordSecs, setRecordSecs] = useState(0)
  const recordTimerRef = useRef(null)
  const synthRef = useRef(window.speechSynthesis)

  useEffect(() => {
    if (isRecording) {
      recordTimerRef.current = setInterval(() => setRecordSecs((s) => s + 1), 1000)
    } else {
      clearInterval(recordTimerRef.current)
      setRecordSecs(0)
    }
    return () => clearInterval(recordTimerRef.current)
  }, [isRecording])

  const fmtSecs = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [actress?.chatHistory, isTyping])

  if (!actress) return <Navigate to="/catalogo" />
  if (!actress.isUnlocked) return (
    <div className="p-6 text-center pt-20">
      <p className="text-4xl mb-3">🔒</p>
      <p className="text-zinc-400 mb-4">Você precisa desbloquear o acesso a {actress.name} primeiro.</p>
      <Link to={`/atrizes/${handle}`} className="text-pink-400 hover:text-pink-300">
        Ver perfil de {actress.name} →
      </Link>
    </div>
  )

  const sendMessage = () => {
    if (!input.trim()) return
    const userMsg = { id: Date.now(), from: 'user', text: input.trim(), time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) }
    addChatMessage(handle, userMsg)
    setInput('')
    setIsTyping(true)

    const delay = 1000 + Math.random() * 1500
    setTimeout(() => {
      setIsTyping(false)
      const responses = actress.aiResponses?.length > 0 ? actress.aiResponses : [
        'Que coisa interessante! Me conta mais 😊',
        'Adorei isso! Você é incrível 💕',
        'Humm, você sempre sabe o que dizer...',
        'Que fofo! Fiquei com o coração aquecido ❤️',
      ]
      const response = responses[Math.floor(Math.random() * responses.length)]
      const aiMsg = { id: Date.now(), from: 'ai', text: response, time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) }
      addChatMessage(handle, aiMsg)
    }, delay)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const sendVoiceMessage = () => {
    const msg = {
      id: Date.now(), from: 'user', text: null, isRecordedAudio: true,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }
    addChatMessage(handle, msg)
    setIsRecording(false)
  }

  const playMessage = (msg) => {
    const synth = synthRef.current
    if (playingMsgId === msg.id) {
      synth.cancel()
      setPlayingMsgId(null)
      return
    }
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(msg.audio || msg.text)
    utterance.lang = 'pt-BR'
    utterance.rate = 0.95
    utterance.onend = () => setPlayingMsgId(null)
    utterance.onerror = () => setPlayingMsgId(null)
    setPlayingMsgId(msg.id)
    synth.speak(utterance)
  }

  const confirmAudio = () => {
    if (!selectedAudio) return
    if (user.credits < selectedAudio.cost) return
    addCreditTransaction('Áudio', actress.name, selectedAudio.cost)
    addToMyMedia({ type: 'audio', actress: actress.name, handle: actress.handle, name: selectedAudio.name, date: new Date().toLocaleDateString('pt-BR') })

    const audioMsg = {
      id: Date.now(),
      from: 'ai',
      text: null,
      audio: selectedAudio.name,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }
    addChatMessage(handle, audioMsg)
    setAudioConfirmStep('done')
    setTimeout(() => { setShowAudioModal(false); setAudioConfirmStep('select'); setSelectedAudio(null) }, 1500)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-zinc-950 border-b border-zinc-800 shrink-0">
        <Link to={`/atrizes/${handle}`} className="text-zinc-400 hover:text-white mr-1">←</Link>
        <img src={actress.avatar} alt={actress.name} className="w-9 h-9 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-white text-sm">{actress.name}</p>
          <p className="text-xs text-green-400">● Online</p>
        </div>
        <div className="ml-auto text-xs text-zinc-400">
          <span className="text-pink-400 font-medium">{user.credits.toLocaleString('pt-BR')}</span> cr
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {actress.chatHistory.length === 0 && (
          <div className="text-center py-8">
            <img src={actress.avatar} alt={actress.name} className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-pink-500/30" />
            <p className="text-white font-medium">{actress.name}</p>
            <p className="text-zinc-400 text-sm mt-1">Diga olá para começar a conversa!</p>
          </div>
        )}

        {actress.chatHistory.map((msg) => (
          <div key={msg.id} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.from === 'ai' && (
              <img src={actress.avatar} alt={actress.name} className="w-7 h-7 rounded-full mr-2 self-end mb-1 shrink-0" />
            )}
            <div className={`max-w-xs ${msg.from === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
              {msg.isRecordedAudio ? (
                <RecordedAudioPlayer isUser={msg.from === 'user'} />
              ) : msg.audio ? (
                <div className={`px-4 py-3 rounded-2xl ${msg.from === 'ai' ? 'rounded-bl-sm bg-zinc-800' : 'rounded-br-sm bg-gradient-to-r from-pink-500 to-rose-600'}`}>
                  <div className="flex items-center gap-2">
                    <button onClick={() => playMessage(msg)} className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${playingMsgId === msg.id ? 'bg-violet-500/30' : 'bg-white/20'}`}>
                      <Volume2 size={14} className={playingMsgId === msg.id ? 'text-violet-400' : 'text-white'} />
                    </button>
                    <div>
                      <p className="text-white text-xs font-medium">Áudio</p>
                      <p className="text-white/70 text-xs">{msg.audio}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`px-4 py-2.5 rounded-2xl text-sm ${msg.from === 'user' ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-br-sm' : 'bg-zinc-800 text-white rounded-bl-sm'}`}>
                  {msg.text}
                </div>
              )}
              {msg.from === 'ai' && !msg.isRecordedAudio ? (
                <div className="flex items-center gap-1.5 mt-1 px-1">
                  <button onClick={() => playMessage(msg)} className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${playingMsgId === msg.id ? 'bg-violet-500/20' : 'bg-zinc-800'}`} title="Ouvir mensagem">
                    <Volume2 size={11} className={playingMsgId === msg.id ? 'text-violet-400 animate-pulse' : 'text-violet-400'} />
                  </button>
                  <span className={`text-xs ${playingMsgId === msg.id ? 'text-violet-400' : 'text-zinc-500'}`}>{msg.time}</span>
                </div>
              ) : (
                <span className="text-xs text-zinc-500 mt-1 px-1">{msg.time}</span>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2">
            <img src={actress.avatar} alt={actress.name} className="w-7 h-7 rounded-full" />
            <div className="bg-zinc-800 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input toolbar */}
      <div className="px-4 py-3 bg-zinc-950 border-t border-zinc-800 shrink-0">
        {isRecording ? (
          <div className="flex items-center gap-3 bg-zinc-900 rounded-2xl px-4 py-3">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shrink-0" />
            <span className="text-red-400 text-sm font-medium tabular-nums w-10 shrink-0">{fmtSecs(recordSecs)}</span>
            <div className="flex-1 flex items-center gap-[3px]">
              {[4,7,10,6,12,8,14,9,7,11,10,7,13,8,10,6,9,7,5,4].map((h, i) => (
                <div key={i} style={{ height: `${h}px`, animationDelay: `${i * 40}ms` }} className="w-[2px] bg-red-400/60 rounded-full animate-pulse" />
              ))}
            </div>
            <button onClick={() => setIsRecording(false)} className="w-8 h-8 bg-zinc-700 hover:bg-zinc-600 rounded-full flex items-center justify-center transition-colors">
              <X size={14} className="text-zinc-300" />
            </button>
            <button onClick={sendVoiceMessage} className="w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center">
              <Send size={14} className="text-white" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={() => setIsRecording(true)} className="w-9 h-9 bg-zinc-800 hover:bg-zinc-700 rounded-full flex items-center justify-center transition-colors shrink-0" title="Gravar áudio">
              <Mic size={16} className="text-zinc-300" />
            </button>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown}
              placeholder={`Mensagem para ${actress.name}...`}
              className="flex-1 bg-zinc-800 border border-zinc-700 rounded-full px-4 py-2 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500" />
            <button onClick={sendMessage} disabled={!input.trim()} className="w-9 h-9 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center disabled:opacity-40 transition-opacity shrink-0">
              <Send size={14} className="text-white" />
            </button>
          </div>
        )}
      </div>

      {/* Audio modal */}
      {showAudioModal && (
        <Modal title="Pedir áudio" onClose={() => { setShowAudioModal(false); setAudioConfirmStep('select'); setSelectedAudio(null) }}>
          {audioConfirmStep === 'select' && (
            <>
              <p className="text-zinc-400 text-sm mb-4">Escolha o áudio que deseja receber de {actress.name}:</p>
              <div className="space-y-2 mb-4">
                {actress.audioOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedAudio(opt)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-sm transition-colors ${
                      selectedAudio?.id === opt.id
                        ? 'bg-pink-600/20 border-pink-500 text-pink-400'
                        : 'bg-zinc-800 border-zinc-700 text-white hover:border-zinc-500'
                    }`}
                  >
                    <span>🎤 {opt.name}</span>
                    <span className="text-xs font-bold">{opt.cost.toLocaleString('pt-BR')} cr</span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => selectedAudio && setAudioConfirmStep('confirm')}
                disabled={!selectedAudio}
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm disabled:opacity-40"
              >
                Continuar →
              </button>
            </>
          )}

          {audioConfirmStep === 'confirm' && selectedAudio && (
            <>
              <p className="text-zinc-400 text-sm mb-4">Confirme o pedido:</p>
              <div className="bg-zinc-800 rounded-lg p-3 mb-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Áudio</span>
                  <span className="text-white">{selectedAudio.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Custo</span>
                  <span className="text-pink-400 font-bold">{selectedAudio.cost.toLocaleString('pt-BR')} cr</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Saldo após</span>
                  <span className={user.credits >= selectedAudio.cost ? 'text-white' : 'text-red-400'}>
                    {(user.credits - selectedAudio.cost).toLocaleString('pt-BR')} cr
                  </span>
                </div>
              </div>
              {user.credits < selectedAudio.cost && (
                <p className="text-red-400 text-xs mb-3">Saldo insuficiente!</p>
              )}
              <div className="flex gap-2">
                <button
                  onClick={() => setAudioConfirmStep('select')}
                  className="flex-1 py-2.5 bg-zinc-800 text-zinc-300 rounded-lg text-sm font-medium"
                >
                  Voltar
                </button>
                <button
                  onClick={confirmAudio}
                  disabled={user.credits < selectedAudio.cost}
                  className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold disabled:opacity-40"
                >
                  Confirmar
                </button>
              </div>
            </>
          )}

          {audioConfirmStep === 'done' && (
            <div className="text-center py-4">
              <p className="text-4xl mb-2">🎤</p>
              <p className="text-white font-semibold">Áudio enviado!</p>
              <p className="text-zinc-400 text-sm">Salvo também em Minhas Mídias.</p>
            </div>
          )}
        </Modal>
      )}
    </div>
  )
}
