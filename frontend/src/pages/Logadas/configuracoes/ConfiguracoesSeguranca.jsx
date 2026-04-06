import { useState } from 'react'
import SettingsLayout from '../../../components/SettingsLayout'

const mockSessions = [
  { id: 1, device: 'Chrome · Windows 11', location: 'São Paulo, SP', lastActive: 'Agora', current: true },
  { id: 2, device: 'Safari · iPhone 14', location: 'São Paulo, SP', lastActive: '2 horas atrás', current: false },
  { id: 3, device: 'Firefox · MacBook', location: 'Rio de Janeiro, RJ', lastActive: '3 dias atrás', current: false },
]

export default function ConfiguracoesSeguranca() {
  const [form, setForm] = useState({ current: '', new: '', confirm: '' })
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [sessions, setSessions] = useState(mockSessions)

  const handleSave = (e) => {
    e.preventDefault()
    setError('')
    if (!form.current || !form.new || !form.confirm) { setError('Preencha todos os campos.'); return }
    if (form.new.length < 6) { setError('Nova senha deve ter ao menos 6 caracteres.'); return }
    if (form.new !== form.confirm) { setError('As senhas não coincidem.'); return }
    setSaved(true)
    setForm({ current: '', new: '', confirm: '' })
    setTimeout(() => setSaved(false), 2000)
  }

  const revokeSession = (id) => setSessions((prev) => prev.filter((s) => s.id !== id))
  const revokeAll = () => setSessions((prev) => prev.filter((s) => s.current))

  const strengthColor = (pwd) => {
    if (!pwd) return ''
    if (pwd.length < 6) return 'bg-red-500'
    if (pwd.length < 10) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <SettingsLayout>
      <div className="space-y-5">
        {/* Change password */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Trocar Senha</h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Senha atual</label>
              <input
                type="password"
                value={form.current}
                onChange={(e) => setForm({ ...form, current: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pink-500"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Nova senha</label>
              <input
                type="password"
                value={form.new}
                onChange={(e) => setForm({ ...form, new: e.target.value })}
                placeholder="Mínimo 6 caracteres"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pink-500"
              />
              {form.new && (
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="flex-1 h-1 bg-zinc-700 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${strengthColor(form.new)}`}
                      style={{ width: `${Math.min(100, (form.new.length / 12) * 100)}%` }} />
                  </div>
                  <span className="text-xs text-zinc-400">
                    {form.new.length < 6 ? 'Fraca' : form.new.length < 10 ? 'Média' : 'Forte'}
                  </span>
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Confirmar nova senha</label>
              <input
                type="password"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pink-500"
              />
              {form.confirm && form.confirm !== form.new && (
                <p className="text-red-400 text-xs mt-1">Senhas não coincidem</p>
              )}
            </div>
            {error && <p className="text-red-400 text-xs">{error}</p>}
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg text-sm font-semibold hover:opacity-90"
              >
                Atualizar senha
              </button>
              {saved && <span className="text-green-400 text-sm">✓ Senha atualizada!</span>}
            </div>
          </form>
        </div>

        {/* Sessions */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Sessões Ativas</h2>
            {sessions.length > 1 && (
              <button
                onClick={revokeAll}
                className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 px-3 py-1.5 rounded-lg"
              >
                Encerrar outras sessões
              </button>
            )}
          </div>
          <div className="space-y-2">
            {sessions.map((s) => (
              <div key={s.id} className={`flex items-center gap-3 p-3 rounded-lg border ${s.current ? 'bg-pink-600/10 border-pink-500/30' : 'bg-zinc-800 border-zinc-700'}`}>
                <span className="text-xl">{s.device.includes('iPhone') ? '📱' : '💻'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white">{s.device}</p>
                  <p className="text-xs text-zinc-400">{s.location} · {s.lastActive}</p>
                </div>
                {s.current ? (
                  <span className="text-xs text-green-400 font-medium">Esta sessão</span>
                ) : (
                  <button
                    onClick={() => revokeSession(s.id)}
                    className="text-xs text-red-400 hover:text-red-300"
                  >
                    Encerrar
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SettingsLayout>
  )
}
