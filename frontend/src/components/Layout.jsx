import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Home, Search, Bell, MessageCircle, Images, Wallet, UserCircle, Settings, LogOut, ChevronLeft, ChevronRight, ImagePlus, Video } from 'lucide-react'

export default function Layout({ children }) {
  const { user, logout, unreadCount } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navItems = [
    { path: '/home', label: 'Feed', icon: Home },
    { path: '/busca', label: 'Descobrir', icon: Search },
    { path: '/notificacoes', label: 'Notificações', icon: Bell, badge: unreadCount },
    { path: '/mensagens', label: 'Mensagens', icon: MessageCircle },
    { path: '/minhas-midias', label: 'Galeria', icon: Images },
    { path: '/gerar-imagem', label: 'Gerar Imagem', icon: ImagePlus },
    { path: '/gerar-video', label: 'Gerar Vídeo', icon: Video },
    { path: '/creditos', label: 'Carteira', icon: Wallet, credits: true },
    { path: '/perfil', label: 'Perfil', icon: UserCircle },
  ]

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/')

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar wrapper */}
      <div className="relative shrink-0">

        {/* Toggle button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-full flex items-center justify-center transition-colors text-zinc-400 hover:text-white z-20"
          title={sidebarOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {sidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
        </button>

        <aside
          className={`bg-zinc-950 border-r border-zinc-800 flex flex-col h-full transition-all duration-300 overflow-hidden ${
            sidebarOpen ? 'w-60' : 'w-14'
          }`}
        >
          {/* Logo */}
          <div className={`p-3 border-b border-zinc-800 flex items-center ${sidebarOpen ? 'gap-3' : 'justify-center'}`}>
            <img src="/favicon.svg" alt="Privacy IA" className="w-10 h-10 shrink-0" />
            {sidebarOpen && (
              <span className="text-white font-bold text-base tracking-tight whitespace-nowrap">Privacy IA</span>
            )}
          </div>

          {/* Nav */}
          <nav className="flex-1 p-2 space-y-0.5 mt-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center rounded-xl text-sm transition-colors ${
                  sidebarOpen ? 'gap-3 px-4 py-3' : 'justify-center py-3'
                } ${
                  isActive(item.path)
                    ? 'bg-pink-600/20 text-pink-400'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                }`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <item.icon size={20} className={isActive(item.path) ? 'text-pink-400' : 'text-zinc-400'} />
                {sidebarOpen && <span className="whitespace-nowrap font-medium">{item.label}</span>}
                {sidebarOpen && item.badge > 0 && (
                  <span className="ml-auto bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {item.badge}
                  </span>
                )}
                {sidebarOpen && item.credits && (
                  <span className="ml-auto flex items-center gap-1 bg-zinc-800 text-zinc-300 text-xs font-semibold px-2 py-1 rounded-full">
                    <Wallet size={11} />
                    {user.credits.toLocaleString('pt-BR')}
                  </span>
                )}
                {!sidebarOpen && item.badge > 0 && (
                  <span className="absolute top-0 right-0 w-2 h-2 bg-pink-600 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Settings + user */}
          <div className={`p-2 border-t border-zinc-800 ${!sidebarOpen ? 'flex flex-col items-center gap-2' : ''}`}>
            <Link
              to="/configuracoes/conta"
              className={`flex items-center rounded-lg text-sm transition-colors mb-1 ${
                sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center py-2.5 w-full'
              } ${
                location.pathname.startsWith('/configuracoes')
                  ? 'bg-pink-600/20 text-pink-400'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
              }`}
              title={!sidebarOpen ? 'Configurações' : undefined}
            >
              <Settings size={18} className={location.pathname.startsWith('/configuracoes') ? 'text-pink-400' : 'text-zinc-400'} />
              {sidebarOpen && <span className="whitespace-nowrap">Configurações</span>}
            </Link>

            <div className={`flex items-center px-1 py-2 ${sidebarOpen ? 'gap-3' : 'justify-center'}`}>
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                {user.name[0]}
              </div>
              {sidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate text-white">{user.name}</p>
                  <button onClick={handleLogout} className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300">
                    <LogOut size={11} />
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Main */}
      <main className="flex-1 overflow-hidden bg-zinc-950 flex flex-col">
        <div className="flex-1 overflow-y-auto h-full">
          {children}
        </div>
      </main>
    </div>
  )
}
