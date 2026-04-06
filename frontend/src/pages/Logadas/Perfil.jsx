import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import {
  MessageCircle, Users, Wallet, Bookmark, Settings, HelpCircle, LogOut,
  Crown, Images, Mail, ChevronRight, Edit3,
} from 'lucide-react'

export default function Perfil() {
  const { user, actresses, logout } = useApp()
  const navigate = useNavigate()

  const unlockedActresses = actresses.filter((a) => a.isUnlocked)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const menuItems = [
    { icon: MessageCircle, label: 'Chat', desc: 'Converse com creators agora', to: '/mensagens', color: 'text-pink-400', bg: 'bg-pink-500/15' },
    { icon: Users, label: 'Assinaturas', desc: 'Veja os creators que você assina', to: '/assinaturas', color: 'text-violet-400', bg: 'bg-violet-500/15' },
    { icon: Wallet, label: 'Carteira', desc: 'Gerencie saldo e pagamentos', to: '/creditos', color: 'text-emerald-400', bg: 'bg-emerald-500/15' },
    { icon: Bookmark, label: 'Atividades', desc: 'Suas mídias favoritas salvas', to: '/minhas-midias', color: 'text-cyan-400', bg: 'bg-cyan-500/15' },
    { icon: Settings, label: 'Definições', desc: 'Personalize sua experiência', to: '/configuracoes/conta', color: 'text-zinc-400', bg: 'bg-zinc-500/15' },
    { icon: HelpCircle, label: 'Ajuda', desc: 'Suporte e dúvidas', to: null, color: 'text-zinc-400', bg: 'bg-zinc-500/15' },
  ]

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-5">
      {/* User card */}
      <div className="relative overflow-hidden bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-pink-500/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-rose-500/6 rounded-full blur-2xl" />

        <div className="relative flex items-center gap-4">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-2xl font-bold text-white shrink-0 shadow-lg shadow-pink-500/20">
            {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-white">{user.name}</h1>
            <p className="text-sm text-zinc-500 flex items-center gap-1.5 mt-0.5">
              <Mail size={13} />
              {user.email}
            </p>
          </div>

          {/* Edit */}
          <Link
            to="/configuracoes/conta"
            className="w-9 h-9 rounded-xl bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center transition-colors shrink-0"
          >
            <Edit3 size={15} className="text-zinc-400" />
          </Link>
        </div>

        {/* Mini stats */}
        <div className="relative grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-zinc-800">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Wallet size={13} className="text-pink-400" />
              <span className="text-white font-bold text-lg leading-none">{user.credits.toLocaleString('pt-BR')}</span>
            </div>
            <p className="text-xs text-zinc-500">créditos</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Crown size={13} className="text-violet-400" />
              <span className="text-white font-bold text-lg leading-none">{unlockedActresses.length}</span>
            </div>
            <p className="text-xs text-zinc-500">assinaturas</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Images size={13} className="text-cyan-400" />
              <span className="text-white font-bold text-lg leading-none">{actresses.length}</span>
            </div>
            <p className="text-xs text-zinc-500">mídias</p>
          </div>
        </div>
      </div>

      {/* Menu section */}
      <div>
        <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 px-1">Área do Assinante</h2>
        <div className="space-y-2">
          {menuItems.map((item) => {
            const content = (
              <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3.5 hover:bg-zinc-800/80 transition-colors">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.bg}`}>
                  <item.icon size={18} className={item.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                  <p className="text-xs text-zinc-500">{item.desc}</p>
                </div>
                <ChevronRight size={16} className="text-zinc-600 shrink-0" />
              </div>
            )

            return item.to ? (
              <Link key={item.label} to={item.to}>
                {content}
              </Link>
            ) : (
              <div key={item.label} className="cursor-pointer">
                {content}
              </div>
            )
          })}
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 hover:bg-red-950/30 hover:border-red-500/20 transition-colors text-left"
      >
        <div className="flex items-center gap-2.5">
          <LogOut size={18} className="text-red-400 shrink-0" />
          <div>
            <p className="text-sm font-bold text-red-400">Sair</p>
            <p className="text-xs text-zinc-500">Sair da plataforma</p>
          </div>
        </div>
      </button>
    </div>
  )
}
