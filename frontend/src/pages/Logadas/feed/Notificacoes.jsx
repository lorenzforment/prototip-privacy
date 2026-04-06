import { useState } from 'react'
import { useApp } from '../../../context/AppContext'
import { Link } from 'react-router-dom'
import {
  Trash2, CheckCheck, BellOff, Bell,
  Camera, MessageCircle, Clapperboard, CircleCheck, Coins, Clock, Gift,
} from 'lucide-react'

const TYPE_FILTERS = [
  { id: 'tudo', label: 'Tudo' },
  { id: 'conteudo', label: 'Conteúdo', types: ['content', 'live', 'ready'] },
  { id: 'chat', label: 'Chat', types: ['chat'] },
  { id: 'sistema', label: 'Sistema', types: ['credits', 'expiring', 'promo'] },
]

const TYPE_ICON = {
  content: { Icon: Camera, color: 'text-pink-400', bg: 'bg-pink-500/15' },
  chat: { Icon: MessageCircle, color: 'text-violet-400', bg: 'bg-violet-500/15' },
  live: { Icon: Clapperboard, color: 'text-orange-400', bg: 'bg-orange-500/15' },
  ready: { Icon: CircleCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/15' },
  credits: { Icon: Coins, color: 'text-yellow-400', bg: 'bg-yellow-500/15' },
  expiring: { Icon: Clock, color: 'text-red-400', bg: 'bg-red-500/15' },
  promo: { Icon: Gift, color: 'text-cyan-400', bg: 'bg-cyan-500/15' },
}

const TYPE_BORDER = {
  content: 'border-l-pink-500',
  chat: 'border-l-violet-500',
  live: 'border-l-orange-500',
  ready: 'border-l-emerald-500',
  credits: 'border-l-yellow-500',
  expiring: 'border-l-red-500',
  promo: 'border-l-cyan-500',
}

const TYPE_BG_UNREAD = {
  content: 'bg-pink-500/5',
  chat: 'bg-violet-500/5',
  live: 'bg-orange-500/5',
  ready: 'bg-emerald-500/5',
  credits: 'bg-yellow-500/5',
  expiring: 'bg-red-500/5',
  promo: 'bg-cyan-500/5',
}

function formatRelativeTime(timestamp) {
  const now = Date.now()
  const diff = now - new Date(timestamp).getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'Agora'
  if (minutes < 60) return `${minutes} min atrás`
  if (hours < 24) return `${hours}h atrás`
  if (days === 1) return 'Ontem'
  if (days < 7) return `${days} dias atrás`
  return new Date(timestamp).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

function getTimeGroup(timestamp) {
  const now = new Date()
  const date = new Date(timestamp)
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterdayStart = new Date(todayStart - 86400000)
  const weekStart = new Date(todayStart - 6 * 86400000)

  if (date >= todayStart) return 'Hoje'
  if (date >= yesterdayStart) return 'Ontem'
  if (date >= weekStart) return 'Esta semana'
  return 'Anteriores'
}

function groupNotifications(notifications) {
  const groups = []
  const order = ['Hoje', 'Ontem', 'Esta semana', 'Anteriores']

  for (const label of order) {
    const items = notifications.filter((n) => getTimeGroup(n.timestamp) === label)
    if (items.length > 0) groups.push({ label, items })
  }
  return groups
}

function NotificationIcon({ type, actressAvatar, actress }) {
  const iconConfig = TYPE_ICON[type] || { Icon: Bell, color: 'text-zinc-400', bg: 'bg-zinc-800' }
  const { Icon, color, bg } = iconConfig

  if (actressAvatar) {
    return (
      <div className="relative">
        <img
          src={actressAvatar}
          alt={actress}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-zinc-800"
        />
        <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border border-zinc-800 ${bg}`}>
          <Icon size={11} className={color} />
        </span>
      </div>
    )
  }

  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bg}`}>
      <Icon size={18} className={color} />
    </div>
  )
}

export default function Notificacoes() {
  const { notifications, markNotificationRead, markAllNotificationsRead, deleteNotification, clearAllNotifications } = useApp()
  const [readFilter, setReadFilter] = useState('tudo')
  const [typeFilter, setTypeFilter] = useState('tudo')
  const [deletingId, setDeletingId] = useState(null)

  const unread = notifications.filter((n) => !n.read).length

  let filtered = notifications
  if (readFilter === 'nao-lidas') filtered = filtered.filter((n) => !n.read)
  if (typeFilter !== 'tudo') {
    const allowed = TYPE_FILTERS.find((f) => f.id === typeFilter)?.types || []
    filtered = filtered.filter((n) => allowed.includes(n.type))
  }

  filtered = [...filtered].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  const groups = groupNotifications(filtered)

  const handleDelete = (e, id) => {
    e.stopPropagation()
    setDeletingId(id)
    setTimeout(() => {
      deleteNotification(id)
      setDeletingId(null)
    }, 200)
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <Bell size={22} className="text-pink-400" />
            Notificações
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            {unread > 0 ? (
              <span>
                <span className="text-pink-400 font-semibold">{unread}</span> não lida{unread !== 1 ? 's' : ''}
              </span>
            ) : (
              'Todas lidas'
            )}
          </p>
        </div>
        <div className="flex gap-2">
          {unread > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="flex items-center gap-1.5 text-xs text-pink-400 hover:text-pink-300 border border-pink-500/30 px-3 py-2 rounded-lg hover:bg-pink-500/10 transition-all"
              title="Marcar todas como lidas"
            >
              <CheckCheck size={14} />
              <span className="hidden sm:inline">Marcar lidas</span>
            </button>
          )}
          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-red-400 border border-zinc-700 px-3 py-2 rounded-lg hover:border-red-500/30 hover:bg-red-500/10 transition-all"
              title="Limpar todas"
            >
              <Trash2 size={14} />
              <span className="hidden sm:inline">Limpar</span>
            </button>
          )}
        </div>
      </div>

      {/* Filtro de leitura */}
      <div className="flex gap-2 mb-3">
        {[
          { id: 'tudo', label: 'Tudo' },
          { id: 'nao-lidas', label: 'Não Lidas' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setReadFilter(f.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              readFilter === f.id
                ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/20'
                : 'text-zinc-500 border border-zinc-800 hover:border-zinc-600 hover:text-zinc-300'
            }`}
          >
            {f.label}
            {f.id === 'nao-lidas' && unread > 0 && (
              <span
                className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                  readFilter === f.id ? 'bg-white/20 text-white' : 'bg-pink-500/20 text-pink-400'
                }`}
              >
                {unread}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Filtro por tipo */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {TYPE_FILTERS.map((f) => {
          const count =
            f.id === 'tudo'
              ? filtered.length
              : notifications.filter((n) => f.types?.includes(n.type)).length
          return (
            <button
              key={f.id}
              onClick={() => setTypeFilter(f.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                typeFilter === f.id
                  ? 'bg-zinc-800 text-white border border-zinc-600'
                  : 'text-zinc-600 border border-zinc-800/50 hover:text-zinc-400 hover:border-zinc-700'
              }`}
            >
              {f.label}
              {count > 0 && (
                <span className="ml-1 text-zinc-500">{count}</span>
              )}
            </button>
          )
        })}
      </div>

      {/* Lista agrupada */}
      {groups.length > 0 ? (
        <div className="space-y-6">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="text-xs font-semibold text-zinc-600 uppercase tracking-wider mb-3 px-1">
                {group.label}
              </h3>
              <div className="space-y-2">
                {group.items.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => !n.read && markNotificationRead(n.id)}
                    className={`group flex items-start gap-3.5 p-4 rounded-xl border-l-[3px] border border-t border-r border-b cursor-pointer transition-all duration-200 ${
                      deletingId === n.id ? 'opacity-0 scale-95 -translate-x-4' : 'opacity-100'
                    } ${TYPE_BORDER[n.type] || 'border-l-zinc-600'} ${
                      !n.read
                        ? `${TYPE_BG_UNREAD[n.type] || 'bg-zinc-900'} border-zinc-800 hover:border-zinc-700`
                        : 'bg-zinc-950/50 border-zinc-800/60 hover:bg-zinc-900/50'
                    }`}
                  >
                    {/* Ícone ou avatar */}
                    <div className="shrink-0 mt-0.5">
                      <NotificationIcon
                        type={n.type}
                        actressAvatar={n.actressAvatar}
                        actress={n.actress}
                      />
                    </div>

                    {/* Conteúdo */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm leading-relaxed ${!n.read ? 'text-white font-medium' : 'text-zinc-400'}`}>
                        {n.text}
                      </p>
                      <p className="text-xs text-zinc-600 mt-1">{formatRelativeTime(n.timestamp)}</p>
                    </div>

                    {/* Ações */}
                    <div className="flex items-center gap-2 shrink-0">
                      {!n.read && (
                        <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-pulse" />
                      )}
                      {n.link && (
                        <Link
                          to={n.link}
                          onClick={(e) => {
                            e.stopPropagation()
                            markNotificationRead(n.id)
                          }}
                          className="text-xs text-pink-400 hover:text-pink-300 font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          Ver &rarr;
                        </Link>
                      )}
                      <button
                        onClick={(e) => handleDelete(e, n.id)}
                        className="p-1 text-zinc-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded-md hover:bg-red-500/10"
                        title="Excluir notificação"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4">
            <BellOff size={28} className="text-zinc-700" />
          </div>
          <p className="text-zinc-500 font-medium">
            {readFilter === 'nao-lidas'
              ? 'Nenhuma notificação não lida'
              : typeFilter !== 'tudo'
                ? 'Nenhuma notificação neste filtro'
                : 'Nenhuma notificação ainda'}
          </p>
          <p className="text-zinc-700 text-sm mt-1">
            {readFilter === 'nao-lidas'
              ? 'Você está em dia!'
              : 'Suas notificações aparecerão aqui'}
          </p>
        </div>
      )}
    </div>
  )
}
