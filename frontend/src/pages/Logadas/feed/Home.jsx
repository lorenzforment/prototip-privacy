import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, MessageCircle, Gift, Bookmark, BadgeCheck, Trophy, ChevronRight, Sparkles, Lock, X, ChevronLeft, MoreVertical, Ban, Link2, Flag } from 'lucide-react'
import { mockFeedPosts, mockActresses } from '../../../mocked/data'

function Stories() {
  const [viewed, setViewed] = useState([])
  const [activeIndex, setActiveIndex] = useState(null)
  const [progress, setProgress] = useState(0)
  const ivRef = useRef(null)
  const activeIndexRef = useRef(null)

  const stopProgress = () => {
    clearInterval(ivRef.current)
    ivRef.current = null
  }

  const startProgress = (index) => {
    stopProgress()
    activeIndexRef.current = index
    setProgress(0)
    ivRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          stopProgress()
          const i = activeIndexRef.current
          setViewed((prev) => [...new Set([...prev, mockActresses[i].handle])])
          const next = i + 1
          if (next < mockActresses.length) {
            activeIndexRef.current = next
            setActiveIndex(next)
            startProgress(next)
          } else {
            setActiveIndex(null)
          }
          return 0
        }
        return p + 2
      })
    }, 60)
  }

  const openStory = (index) => {
    setActiveIndex(index)
    startProgress(index)
  }

  const goNext = () => {
    const next = (activeIndexRef.current ?? 0) + 1
    if (next < mockActresses.length) openStory(next)
    else { stopProgress(); setActiveIndex(null) }
  }

  const goPrev = () => {
    const prev = (activeIndexRef.current ?? 0) - 1
    if (prev >= 0) openStory(prev)
  }

  const closeStory = () => {
    stopProgress()
    setActiveIndex(null)
    setProgress(0)
  }

  useEffect(() => () => stopProgress(), [])

  const activeStory = activeIndex !== null ? mockActresses[activeIndex] : null
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollState = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateScrollState()
    el.addEventListener('scroll', updateScrollState)
    return () => el.removeEventListener('scroll', updateScrollState)
  }, [])

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' })
  }

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: 'smooth' })
  }

  return (
    <>
      {/* Story bar */}
      <div className="relative">
        {/* Scroll left arrow */}
        {canScrollLeft && (
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center shadow-lg"
            style={{ marginTop: '-10px' }}
          >
            <ChevronLeft size={18} className="text-white" />
          </button>
        )}

        <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-1 px-10" style={{ scrollbarWidth: 'none' }}>
          {mockActresses.map((actress, i) => {
            const isViewed = viewed.includes(actress.handle)
            return (
              <button
                key={actress.id}
                onClick={() => openStory(i)}
                className="flex flex-col items-center gap-1.5 shrink-0"
              >
                <div className={`p-[2px] rounded-full ${isViewed ? 'bg-zinc-700' : 'bg-gradient-to-tr from-pink-500 via-rose-500 to-orange-400'}`}>
                  <div className="p-[2px] rounded-full" style={{ backgroundColor: '#000000' }}>
                    <img src={actress.avatar} alt={actress.name} className="w-20 h-20 rounded-full object-cover" />
                  </div>
                </div>
                <span className={`text-xs truncate w-20 text-center ${isViewed ? 'text-zinc-500' : 'text-zinc-300'}`}>
                  {actress.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* Scroll right arrow */}
        {canScrollRight && (
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center shadow-lg"
            style={{ marginTop: '-10px' }}
          >
            <ChevronRight size={18} className="text-white" />
          </button>
        )}
      </div>

      {/* Story viewer overlay */}
      {activeStory && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">

          {/* Prev arrow */}
          <button
            onClick={goPrev}
            disabled={activeIndex === 0}
            className="absolute left-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center disabled:opacity-0 transition-all"
          >
            <ChevronLeft size={22} className="text-white" />
          </button>

          {/* Story card — Instagram 9:16 */}
          <div className="relative bg-black rounded-2xl overflow-hidden" style={{ width: '340px', height: '600px' }}>

            {/* Progress bars */}
            <div className="absolute top-3 left-3 right-3 z-10 flex gap-1">
              {mockActresses.map((_, i) => (
                <div key={i} className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full"
                    style={{
                      width: i < activeIndex ? '100%' : i === activeIndex ? `${progress}%` : '0%',
                      transition: i === activeIndex ? 'none' : undefined,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Header */}
            <div className="absolute top-7 left-3 right-3 z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src={activeStory.avatar} alt={activeStory.name} className="w-8 h-8 rounded-full border border-white/50 object-cover" />
                <div className="flex items-center gap-1">
                  <span className="text-white text-sm font-semibold">{activeStory.name}</span>
                  <BadgeCheck size={13} className="text-pink-400" />
                </div>
                <span className="text-white/60 text-xs">agora</span>
              </div>
              <button onClick={closeStory} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Story image */}
            <img
              src={activeStory.photos[0]}
              alt={activeStory.name}
              className="w-full h-full object-cover"
            />

            {/* Bottom gradient + CTA */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4">
              <p className="text-white text-sm mb-3 leading-relaxed line-clamp-2">{activeStory.bio}</p>
              <Link
                to={`/atrizes/${activeStory.handle}`}
                onClick={closeStory}
                className="flex items-center justify-center w-full py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 rounded-xl text-white text-sm font-semibold hover:opacity-90"
              >
                Ver perfil
              </Link>
            </div>

            {/* Tap zones */}
            <button onClick={goPrev} className="absolute left-0 top-0 bottom-0 w-1/3 z-5" />
            <button onClick={goNext} className="absolute right-0 top-0 bottom-0 w-1/3 z-5" />
          </div>

          {/* Next arrow */}
          <button
            onClick={goNext}
            disabled={activeIndex === mockActresses.length - 1}
            className="absolute right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center disabled:opacity-0 transition-all"
          >
            <ChevronRight size={22} className="text-white" />
          </button>
        </div>
      )}
    </>
  )
}

function MimoModal({ post, onClose }) {
  const actress = mockActresses.find(a => a.handle === post.actress.handle)
  const [value, setValue] = useState(10)
  const [msg, setMsg] = useState('')
  const min = 5
  const max = 500
  const step = 5

  const change = (delta) => setValue(v => Math.min(max, Math.max(min, v + delta)))
  const fmt = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4" onClick={onClose}>
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
        style={{ backgroundColor: '#111111' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
          <span className="text-white font-bold text-lg">Enviar Mimo</span>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Banner */}
        {actress && (
          <div className="relative h-24 mx-5 mt-5 rounded-xl overflow-hidden">
            <img src={actress.cover} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.3))' }} />
            <div className="absolute inset-0 flex items-center gap-4 px-4">
              <img src={actress.avatar} alt={actress.name} className="w-14 h-14 rounded-full object-cover border-2 border-white/30 shrink-0" />
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-white font-bold text-base">{actress.name}</span>
                  <BadgeCheck size={15} className="text-pink-400" />
                </div>
                <span className="text-white/60 text-sm">@{actress.handle}</span>
              </div>
            </div>
          </div>
        )}

        <div className="px-5 py-5 space-y-5">
          {/* Value control */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => change(-step)}
              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0 transition-colors hover:bg-zinc-600"
              style={{ backgroundColor: '#27272a' }}
            >
              −
            </button>
            <div className="flex-1 text-center">
              <span className="text-white font-black text-4xl">{fmt(value)}</span>
            </div>
            <button
              onClick={() => change(+step)}
              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0 transition-colors hover:bg-zinc-600"
              style={{ backgroundColor: '#27272a' }}
            >
              +
            </button>
          </div>

          {/* Slider */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={e => setValue(Number(e.target.value))}
            className="w-full accent-pink-500"
          />
          <div className="flex justify-between text-xs text-zinc-500">
            <span>{fmt(min)}</span>
            <span>{fmt(max)}</span>
          </div>

          {/* Message */}
          <input
            type="text"
            value={msg}
            onChange={e => setMsg(e.target.value)}
            placeholder="Digite uma mensagem..."
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-pink-500 transition-colors"
          />

          {/* Send */}
          <button
            onClick={onClose}
            className="w-full py-4 rounded-xl text-white font-bold text-base transition-opacity hover:opacity-90"
            style={{ background: 'linear-gradient(to right, #ec4899, #e11d48)' }}
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  )
}

function FeedPost({ post }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [likes, setLikes] = useState(post.likes)
  const [showMimo, setShowMimo] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  const toggleLike = () => {
    setLiked((prev) => !prev)
    setLikes((prev) => prev + (liked ? -1 : 1))
  }

  return (
    <article className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <Link to={`/atrizes/${post.actress.handle}`} className="flex items-center gap-3">
          <img
            src={post.actress.avatar}
            alt={post.actress.name}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-pink-500/50"
          />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-white">{post.actress.name}</span>
              <BadgeCheck size={14} className="text-pink-400 fill-pink-400/20" />
            </div>
            <span className="text-xs text-zinc-500">@{post.actress.handle}</span>
          </div>
        </Link>
        <div className="relative">
          <button
            onClick={() => setShowMenu((v) => !v)}
            className="text-zinc-500 hover:text-white transition-colors p-1"
          >
            <MoreVertical size={18} />
          </button>
          {showMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 top-8 z-20 bg-zinc-800 border border-zinc-700 rounded-xl shadow-xl overflow-hidden min-w-52">
                <button
                  onClick={() => setShowMenu(false)}
                  className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3"
                >
                  <Ban size={15} className="text-zinc-400" /> Bloquear este utilizador
                </button>
                <button
                  onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/atrizes/${post.actress.handle}`); setShowMenu(false) }}
                  className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3 border-t border-zinc-700"
                >
                  <Link2 size={15} className="text-zinc-400" /> Copiar link do perfil
                </button>
                <button
                  onClick={() => setShowMenu(false)}
                  className="w-full text-left px-4 py-3 text-sm text-zinc-200 hover:bg-zinc-700 transition-colors flex items-center gap-3 border-t border-zinc-700"
                >
                  <Flag size={15} className="text-zinc-400" /> Denunciar este utilizador
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Image */}
      <div className="w-full overflow-hidden" style={{ aspectRatio: '1 / 1' }}>
        <img
          src={post.image}
          alt=""
          className="w-full h-full object-cover"
          onDoubleClick={toggleLike}
        />
      </div>

      {/* Profile Banner */}
      {(() => {
        const actress = mockActresses.find(a => a.handle === post.actress.handle)
        if (!actress) return null
        return (
          <div className="px-4 py-2">
            <Link to={`/atrizes/${actress.handle}`} className="block relative h-32 w-2/3 overflow-hidden rounded-xl">
              <img src={actress.cover} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.3))' }} />
              <div className="absolute inset-0 flex items-center gap-4 px-3">
                <img src={actress.avatar} alt={actress.name} className="h-5/6 w-auto aspect-square object-cover rounded-full border-2 border-white/40 shrink-0" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-white text-lg font-bold leading-tight">{actress.name}</span>
                    <BadgeCheck size={16} className="text-pink-400 fill-pink-400/20" />
                  </div>
                  <span className="text-white/60 text-sm">@{actress.handle}</span>
                </div>
              </div>
            </Link>
          </div>
        )
      })()}

      {/* Actions */}
      <div className="px-4 pt-3 pb-1 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Like */}
          <button onClick={toggleLike} className="flex items-center gap-1.5 group">
            <Heart
              size={22}
              className={`transition-all ${liked ? 'fill-pink-500 text-pink-500 scale-110' : 'text-zinc-400 group-hover:text-white'}`}
            />
            <span className={`text-sm ${liked ? 'text-pink-400' : 'text-zinc-400'}`}>
              {likes.toLocaleString('pt-BR')}
            </span>
          </button>

          {/* Comment */}
          <button className="flex items-center gap-1.5 group">
            <MessageCircle size={22} className="text-zinc-400 group-hover:text-white transition-colors" />
            <span className="text-sm text-zinc-400">{post.commentsCount}</span>
          </button>

          {/* Mimo */}
          <button
            onClick={() => setShowMimo((prev) => !prev)}
            className="flex items-center group"
            title="Enviar mimo"
          >
            <Gift size={22} className={`transition-colors ${showMimo ? 'text-amber-400' : 'text-zinc-400 group-hover:text-amber-400'}`} />
          </button>
        </div>

        {/* Save */}
        <button onClick={() => setSaved((prev) => !prev)}>
          <Bookmark
            size={22}
            className={`transition-all ${saved ? 'fill-white text-white' : 'text-zinc-400 hover:text-white'}`}
          />
        </button>
      </div>

      {/* Mimo modal */}
      {showMimo && <MimoModal post={post} onClose={() => setShowMimo(false)} />}

      {/* Caption */}
      <div className="px-4 pb-4 pt-1">
        <p className="text-sm text-zinc-300 leading-relaxed">
          <span className="font-semibold text-white mr-1">{post.actress.name}</span>
          {post.caption}
        </p>
      </div>
    </article>
  )
}

function TopCreators() {
  const top4 = mockActresses.slice(0, 4)
  const cardWidth = '180px'

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-white">Top Creators</span>
        </div>
        <Link to="/top10" className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors">
          Ver mais <ChevronRight size={13} />
        </Link>
      </div>

      {/* Cards — 3 visíveis, scroll para ver 4 e "Ver mais" */}
      <div className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {top4.map((actress, i) => (
          <Link
            key={actress.id}
            to={`/atrizes/${actress.handle}`}
            className="relative rounded-2xl overflow-hidden group shrink-0"
            style={{ width: cardWidth, height: '300px' }}
          >
            <img
              src={actress.photos[0]}
              alt={actress.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="block text-7xl font-black leading-none mb-1 text-white drop-shadow-lg">{i + 1}</span>
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-sm font-bold text-white truncate">{actress.name}</span>
                <BadgeCheck size={13} className="text-amber-400 shrink-0" />
              </div>
              <span className="text-xs text-zinc-300">@{actress.handle}</span>
            </div>
          </Link>
        ))}

        {/* Ver mais — 5º card com imagem borrada */}
        <Link
          to="/top10"
          className="relative shrink-0 rounded-2xl overflow-hidden group"
          style={{ width: cardWidth, height: '300px' }}
        >
          <img
            src={mockActresses[4].photos[0]}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'blur(6px)', transform: 'scale(1.1)' }}
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <ChevronRight size={20} className="text-white" />
            </div>
            <span className="text-white font-bold text-sm">Ver mais</span>
          </div>
        </Link>
      </div>
    </div>
  )
}

function OfertasAssinatura() {
  const locked = mockActresses.filter((a) => !a.isUnlocked)

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-white">Ofertas de Assinatura</span>
        </div>
        <Link to="/catalogo" className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors">
          Ver todas <ChevronRight size={13} />
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
        {locked.map((actress) => (
          <Link
            key={actress.id}
            to={`/atrizes/${actress.handle}`}
            className="relative shrink-0 w-52 h-72 rounded-xl overflow-hidden group"
          >
            {/* Background */}
            <img
              src={actress.photos[0]}
              alt={actress.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Blur overlay on locked */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            {/* Lock icon */}
            <div className="absolute top-3 right-3 w-7 h-7 bg-black/50 rounded-full flex items-center justify-center">
              <Lock size={13} className="text-white" />
            </div>

            {/* Info */}
            <div className="absolute bottom-3 left-3 right-3">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-sm font-bold text-white truncate">{actress.name}</span>
                <BadgeCheck size={13} className="text-amber-400 shrink-0" />
              </div>
              <span className="text-xs text-zinc-300 block mb-2">@{actress.handle}</span>
              <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-lg px-2 py-1 text-center">
                <span className="text-xs font-bold text-white">
                  {actress.cost1Month.toLocaleString('pt-BR')} cr/mês
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function CriadorasSugeridas() {
  const [page, setPage] = useState(0)
  const perPage = 3
  const total = Math.ceil(mockActresses.length / perPage)
  const current = mockActresses.slice(page * perPage, page * perPage + perPage)

  return (
    <div className="w-80 shrink-0 hidden xl:block">
      <div className="sticky top-6 rounded-2xl overflow-hidden" style={{ backgroundColor: '#111111' }}>
        <div className="px-5 pt-5 pb-3">
          <span className="text-white font-bold text-base">Criadoras Sugeridas</span>
        </div>

        <div className="flex flex-col gap-3 px-3 pb-3">
          {current.map((actress) => (
            <Link
              key={actress.id}
              to={`/atrizes/${actress.handle}`}
              className="relative rounded-xl overflow-hidden group"
              style={{ height: '140px' }}
            >
              {/* Cover background */}
              <img
                src={actress.cover}
                alt={actress.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Gradiente bottom para legibilidade */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.75) 100%)' }} />


              {/* Info bottom com avatar */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3">
                <img
                  src={actress.avatar}
                  alt={actress.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white/40 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-white font-bold text-base leading-tight truncate">{actress.name}</p>
                  <p className="text-white/60 text-sm truncate">@{actress.handle}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-3 pb-4">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-6 h-6 rounded-full flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={14} />
          </button>

          <div className="flex gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className="rounded-full transition-all"
                style={{
                  width: i === page ? '18px' : '6px',
                  height: '6px',
                  backgroundColor: i === page ? '#ec4899' : '#52525b',
                }}
              />
            ))}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(total - 1, p + 1))}
            disabled={page === total - 1}
            className="w-6 h-6 rounded-full flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-30 transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const items = []
  mockFeedPosts.forEach((post, i) => {
    items.push(<FeedPost key={post.id} post={post} />)
    if (i === 1) items.push(<TopCreators key="top-creators" />)
    if (i === 3) items.push(<OfertasAssinatura key="ofertas" />)
  })

  return (
    <div className="py-6 space-y-6">
      {/* Stories — ponta a ponta */}
      <div className="px-4 py-3" style={{ backgroundColor: '#000000' }}>
        <Stories />
      </div>

      {/* Feed + Sidebar */}
      <div className="max-w-5xl mx-auto px-4 flex gap-6 items-start">
        <div className="flex-1 min-w-0 space-y-6">
          {items}
        </div>
        <CriadorasSugeridas />
      </div>
    </div>
  )
}
