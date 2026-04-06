import { useState } from 'react'
import SettingsLayout from '../../../components/SettingsLayout'
import { Camera, MessageCircle, Clapperboard, CircleCheck, Coins, Clock, Gift } from 'lucide-react'

export default function ConfiguracoesNotificacoes() {
  const [prefs, setPrefs] = useState({
    newContent: true,
    chat: true,
    liveAction: true,
    lowCredits: true,
    expiring: true,
    promos: false,
    contentReady: true,
  })
  const [saved, setSaved] = useState(false)

  const toggle = (key) => setPrefs((prev) => ({ ...prev, [key]: !prev[key] }))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const Toggle = ({ value, onChange }) => (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-pink-500' : 'bg-zinc-600'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${value ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  )

  const items = [
    { key: 'newContent', Icon: Camera, color: 'text-pink-400 bg-pink-500/15', label: 'Novo conteúdo', desc: 'Quando uma atriz que você assina publica nova foto ou vídeo' },
    { key: 'chat', Icon: MessageCircle, color: 'text-violet-400 bg-violet-500/15', label: 'Resposta no chat', desc: 'Quando a IA da atriz responde no chat' },
    { key: 'liveAction', Icon: Clapperboard, color: 'text-orange-400 bg-orange-500/15', label: 'Novo Live Action', desc: 'Quando um novo live action fica disponível' },
    { key: 'contentReady', Icon: CircleCheck, color: 'text-emerald-400 bg-emerald-500/15', label: 'Conteúdo pronto', desc: 'Quando seu áudio, foto ou vídeo solicitado estiver pronto' },
    { key: 'lowCredits', Icon: Coins, color: 'text-yellow-400 bg-yellow-500/15', label: 'Crédito baixo', desc: 'Quando seu saldo de créditos estiver quase esgotado' },
    { key: 'expiring', Icon: Clock, color: 'text-red-400 bg-red-500/15', label: 'Acesso expirando', desc: 'Quando o período de acesso a uma atriz estiver próximo do vencimento' },
    { key: 'promos', Icon: Gift, color: 'text-cyan-400 bg-cyan-500/15', label: 'Promoções', desc: 'Ofertas, pacotes promocionais e novidades da plataforma' },
  ]

  return (
    <SettingsLayout>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h2 className="text-white font-semibold mb-4">Preferências de Notificações</h2>
        <p className="text-zinc-400 text-sm mb-5">Escolha quais notificações deseja receber.</p>

        <div className="space-y-1">
          {items.map(({ key, Icon, color, label, desc }) => (
            <div key={key} className="flex items-center justify-between gap-4 py-3.5 border-b border-zinc-800 last:border-0">
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{label}</p>
                  <p className="text-zinc-500 text-xs mt-0.5">{desc}</p>
                </div>
              </div>
              <Toggle value={prefs[key]} onChange={() => toggle(key)} />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-5">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Salvar preferências
          </button>
          {saved && <span className="text-green-400 text-sm">✓ Salvo!</span>}
        </div>
      </div>
    </SettingsLayout>
  )
}
