import { useState, useRef, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import { Link } from 'react-router-dom'
import {
  BadgeCheck, Send, Search, MoreVertical, RotateCcw, Trash2,
  Image, Sparkles, FlaskConical, Zap, Mic, PanelRightClose, PanelRightOpen,
  Volume2, Play, Pause, X,
} from 'lucide-react'
import Modal from '../../components/Modal'

// Player inline para áudios gravados (estático)
function RecordedAudioPlayer({ isUser }) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  const toggle = () => {
    setPlaying((p) => !p)
    // Simula progresso
    if (!playing) {
      let p = 0
      const interval = setInterval(() => {
        p += 0.02
        setProgress(p)
        if (p >= 1) { clearInterval(interval); setPlaying(false); setProgress(0) }
      }, 60)
    }
  }

  return (
    <div className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2xl min-w-[180px] ${
      isUser
        ? 'bg-gradient-to-r from-pink-500 to-rose-600 rounded-br-sm'
        : 'bg-zinc-800 rounded-bl-sm'
    }`}>
      <button
        onClick={toggle}
        className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center shrink-0 transition-colors"
      >
        {playing
          ? <Pause size={13} className="text-white" />
          : <Play size={13} className="text-white fill-white" />}
      </button>
      {/* Waveform decorativa */}
      <div className="flex items-center gap-[2px] flex-1">
        {[3,5,8,5,10,7,12,8,6,10,9,6,11,7,9,5,8,6,4,3].map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}px` }}
            className={`w-[2px] rounded-full transition-colors ${
              i / 20 < progress ? 'bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
      <span className="text-white/70 text-xs shrink-0">0:03</span>
    </div>
  )
}

export default function Mensagens() {
  const { actresses, user, addChatMessage, addCreditTransaction, addToMyMedia, resetChat, deleteChat } = useApp()
  const unlockedInit = actresses.filter((a) => a.isUnlocked)
  const [selectedHandle, setSelectedHandle] = useState(unlockedInit[0]?.handle ?? null)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [search, setSearch] = useState('')
  const [showAudioModal, setShowAudioModal] = useState(false)
  const [selectedAudio, setSelectedAudio] = useState(null)
  const [audioStep, setAudioStep] = useState('select')
  const [showChatMenu, setShowChatMenu] = useState(false)
  const [showSidebar, setShowSidebar] = useState(true)
  const [playingMsgId, setPlayingMsgId] = useState(null)
  const [isRecording, setIsRecording] = useState(false)
  const [recordSecs, setRecordSecs] = useState(0)
  const recordTimerRef = useRef(null)
  const [showImagePanel, setShowImagePanel] = useState(false)
  const [hotContent, setHotContent] = useState(false)
  const [selectedPose, setSelectedPose] = useState(null)
  const [showRelPanel, setShowRelPanel] = useState(false)
  const [relTab, setRelTab] = useState('relacionamento')
  const [selectedRel, setSelectedRel] = useState('padrao')
  const [showModeMenu, setShowModeMenu] = useState(false)
  const [selectedMode, setSelectedMode] = useState('equilibrado')

  const MODES = [
    { id: 'equilibrado', label: 'Equilibrado', icon: Zap, desc: 'Perfeito para chats rápidos, flertes e roleplay casual' },
    { id: 'avancado',    label: 'Avançado',    icon: Zap, desc: '16x Mais memória, mais personalidade, conexão mais significativa', badge: 'Novo' },
  ]

  const REL_OPTIONS = [
    { id: 'padrao',    label: 'Padrão',              icon: '✖️' },
    { id: 'desconhec', label: 'Desconhecida',         icon: '🕵️' },
    { id: 'colega',    label: 'Colega',               icon: '💼' },
    { id: 'chefe',     label: 'Chefe',                icon: '👔' },
    { id: 'estagiaria',label: 'Estagiária',           icon: '📋' },
    { id: 'namorada',  label: 'Namorada',             icon: '💖' },
    { id: 'esposa',    label: 'Esposa',               icon: '💍' },
    { id: 'amante',    label: 'Amante',               icon: '👠' },
    { id: 'amb',       label: 'Amiga com benefícios', icon: '🔄' },
    { id: 'amiga',     label: 'Amiga',                icon: '🤝' },
    { id: 'estudante', label: 'Estudante',            icon: '📚' },
    { id: 'professora',label: 'Professora',           icon: '👩‍🏫' },
  ]

  const HUMOR_OPTIONS = [
    { id: 'romantico', label: 'Romântico',   icon: '🌹' },
    { id: 'picante',   label: 'Picante',     icon: '🌶️' },
    { id: 'timido',    label: 'Tímido',      icon: '😳' },
    { id: 'brincalhao',label: 'Brincalhão',  icon: '😜' },
    { id: 'misterioso',label: 'Misterioso',  icon: '🌙' },
    { id: 'intenso',   label: 'Intenso',     icon: '🔥' },
    { id: 'gentil',    label: 'Gentil',      icon: '🌸' },
    { id: 'dominante', label: 'Dominante',   icon: '👑' },
  ]

  const POSES = [
    { id: 'pe', label: 'Em Pé', msg: 'Envie-me uma foto de você em pé', img: 'https://picsum.photos/seed/pose-pe/120/140' },
    { id: 'sentada', label: 'Sentada', msg: 'Envie-me uma foto de você sentada', img: 'https://picsum.photos/seed/pose-sentada/120/140' },
    { id: 'deitada', label: 'Deitada', msg: 'Envie-me uma foto de você deitada', img: 'https://picsum.photos/seed/pose-deitada/120/140' },
    { id: 'ajoelhada', label: 'Ajoelhada', msg: 'Envie-me uma foto de você ajoelhada', img: 'https://picsum.photos/seed/pose-ajoelhada/120/140' },
    { id: 'agachada', label: 'Agachada', msg: 'Envie-me uma foto de você agachada', img: 'https://picsum.photos/seed/pose-agachada/120/140' },
  ]

  const messagesEndRef = useRef(null)
  const synthRef = useRef(window.speechSynthesis)

  const unlockedActresses = actresses.filter((a) => a.isUnlocked)
  const actress = actresses.find((a) => a.handle === selectedHandle)

  const filtered = unlockedActresses.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.handle.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [actress?.chatHistory, isTyping])

  useEffect(() => {
    if (isRecording) {
      recordTimerRef.current = setInterval(() => setRecordSecs((s) => s + 1), 1000)
    } else {
      clearInterval(recordTimerRef.current)
      setRecordSecs(0)
    }
    return () => clearInterval(recordTimerRef.current)
  }, [isRecording])

  const sendMessage = () => {
    if (!input.trim() || !actress) return
    const userMsg = {
      id: Date.now(), from: 'user', text: input.trim(),
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }
    addChatMessage(selectedHandle, userMsg)
    setInput('')
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      const responses = actress.aiResponses?.length > 0 ? actress.aiResponses : [
        'Que coisa interessante! Me conta mais 😊',
        'Adorei isso! Você é incrível 💕',
        'Humm, você sempre sabe o que dizer...',
        'Que fofo! Fiquei com o coração aquecido ❤️',
      ]
      const aiMsg = {
        id: Date.now(), from: 'ai',
        text: responses[Math.floor(Math.random() * responses.length)],
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      }
      addChatMessage(selectedHandle, aiMsg)
    }, 1000 + Math.random() * 1500)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  const sendVoiceMessage = () => {
    if (!actress) return
    const msg = {
      id: Date.now(), from: 'user', text: null, isRecordedAudio: true,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }
    addChatMessage(selectedHandle, msg)
    setIsRecording(false)
  }

  const playMessage = (msg) => {
    const synth = synthRef.current
    if (playingMsgId === msg.id) { synth.cancel(); setPlayingMsgId(null); return }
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
    if (!selectedAudio || user.credits < selectedAudio.cost) return
    addCreditTransaction('Áudio', actress.name, selectedAudio.cost)
    addToMyMedia({ type: 'audio', actress: actress.name, handle: actress.handle, name: selectedAudio.name, date: new Date().toLocaleDateString('pt-BR') })
    const audioMsg = {
      id: Date.now(), from: 'ai', text: null, audio: selectedAudio.name,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }
    addChatMessage(selectedHandle, audioMsg)
    setAudioStep('done')
    setTimeout(() => { setShowAudioModal(false); setAudioStep('select'); setSelectedAudio(null) }, 1500)
  }

  const fmtSecs = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

  const SUGGESTIONS = [
    'O que você está fazendo agora?',
    'Me conta mais sobre você...',
    'Você é incrível, sabia?',
    'Estava pensando em você hoje',
    'Qual é a sua música favorita?',
    'O que te faz sorrir?',
    'Me faz falta quando você some',
    'Você tem me deixado louco',
    'Posso te ligar um dia desses?',
    'Tem algo que você queira me contar?',
  ]

  const typingRef = useRef(null)

  const handleSuggest = () => {
    setShowImagePanel(false)
    const suggestion = SUGGESTIONS[Math.floor(Math.random() * SUGGESTIONS.length)]
    setInput('')
    clearInterval(typingRef.current)
    let i = 0
    typingRef.current = setInterval(() => {
      i++
      setInput(suggestion.slice(0, i))
      if (i >= suggestion.length) clearInterval(typingRef.current)
    }, 40)
  }

  return (
    <div className="flex h-full overflow-hidden">

      {/* ── LEFT PANEL ── */}
      <div className={`flex flex-col border-r border-zinc-800 bg-zinc-950 ${selectedHandle ? 'hidden md:flex md:w-72 lg:w-80' : 'flex w-full md:w-72 lg:w-80'}`}>
        <div className="px-4 py-4 border-b border-zinc-800 shrink-0">
          <h1 className="text-lg font-bold text-white mb-3">Mensagens</h1>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar conversa..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-8 pr-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500 transition-colors" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-zinc-600 px-4">
              <p className="text-sm">Nenhuma conversa encontrada.</p>
              <Link to="/catalogo" className="text-pink-400 text-xs mt-2 inline-block">Desbloquear atrizes →</Link>
            </div>
          ) : filtered.map((a) => {
            const lastMsg = a.chatHistory?.[a.chatHistory.length - 1]
            const isActive = selectedHandle === a.handle
            return (
              <button key={a.id} onClick={() => setSelectedHandle(a.handle)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 transition-colors text-left border-b border-zinc-800/50 ${isActive ? 'bg-zinc-800' : 'hover:bg-zinc-900'}`}>
                <div className="relative shrink-0">
                  <img src={a.avatar} alt={a.name} className="w-11 h-11 rounded-full object-cover" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-zinc-950" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-white truncate">{a.name}</span>
                      <BadgeCheck size={14} className="text-pink-400 shrink-0" />
                    </div>
                    {lastMsg && <span className="text-xs text-zinc-500 shrink-0 ml-2">{lastMsg.time}</span>}
                  </div>
                  <p className="text-xs text-zinc-400 truncate">
                    {lastMsg
                      ? (lastMsg.isRecordedAudio || lastMsg.audio) ? '🎙 Áudio'
                        : (lastMsg.from === 'user' ? 'Você: ' : '') + lastMsg.text
                      : (a.greeting ?? 'Olá!')}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      {actress ? (
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col overflow-hidden">

            {/* Chat header */}
            <div className="flex items-center gap-4 px-5 py-4 bg-zinc-950 border-b border-zinc-800 shrink-0">
              <button onClick={() => setSelectedHandle(null)} className="md:hidden text-zinc-400 hover:text-white mr-1">←</button>
              <Link to={`/atrizes/${actress.handle}`}>
                <img src={actress.avatar} alt={actress.name} className="w-12 h-12 rounded-full object-cover" />
              </Link>
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <Link to={`/atrizes/${actress.handle}`} className="font-bold text-white text-base hover:underline">{actress.name}</Link>
                  <BadgeCheck size={16} className="text-pink-400" />
                </div>
                <p className="text-sm text-green-400">● Online agora</p>
              </div>
              <button onClick={() => setShowSidebar((v) => !v)} className="hidden lg:flex text-zinc-500 hover:text-white transition-colors p-1.5">
                {showSidebar ? <PanelRightClose size={20} /> : <PanelRightOpen size={20} />}
              </button>
              <div className="relative">
                <button onClick={() => setShowChatMenu((v) => !v)} className="text-zinc-500 hover:text-white transition-colors p-1.5">
                  <MoreVertical size={20} />
                </button>
                {showChatMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowChatMenu(false)} />
                    <div className="absolute right-0 top-8 z-20 bg-zinc-800 border border-zinc-700 rounded-xl shadow-xl overflow-hidden min-w-44">
                      <button onClick={() => { resetChat(selectedHandle); setShowChatMenu(false) }} className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 flex items-center gap-3">
                        <RotateCcw size={14} className="text-zinc-400" /> Resetar chat
                      </button>
                      <button onClick={() => { deleteChat(selectedHandle); setShowChatMenu(false) }} className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-zinc-700 flex items-center gap-3 border-t border-zinc-700">
                        <Trash2 size={14} className="text-red-400" /> Excluir chat
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-zinc-950">
              {actress.chatHistory.length === 0 && (
                <div className="text-center py-10">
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
                  <div className={`max-w-xs flex flex-col ${msg.from === 'user' ? 'items-end' : 'items-start'}`}>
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
                      <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                        msg.from === 'user'
                          ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-br-sm'
                          : 'bg-zinc-800 text-white rounded-bl-sm'
                      }`}>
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

            {/* Input */}
            <div className="bg-zinc-950 border-t border-zinc-800 shrink-0">

              {/* Painel de Relacionamento e Humor */}
              {showRelPanel && (
                <div className="border-b border-zinc-800">
                  {/* Tabs + fechar */}
                  <div className="flex items-center justify-between px-4 pt-3 pb-2">
                    <div className="flex gap-1">
                      {['relacionamento', 'humor'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setRelTab(tab)}
                          className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
                            relTab === tab
                              ? 'border border-pink-500 text-white'
                              : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {tab === 'relacionamento' ? 'Relacionamento' : 'Humor'}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setShowRelPanel(false)} className="text-zinc-500 hover:text-white transition-colors">
                      <X size={16} />
                    </button>
                  </div>

                  {/* Cards */}
                  <div className="flex gap-2 overflow-x-auto px-4 pb-3">
                    {(relTab === 'relacionamento' ? REL_OPTIONS : HUMOR_OPTIONS).map((opt) => {
                      const isSelected = selectedRel === opt.id
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setSelectedRel(opt.id)}
                          className={`flex flex-col items-center gap-2 shrink-0 w-[80px] py-3 rounded-xl border transition-all ${
                            isSelected
                              ? 'border-pink-500 bg-pink-500/10'
                              : 'border-zinc-800 bg-zinc-900 hover:border-zinc-600'
                          }`}
                        >
                          <span className="text-2xl leading-none">{opt.icon}</span>
                          <span className={`text-xs font-medium text-center leading-tight px-1 ${isSelected ? 'text-pink-400' : 'text-zinc-400'}`}>
                            {opt.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Painel de imagens */}
              {showImagePanel && (
                <div className="px-4 pt-4 pb-3 border-b border-zinc-800">
                  {/* Toggle conteúdo quente */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm">🔥</span>
                    <span className="text-white text-sm font-medium">Conteúdo Quente</span>
                    <button
                      onClick={() => setHotContent((v) => !v)}
                      className={`relative w-9 h-5 rounded-full transition-colors ml-1 ${hotContent ? 'bg-pink-500' : 'bg-zinc-600'}`}
                    >
                      <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${hotContent ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  {/* Grade de poses */}
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {POSES.map((pose) => (
                      <button
                        key={pose.id}
                        onClick={() => {
                          setSelectedPose(pose.id)
                          setInput(pose.msg)
                        }}
                        className={`flex flex-col items-center gap-1.5 shrink-0 group`}
                      >
                        <div className={`relative w-[88px] h-[110px] rounded-xl overflow-hidden border-2 transition-all ${
                          selectedPose === pose.id ? 'border-pink-500' : 'border-transparent group-hover:border-zinc-600'
                        }`}>
                          <img
                            src={pose.img}
                            alt={pose.label}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full transition-colors ${
                          selectedPose === pose.id
                            ? 'bg-pink-500 text-white'
                            : 'text-zinc-400 group-hover:text-white'
                        }`}>
                          {pose.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="px-4 py-3">
                {isRecording ? (
                  /* UI de gravação */
                  <div className="flex items-center gap-3 bg-zinc-900 rounded-2xl px-4 py-3">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shrink-0" />
                    <span className="text-red-400 text-sm font-medium tabular-nums w-10 shrink-0">{fmtSecs(recordSecs)}</span>
                    <div className="flex-1 flex items-center gap-[3px]">
                      {[4,7,10,6,12,8,14,9,7,11,10,7,13,8,10,6,9,7,5,4].map((h, i) => (
                        <div key={i} style={{ height: `${h}px`, animationDelay: `${i * 40}ms` }}
                          className="w-[2px] bg-red-400/60 rounded-full animate-pulse" />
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
                  /* UI normal */
                  <div className="flex items-end gap-2">
                    <button onClick={() => setIsRecording(true)} className="w-9 h-9 bg-zinc-800 hover:bg-zinc-700 rounded-full flex items-center justify-center transition-colors shrink-0 mb-0.5" title="Gravar áudio">
                      <Mic size={16} className="text-zinc-300" />
                    </button>
                    <div className="flex-1 bg-zinc-900 rounded-2xl px-4 pt-3 pb-2.5 flex flex-col gap-2">
                      <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown}
                        placeholder="Digite uma mensagem"
                        className="w-full bg-transparent text-white text-sm placeholder-zinc-500 focus:outline-none" />
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            onClick={() => { setShowImagePanel((v) => !v); setShowRelPanel(false) }}
                            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors shrink-0 ${
                              showImagePanel ? 'bg-pink-500/20 text-pink-400 border border-pink-500/40' : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                            }`}
                          >
                            <Image size={13} className={showImagePanel ? 'text-pink-400' : 'text-zinc-300'} /> Imagem
                          </button>
                          <button onClick={handleSuggest} className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full px-3 py-1.5 text-xs transition-colors shrink-0">
                            <Sparkles size={13} className="text-zinc-300" /> Sugerir
                          </button>
                          <button
                            onClick={() => { setShowRelPanel((v) => !v); setShowImagePanel(false) }}
                            className={`hidden sm:flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors shrink-0 ${
                              showRelPanel ? 'bg-pink-500/20 text-pink-400 border border-pink-500/40' : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                            }`}
                          >
                            <FlaskConical size={13} className={showRelPanel ? 'text-pink-400' : 'text-zinc-300'} /> Relacionamento e humor
                          </button>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <div className="relative hidden sm:block">
                            {showModeMenu && (
                              <>
                                <div className="fixed inset-0 z-10" onClick={() => setShowModeMenu(false)} />
                                <div className="absolute bottom-full right-0 mb-2 z-20 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden w-64">
                                  {MODES.map((mode) => (
                                    <button
                                      key={mode.id}
                                      onClick={() => { setSelectedMode(mode.id); setShowModeMenu(false) }}
                                      className={`w-full text-left px-4 py-3.5 transition-colors border-b border-zinc-800 last:border-0 ${
                                        selectedMode === mode.id ? 'bg-transparent' : 'hover:bg-zinc-800'
                                      }`}
                                    >
                                      <div className={`rounded-xl p-3 ${selectedMode === mode.id ? 'border border-pink-500' : ''}`}>
                                        <div className="flex items-center gap-2 mb-1">
                                          <mode.icon size={14} className={selectedMode === mode.id ? 'text-pink-400' : 'text-zinc-400'} />
                                          <span className={`text-sm font-semibold ${selectedMode === mode.id ? 'text-white' : 'text-zinc-300'}`}>{mode.label}</span>
                                          {mode.badge && (
                                            <span className="text-xs bg-pink-500 text-white px-1.5 py-0.5 rounded-full font-medium">{mode.badge}</span>
                                          )}
                                        </div>
                                        <p className="text-xs text-zinc-500 leading-relaxed">{mode.desc}</p>
                                      </div>
                                    </button>
                                  ))}
                                </div>
                              </>
                            )}
                            <button
                              onClick={() => setShowModeMenu((v) => !v)}
                              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${
                                showModeMenu ? 'bg-pink-500/20 text-pink-400 border border-pink-500/40' : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                              }`}
                            >
                              <Zap size={13} className={showModeMenu ? 'text-pink-400' : 'text-zinc-300'} />
                              {MODES.find(m => m.id === selectedMode)?.label}
                            </button>
                          </div>
                          <button onClick={sendMessage} disabled={!input.trim()} className="w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center disabled:opacity-40 transition-opacity">
                            <Send size={14} className="text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>{/* end chat column */}

          {/* ── PROFILE SIDEBAR ── */}
          {showSidebar && (
            <div className="hidden lg:flex w-96 flex-col border-l border-zinc-800 bg-zinc-950 overflow-y-auto">
              <div className="relative">
                <div className="h-28 bg-gradient-to-br from-pink-500/20 to-rose-600/10" />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                  <img src={actress.avatar} alt={actress.name} className="w-20 h-20 rounded-full object-cover border-4 border-zinc-950" />
                </div>
              </div>
              <div className="pt-12 px-5 pb-5 flex flex-col items-center text-center gap-1">
                <div className="flex items-center gap-1">
                  <span className="text-white font-bold text-base">{actress.name}</span>
                  <BadgeCheck size={15} className="text-pink-400 shrink-0" />
                </div>
                <span className="text-zinc-500 text-xs">@{actress.handle}</span>
                <span className="text-xs text-green-400 mt-0.5">● Online agora</span>
                <p className="text-zinc-400 text-xs leading-relaxed mt-3">{actress.bio}</p>
              </div>
              <div className="px-5 pb-5 flex flex-col gap-2">
                <div className="h-px bg-zinc-800 mb-1" />
                <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">Fotos</p>
                <div className="grid grid-cols-3 gap-1">
                  {actress.photos.slice(0, 6).map((photo, i) => (
                    <img key={i} src={photo} alt="" className="w-full aspect-square object-cover rounded-lg" />
                  ))}
                </div>
                <div className="h-px bg-zinc-800 my-1" />
                <div className="bg-zinc-900 rounded-xl px-4 py-3 text-xs flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Acesso até</span>
                    <span className="text-white font-medium">{actress.expiresAt}</span>
                  </div>
                </div>
                <Link to={`/atrizes/${actress.handle}`} className="mt-1 w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs text-center transition-colors">
                  Ver perfil completo
                </Link>
              </div>
            </div>
          )}

        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-zinc-950 flex-col gap-3 text-zinc-600">
          <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center">
            <Send size={28} className="text-zinc-700" />
          </div>
          <p className="text-sm">Selecione uma conversa</p>
        </div>
      )}

      {/* Audio modal */}
      {showAudioModal && actress && (
        <Modal title="Pedir áudio" onClose={() => { setShowAudioModal(false); setAudioStep('select'); setSelectedAudio(null) }}>
          {audioStep === 'select' && (
            <>
              <p className="text-zinc-400 text-sm mb-4">Escolha o áudio que deseja receber de {actress.name}:</p>
              <div className="space-y-2 mb-4">
                {actress.audioOptions.map((opt) => (
                  <button key={opt.id} onClick={() => setSelectedAudio(opt)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-sm transition-colors ${selectedAudio?.id === opt.id ? 'bg-pink-600/20 border-pink-500 text-pink-400' : 'bg-zinc-800 border-zinc-700 text-white hover:border-zinc-500'}`}>
                    <span>{opt.name}</span>
                    <span className="text-xs font-bold">{opt.cost.toLocaleString('pt-BR')} cr</span>
                  </button>
                ))}
              </div>
              <button onClick={() => selectedAudio && setAudioStep('confirm')} disabled={!selectedAudio} className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm disabled:opacity-40">
                Continuar →
              </button>
            </>
          )}
          {audioStep === 'confirm' && selectedAudio && (
            <>
              <p className="text-zinc-400 text-sm mb-4">Confirme o pedido:</p>
              <div className="bg-zinc-800 rounded-lg p-3 mb-4 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-zinc-400">Áudio</span><span className="text-white">{selectedAudio.name}</span></div>
                <div className="flex justify-between text-sm"><span className="text-zinc-400">Custo</span><span className="text-pink-400 font-bold">{selectedAudio.cost.toLocaleString('pt-BR')} cr</span></div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Saldo após</span>
                  <span className={user.credits >= selectedAudio.cost ? 'text-white' : 'text-red-400'}>{(user.credits - selectedAudio.cost).toLocaleString('pt-BR')} cr</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setAudioStep('select')} className="flex-1 py-2.5 bg-zinc-800 text-zinc-300 rounded-lg text-sm">Voltar</button>
                <button onClick={confirmAudio} disabled={user.credits < selectedAudio.cost} className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold disabled:opacity-40">Confirmar</button>
              </div>
            </>
          )}
          {audioStep === 'done' && (
            <div className="text-center py-4">
              <p className="text-white font-semibold">Áudio enviado!</p>
              <p className="text-zinc-400 text-sm">Salvo também em Minhas Mídias.</p>
            </div>
          )}
        </Modal>
      )}
    </div>
  )
}
