import { useState } from 'react'
import SettingsLayout from '../../../components/SettingsLayout'

export default function ConfiguracoesPrivacidade() {
  const [prefs, setPrefs] = useState({
    analytics: true,
    marketing: false,
    thirdParty: false,
    dataExport: false,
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

  return (
    <SettingsLayout>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h2 className="text-white font-semibold mb-4">Preferências de Privacidade</h2>
        <p className="text-zinc-400 text-sm mb-5">Controle como seus dados são utilizados na plataforma.</p>

        <div className="space-y-4">
          {[
            {
              key: 'analytics',
              title: 'Análises de uso',
              desc: 'Permite que coletemos dados anônimos de uso para melhorar a plataforma.',
            },
            {
              key: 'marketing',
              title: 'Comunicações de marketing',
              desc: 'Receber e-mails promocionais, ofertas e novidades sobre a plataforma.',
            },
            {
              key: 'thirdParty',
              title: 'Compartilhamento com terceiros',
              desc: 'Permitir o compartilhamento de dados não identificados com parceiros.',
            },
          ].map(({ key, title, desc }) => (
            <div key={key} className="flex items-start justify-between gap-4 py-3 border-b border-zinc-800 last:border-0">
              <div>
                <p className="text-white text-sm font-medium">{title}</p>
                <p className="text-zinc-400 text-xs mt-0.5">{desc}</p>
              </div>
              <Toggle value={prefs[key]} onChange={() => toggle(key)} />
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-zinc-800">
          <h3 className="text-white text-sm font-semibold mb-3">Seus dados</h3>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-lg text-xs font-medium hover:bg-zinc-700 transition-colors">
              Solicitar exportação de dados
            </button>
            <button className="px-4 py-2 bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-lg text-xs font-medium hover:bg-zinc-700 transition-colors">
              Ver política de privacidade
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-5">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold hover:opacity-90"
          >
            Salvar preferências
          </button>
          {saved && <span className="text-green-400 text-sm">✓ Salvo!</span>}
        </div>
      </div>
    </SettingsLayout>
  )
}
