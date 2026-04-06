import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Video, UserCircle, X, Flame, Play, Download, Heart } from 'lucide-react'

const TAG_TABS = ['Ação', 'Roupa', 'Localização']

const TAGS = {
  Ação: [
    { label: 'Inclinando para Frente', seed: 'bend-forward' },
    { label: 'Tomando Banho', seed: 'shower-act' },
    { label: 'Dança Flertante', seed: 'flirt-dance' },
    { label: 'Correndo', seed: 'running-act' },
    { label: 'Rastejando', seed: 'crawling-act' },
    { label: 'Dançando', seed: 'dancing-act' },
    { label: 'Posando', seed: 'posing-act' },
    { label: 'Cheerleader', seed: 'cheer-act' },
    { label: 'Alongando', seed: 'stretch-act' },
    { label: 'Nadando', seed: 'swim-act' },
  ],
  Roupa: [
    { label: 'Biquíni', seed: 'bikini-v' },
    { label: 'Lingerie', seed: 'lingerie-v' },
    { label: 'Vestido', seed: 'dress-v' },
    { label: 'Cropped', seed: 'crop-v' },
    { label: 'Jeans', seed: 'jeans-v' },
    { label: 'Couro', seed: 'leather-v' },
    { label: 'Mini-saia', seed: 'miniskirt-v' },
    { label: 'Cheerleader', seed: 'cheer-outfit-v' },
    { label: 'Fitness', seed: 'fitness-v' },
    { label: 'Casual', seed: 'casual-v' },
  ],
  Localização: [
    { label: 'Quarto', seed: 'bedroom-v' },
    { label: 'Praia', seed: 'beach-v' },
    { label: 'Apartamento', seed: 'apartment-v' },
    { label: 'Piscina', seed: 'pool-v' },
    { label: 'Academia', seed: 'gym-v' },
    { label: 'Banheiro', seed: 'bathroom-v' },
    { label: 'Natureza', seed: 'nature-v' },
    { label: 'Estúdio', seed: 'studio-v' },
    { label: 'Escritório', seed: 'office-v' },
    { label: 'Cozinha', seed: 'kitchen-v' },
  ],
}

const MOCK_VIDEOS = [
  { seed: 'vid1', thumb: 'https://picsum.photos/seed/vidthumb1/400/280' },
  { seed: 'vid2', thumb: 'https://picsum.photos/seed/vidthumb2/400/280' },
]

const MAX_CHARS = 200

export default function GerarVideo() {
  const { actresses } = useApp()
  const [selectedActress, setSelectedActress] = useState(null)
  const [showActressPicker, setShowActressPicker] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [hotContent, setHotContent] = useState(false)
  const [activeTab, setActiveTab] = useState('Ação')
  const [selectedTags, setSelectedTags] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState([])
  const [likedVideos, setLikedVideos] = useState([])

  const toggleTag = (label) => {
    setSelectedTags((prev) =>
      prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label]
    )
  }

  const clearTags = () => setSelectedTags([])

  const handleGenerate = () => {
    if (!selectedActress) return
    setIsGenerating(true)
    setResults([])
    setTimeout(() => {
      setResults(MOCK_VIDEOS)
      setIsGenerating(false)
    }, 2800)
  }

  const toggleLike = (idx) => {
    setLikedVideos((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  return (
    <div className="flex h-full bg-zinc-950">

      {/* ── Painel esquerdo ── */}
      <div className="w-[580px] shrink-0 flex flex-col border-r border-zinc-800 overflow-y-auto">
        <div className="p-5 space-y-4">

          {/* Header */}
          <div className="flex items-center gap-2">
            <Video size={20} className="text-zinc-400" />
            <h1 className="text-xl font-bold">
              <span className="text-white">Gerar </span>
              <span className="text-pink-500">Vídeo</span>
            </h1>
          </div>

          {/* Character selector + Textarea row */}
          <div className="flex gap-3 items-start">

            {/* Character box */}
            <div className="relative shrink-0">
              <button
                onClick={() => setShowActressPicker((v) => !v)}
                className={`w-40 h-44 flex flex-col items-center justify-center rounded-xl border-2 border-dashed transition-colors ${
                  selectedActress
                    ? 'border-pink-500/50 bg-zinc-900'
                    : 'border-pink-500/40 bg-zinc-900/60 hover:border-pink-500'
                }`}
              >
                {selectedActress ? (
                  <>
                    <img
                      src={selectedActress.avatar}
                      alt={selectedActress.name}
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl px-2 py-2">
                      <p className="text-white text-xs font-semibold text-center truncate">{selectedActress.name}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedActress(null) }}
                      className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-black/60 flex items-center justify-center hover:bg-black/80 transition-colors"
                    >
                      <X size={10} className="text-white" />
                    </button>
                  </>
                ) : (
                  <>
                    <UserCircle size={32} className="text-zinc-500 mb-3" />
                    <span className="text-xs font-semibold text-white bg-pink-600 px-3 py-1.5 rounded-full hover:bg-pink-500 transition-colors">
                      Selecionar Personagem
                    </span>
                  </>
                )}
              </button>

              {showActressPicker && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowActressPicker(false)} />
                  <div className="absolute top-full left-0 mt-1 z-20 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl overflow-hidden w-56 max-h-64 overflow-y-auto">
                    {actresses.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => { setSelectedActress(a); setShowActressPicker(false) }}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-zinc-800 ${selectedActress?.id === a.id ? 'bg-zinc-800' : ''}`}
                      >
                        <img src={a.avatar} alt={a.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
                        <span className="text-sm font-medium text-white">{a.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Textarea */}
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-zinc-400">Descreva o que o personagem está fazendo</span>
                <button
                  onClick={() => setPrompt('')}
                  className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  Limpar
                </button>
              </div>
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value.slice(0, MAX_CHARS))}
                  rows={7}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-pink-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors resize-none"
                  placeholder="Ex: ela dança sensualmente olhando para a câmera..."
                />
                <div className="absolute bottom-2.5 right-3 flex items-center gap-2">
                  <span className="text-[10px] text-zinc-600 tabular-nums">{prompt.length} / {MAX_CHARS}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hot content toggle */}
          <div className="flex items-center gap-2">
            <Flame size={15} className="text-orange-400" />
            <span className="text-sm text-zinc-300 font-medium">Conteúdo Quente</span>
            <button
              onClick={() => setHotContent((v) => !v)}
              className={`relative ml-1 w-10 h-5 rounded-full transition-colors ${hotContent ? 'bg-pink-600' : 'bg-zinc-700'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${hotContent ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* Tags */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold text-white mr-2">Tags:</span>
                {TAG_TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 text-sm font-medium transition-colors relative ${
                      activeTab === tab ? 'text-pink-500' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500 rounded-full" />
                    )}
                  </button>
                ))}
              </div>
              {selectedTags.length > 0 && (
                <button
                  onClick={clearTags}
                  className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  Limpar
                </button>
              )}
            </div>

            {/* Tag grid */}
            <div className="grid grid-cols-5 gap-2">
              {TAGS[activeTab].map((tag) => {
                const isSelected = selectedTags.includes(tag.label)
                return (
                  <button
                    key={tag.label}
                    onClick={() => toggleTag(tag.label)}
                    className={`relative aspect-[3/4] rounded-xl overflow-hidden group transition-all ${
                      isSelected ? 'ring-2 ring-pink-500' : 'ring-1 ring-zinc-800 hover:ring-zinc-600'
                    }`}
                  >
                    <img
                      src={`https://picsum.photos/seed/${tag.seed}/120/160`}
                      alt={tag.label}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 transition-colors ${isSelected ? 'bg-pink-600/30' : 'bg-black/20 group-hover:bg-black/10'}`} />
                    {isSelected && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-pink-600/80 flex items-center justify-center">
                          <X size={10} className="text-white" />
                        </div>
                      </div>
                    )}
                    <div className={`absolute bottom-0 left-0 right-0 px-1.5 py-2 ${isSelected ? 'bg-pink-600' : 'bg-black/60'}`}>
                      <p className="text-white text-[9px] font-semibold text-center leading-tight">{tag.label}</p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Selected tags chips */}
            {selectedTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className="flex items-center gap-1.5 text-xs font-medium text-white bg-zinc-800 border border-zinc-700 hover:border-zinc-500 px-3 py-1.5 rounded-full transition-colors"
                  >
                    {tag}
                    <X size={10} className="text-zinc-400" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Generate button */}
        <div className="mt-auto p-4 border-t border-zinc-800 bg-zinc-950">
          <button
            onClick={handleGenerate}
            disabled={!selectedActress || isGenerating}
            className="w-full py-3.5 bg-gradient-to-r from-pink-600 to-pink-500 text-white rounded-full font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Gerando vídeo...
              </>
            ) : (
              <>
                <Video size={16} />
                Gerar Vídeo
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Painel direito ── */}
      <div className="flex-1 overflow-y-auto p-6">
        <h2 className="text-base font-bold text-white mb-5">Gerados Recentemente</h2>

        {/* Empty state */}
        {!isGenerating && results.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
              <Video size={32} className="text-zinc-600" />
            </div>
            <p className="text-zinc-500 text-sm">Vídeos gerados aparecerão aqui</p>
          </div>
        )}

        {/* Loading */}
        {isGenerating && (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="aspect-video rounded-2xl bg-zinc-900 border border-zinc-800 animate-pulse flex items-center justify-center">
                <Video size={28} className="text-zinc-700" />
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        {!isGenerating && results.length > 0 && (
          <div className="space-y-4">
            {results.map((video, i) => (
              <div key={i} className="relative group rounded-2xl overflow-hidden border border-zinc-800">
                <img
                  src={video.thumb}
                  alt={`Vídeo ${i + 1}`}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center group-hover:bg-black/80 transition-colors">
                    <Play size={22} className="text-white fill-white ml-1" />
                  </div>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => toggleLike(i)}
                    className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-colors"
                  >
                    <Heart size={14} className={likedVideos.includes(i) ? 'text-pink-400 fill-pink-400' : 'text-white'} />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-colors">
                    <Download size={14} className="text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
