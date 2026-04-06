import { Link, useLocation } from 'react-router-dom'
import { UserCircle, Lock, Bell, Shield } from 'lucide-react'

const tabs = [
  { path: '/configuracoes/conta', label: 'Minha Conta', icon: UserCircle },
  { path: '/configuracoes/seguranca', label: 'Segurança', icon: Lock },
  { path: '/configuracoes/notificacoes', label: 'Notificações', icon: Bell },
  { path: '/configuracoes/privacidade', label: 'Privacidade', icon: Shield },
]

export default function SettingsLayout({ children }) {
  const location = useLocation()

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-xl font-bold text-white mb-6">Configurações</h1>
      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <nav className="w-52 shrink-0">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            {tabs.map((tab) => {
              const active = location.pathname === tab.path
              return (
                <Link
                  key={tab.path}
                  to={tab.path}
                  className={`flex items-center gap-3 px-4 py-3 text-sm border-b border-zinc-800 last:border-0 transition-colors ${
                    active
                      ? 'bg-pink-600/20 text-pink-400'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  <tab.icon size={16} className={active ? 'text-pink-400' : 'text-zinc-500'} />
                  <span>{tab.label}</span>
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Content */}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  )
}
