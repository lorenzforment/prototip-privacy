import { useState } from 'react'
import { useApp } from '../../../context/AppContext'
import SettingsLayout from '../../../components/SettingsLayout'
import Modal from '../../../components/Modal'
import { UserCircle, Mail, Shield, Check, AlertTriangle, Trash2 } from 'lucide-react'

export default function Configuracoes() {
  const { user, setUser, logout } = useApp()
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [saved, setSaved] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState('')

  const handleSave = (e) => {
    e.preventDefault()
    setUser((prev) => ({ ...prev, name, email }))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <SettingsLayout>
      <div className="space-y-5">
        {/* Account data */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-center gap-2.5 mb-5">
            <UserCircle size={18} className="text-zinc-400" />
            <h2 className="text-white font-semibold">Dados da Conta</h2>
          </div>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs text-zinc-400 mb-1.5">
                <UserCircle size={12} />
                Nome completo
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-pink-500 transition-colors"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-xs text-zinc-400 mb-1.5">
                <Mail size={12} />
                E-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-pink-500 transition-colors"
              />
              <p className="text-xs text-zinc-500 mt-1.5">Uma confirmação será enviada ao novo e-mail.</p>
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-xs text-zinc-400 mb-1.5">
                <Shield size={12} />
                CPF
              </label>
              <input
                type="text"
                value={user.cpf}
                disabled
                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-xl px-4 py-2.5 text-zinc-500 text-sm cursor-not-allowed"
              />
              <p className="text-xs text-zinc-600 mt-1.5">O CPF não pode ser alterado após o cadastro.</p>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-pink-500/20"
              >
                Salvar alterações
              </button>
              {saved && (
                <span className="flex items-center gap-1.5 text-emerald-400 text-sm">
                  <Check size={14} />
                  Salvo!
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Delete account */}
        <div className="bg-zinc-900 border border-red-500/20 rounded-xl p-5">
          <div className="flex items-center gap-2.5 mb-2">
            <Trash2 size={16} className="text-red-400" />
            <h2 className="text-red-400 font-semibold">Excluir conta</h2>
          </div>
          <p className="text-zinc-400 text-sm mb-4">
            A exclusão é permanente. Todo o conteúdo, créditos e histórico serão perdidos e não podem ser recuperados.
          </p>
          <button
            onClick={() => setShowDelete(true)}
            className="px-5 py-2.5 bg-red-600/20 border border-red-500/40 text-red-400 rounded-xl text-sm font-semibold hover:bg-red-600/30 transition-colors"
          >
            Excluir minha conta
          </button>
        </div>
      </div>

      {showDelete && (
        <Modal title="Excluir conta" onClose={() => { setShowDelete(false); setDeleteConfirm('') }}>
          <div className="text-center mb-4">
            <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center mx-auto mb-3">
              <AlertTriangle size={22} className="text-red-400" />
            </div>
            <p className="text-white font-semibold">Tem certeza?</p>
            <p className="text-zinc-400 text-sm mt-1">
              Todos os seus créditos ({user.credits.toLocaleString('pt-BR')} cr), conteúdos e histórico serão perdidos permanentemente.
            </p>
          </div>
          <div className="mb-4">
            <label className="block text-xs text-zinc-400 mb-1.5">Digite "EXCLUIR" para confirmar</label>
            <input
              type="text"
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-red-500 transition-colors"
              placeholder="EXCLUIR"
            />
          </div>
          <button
            onClick={() => deleteConfirm === 'EXCLUIR' && logout()}
            disabled={deleteConfirm !== 'EXCLUIR'}
            className="w-full py-3 bg-red-600 text-white rounded-xl font-semibold text-sm disabled:opacity-40 hover:bg-red-700 transition-colors"
          >
            Excluir conta permanentemente
          </button>
        </Modal>
      )}
    </SettingsLayout>
  )
}
