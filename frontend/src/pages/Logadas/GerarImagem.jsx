import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { ImagePlus, ChevronDown, Sparkles, RotateCcw, Heart, Download, X } from 'lucide-react'

const SUGGESTION_TABS = ['Outfit', 'Ação', 'Pose', 'Acessórios', 'Cena']

const SUGGESTIONS = {
  Outfit: [
    { label: 'Biquíni', seed: 'bikini-sug' },
    { label: 'Saia', seed: 'skirt-sug' },
    { label: 'Lingerie', seed: 'lingerie-sug' },
    { label: 'Cropped', seed: 'crop-sug' },
    { label: 'Couro', seed: 'leather-sug' },
    { label: 'Mini-saia', seed: 'miniskirt-sug' },
    { label: 'Vestido', seed: 'satin-sug' },
    { label: 'Jeans', seed: 'jeans-sug' },
  ],
  Ação: [
    { label: 'Dançando', seed: 'dance-sug' },
    { label: 'Posando', seed: 'pose-sug' },
    { label: 'Sorrindo', seed: 'smile-sug' },
    { label: 'Olhando', seed: 'look-sug' },
    { label: 'Deitada', seed: 'lie-sug' },
    { label: 'Sentada', seed: 'sit-sug' },
  ],
  Pose: [
    { label: 'Frontal', seed: 'front-sug' },
    { label: 'De costas', seed: 'back-sug' },
    { label: 'Perfil', seed: 'side-sug' },
    { label: 'De baixo', seed: 'low-sug' },
    { label: 'Close', seed: 'close-sug' },
    { label: 'Corpo todo', seed: 'full-sug' },
  ],
  Acessórios: [
    { label: 'Óculos', seed: 'glasses-sug' },
    { label: 'Colar', seed: 'necklace-sug' },
    { label: 'Chapéu', seed: 'hat-sug' },
    { label: 'Luvas', seed: 'gloves-sug' },
    { label: 'Meias', seed: 'socks-sug' },
    { label: 'Salto alto', seed: 'heels-sug' },
  ],
  Cena: [
    { label: 'Quarto', seed: 'bedroom-sug' },
    { label: 'Praia', seed: 'beach-sug' },
    { label: 'Banheiro', seed: 'bath-sug' },
    { label: 'Piscina', seed: 'pool-sug' },
    { label: 'Natureza', seed: 'nature-sug' },
    { label: 'Estúdio', seed: 'studio-sug' },
  ],
}

const IMAGE_COUNTS = [
  { value: 1, premium: false },
  { value: 4, premium: false },
  { value: 16, premium: true },
  { value: 32, premium: true },
  { value: 64, premium: true },
]

const MOCK_RESULTS = [
  'https://picsum.photos/seed/gen1/400/500',
  'https://picsum.photos/seed/gen2/400/500',
  'https://picsum.photos/seed/gen3/400/500',
  'https://picsum.photos/seed/gen4/400/500',
]

export default function GerarImagem() {
  const { actresses } = useApp()
  const [selectedActress, setSelectedActress] = useState(actresses[0] || null)
  const [showActressPicker, setShowActressPicker] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [activeTab, setActiveTab] = useState('Outfit')
  const [selectedSuggestions, setSelectedSuggestions] = useState([])
  const [imageCount, setImageCount] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState([])
  const [likedImages, setLikedImages] = useState([])

  const toggleSuggestion = (label) => {
    setSelectedSuggestions((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    )
  }

  const handleGenerate = () => {
    if (!selectedActress) return
    setIsGenerating(true)
    setResults([])
    setTimeout(() => {
      setResults(MOCK_RESULTS.slice(0, Math.min(imageCount, 4)))
      setIsGenerating(false)
    }, 2200)
  }

  const toggleLike = (idx) => {
    setLikedImages((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  return (
    <div className="flex h-full bg-zinc-950">

      {/* ── Painel esquerdo ── */}
      <div className="w-[520px] shrink-0 flex flex-col border-r border-zinc-800 overflow-y-auto">
        <div className="p-6 space-y-5">

          {/* Header */}
          <div className="flex items-center gap-2">
            <ImagePlus size={20} className="text-pink-400" />
            <h1 className="text-xl font-bold text-white">Gerar Imagem</h1>
          </div>

          {/* Actress selector */}
          <div className="relative">
            <button
              onClick={() => setShowActressPicker((v) => !v)}
              className="w-full flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl p-3 transition-colors text-left"
            >
              {selectedActress ? (
                <>
                  <div className="relative shrink-0">
                    <img
                      src={selectedActress.avatar}
                      alt={selectedActress.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                    <span className="absolute top-1 left-1 text-[9px] font-bold bg-indigo-600 text-white px-1.5 py-0.5 rounded-full">V2</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm">{selectedActress.name}</p>
                    <p className="text-zinc-500 text-xs mt-0.5 truncate">Modelo selecionado</p>
                  </div>
                </>
              ) : (
                <p className="text-zinc-500 text-sm">Selecionar modelo</p>
              )}
              <ChevronDown size={16} className="text-zinc-400 shrink-0" />
            </button>

            {showActressPicker && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowActressPicker(false)} />
                <div className="absolute top-full left-0 right-0 mt-1 z-20 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl overflow-hidden max-h-64 overflow-y-auto">
                  {actresses.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => { setSelectedActress(a); setShowActressPicker(false) }}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-zinc-800 ${selectedActress?.id === a.id ? 'bg-zinc-800' : ''}`}
                    >
                      <img src={a.avatar} alt={a.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
                      <span className="text-sm font-medium text-white">{a.name}</span>
                      {a.isUnlocked && (
                        <span className="ml-auto text-[10px] bg-pink-600/20 text-pink-400 px-2 py-0.5 rounded-full">Desbloqueada</span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Prompt textarea */}
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Descreva como você quer a imagem... ex: posando na praia ao pôr do sol, usando lingerie vermelha"
              rows={4}
              className="w-full bg-zinc-900 border border-zinc-800 focus:border-pink-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors resize-none pr-12"
            />
            <button
              onClick={() => setPrompt('')}
              className="absolute bottom-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors text-zinc-400 hover:text-white"
              title="Limpar"
            >
              <RotateCcw size={13} />
            </button>
          </div>

          {/* Suggestions */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-semibold text-white">Sugestões</span>
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                {SUGGESTION_TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      activeTab === tab
                        ? 'bg-pink-600 text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {SUGGESTIONS[activeTab].map((sug) => {
                const isSelected = selectedSuggestions.includes(sug.label)
                return (
                  <button
                    key={sug.label}
                    onClick={() => toggleSuggestion(sug.label)}
                    className={`shrink-0 flex flex-col items-center gap-1.5 group`}
                  >
                    <div className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      isSelected ? 'border-pink-500 scale-105' : 'border-zinc-800 hover:border-zinc-600'
                    }`}>
                      <img
                        src={`https://picsum.photos/seed/${sug.seed}/80/100`}
                        alt={sug.label}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 transition-colors ${isSelected ? 'bg-pink-500/20' : 'bg-black/20'}`} />
                      {isSelected && (
                        <div className="absolute top-1 right-1 w-4 h-4 bg-pink-500 rounded-full flex items-center justify-center">
                          <X size={8} className="text-white" />
                        </div>
                      )}
                    </div>
                    <span className={`text-[10px] font-medium ${isSelected ? 'text-pink-400' : 'text-zinc-400'}`}>
                      {sug.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Number of images */}
          <div>
            <p className="text-sm font-semibold text-white mb-3">Número de imagens</p>
            <div className="flex items-center gap-2">
              {IMAGE_COUNTS.map(({ value, premium }) => (
                <button
                  key={value}
                  onClick={() => setImageCount(value)}
                  className={`flex-1 flex flex-col items-center justify-center py-2.5 rounded-xl border-2 transition-all ${
                    imageCount === value
                      ? 'border-pink-500 bg-pink-600/10'
                      : 'border-zinc-800 bg-zinc-900 hover:border-zinc-600'
                  }`}
                >
                  <span className={`text-sm font-bold ${imageCount === value ? 'text-white' : 'text-zinc-300'}`}>
                    {value}
                  </span>
                  {premium && (
                    <Heart size={10} className={`mt-0.5 ${imageCount === value ? 'text-pink-400 fill-pink-400' : 'text-pink-500'}`} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Generate button */}
        <div className="mt-auto p-4 border-t border-zinc-800 bg-zinc-950">
          <button
            onClick={handleGenerate}
            disabled={!selectedActress || isGenerating}
            className="w-full py-3.5 bg-gradient-to-r from-violet-600 via-pink-500 to-rose-500 text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Gerando...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Gerar Imagem
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Painel direito ── */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-5">
          <h2 className="text-base font-bold text-white">Imagens Geradas</h2>
          <p className="text-zinc-500 text-sm mt-1">
            Suas imagens aparecem aqui. Você pode sair da página enquanto elas ainda estão carregando.
          </p>
        </div>

        {/* Empty state */}
        {!isGenerating && results.length === 0 && (
          <div className="flex flex-col items-center justify-center h-72 text-center">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
              <ImagePlus size={28} className="text-zinc-600" />
            </div>
            <p className="text-zinc-500 text-sm">Nenhuma imagem gerada ainda.</p>
            <p className="text-zinc-600 text-xs mt-1">Configure e clique em "Gerar Imagem"</p>
          </div>
        )}

        {/* Loading state */}
        {isGenerating && (
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: Math.min(imageCount, 4) }).map((_, i) => (
              <div key={i} className="aspect-[3/4] rounded-2xl bg-zinc-900 border border-zinc-800 animate-pulse flex items-center justify-center">
                <Sparkles size={24} className="text-zinc-700" />
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        {!isGenerating && results.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            {results.map((src, i) => (
              <div key={i} className="relative group rounded-2xl overflow-hidden border border-zinc-800 aspect-[3/4]">
                <img
                  src={src}
                  alt={`Resultado ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => toggleLike(i)}
                    className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-colors"
                  >
                    <Heart size={14} className={likedImages.includes(i) ? 'text-pink-400 fill-pink-400' : 'text-white'} />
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
