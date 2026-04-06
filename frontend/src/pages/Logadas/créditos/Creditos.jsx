import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'
import {
  Wallet, Plus, CreditCard, QrCode, ArrowUpRight, ArrowDownRight,
  ShoppingCart, Unlock, Mic, Camera, Video, Clapperboard, ChevronRight,
} from 'lucide-react'

const typeIcon = (type) => {
  if (type.includes('Compra')) return { Icon: ShoppingCart, color: 'text-emerald-400', bg: 'bg-emerald-500/15' }
  if (type.includes('Desbloqueio')) return { Icon: Unlock, color: 'text-violet-400', bg: 'bg-violet-500/15' }
  if (type.includes('Áudio')) return { Icon: Mic, color: 'text-cyan-400', bg: 'bg-cyan-500/15' }
  if (type.includes('Foto')) return { Icon: Camera, color: 'text-pink-400', bg: 'bg-pink-500/15' }
  if (type.includes('Vídeo') || type.includes('Expansão')) return { Icon: Video, color: 'text-orange-400', bg: 'bg-orange-500/15' }
  if (type.includes('Live')) return { Icon: Clapperboard, color: 'text-yellow-400', bg: 'bg-yellow-500/15' }
  return { Icon: CreditCard, color: 'text-zinc-400', bg: 'bg-zinc-500/15' }
}

export default function Creditos() {
  const { user, creditHistory } = useApp()
  const [showCardModal, setShowCardModal] = useState(false)
  const recentHistory = creditHistory.slice(0, 5)

  const totalSpent = Math.abs(creditHistory.filter((h) => h.credits < 0).reduce((a, h) => a + h.credits, 0))
  const totalBought = creditHistory.filter((h) => h.credits > 0).reduce((a, h) => a + h.credits, 0)

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      {/* Balance + stats row */}
      <div className="grid grid-cols-3 gap-3">
        {/* Balance - takes 2 cols */}
        <div className="col-span-2 relative overflow-hidden bg-gradient-to-br from-pink-950/60 via-zinc-900 to-rose-950/40 border border-pink-500/20 rounded-2xl p-5">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-pink-500/8 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Wallet size={16} className="text-pink-400" />
              <p className="text-zinc-400 text-sm">Saldo disponível</p>
            </div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-white text-4xl font-bold tracking-tight">
                {user.credits > 0 ? user.credits.toLocaleString('pt-BR') : '–'}
              </span>
              <span className="text-zinc-500 text-base font-medium">cr</span>
            </div>
            <Link
              to="/creditos/comprar"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-pink-500/20"
            >
              <Plus size={15} />
              Recarregar
            </Link>
          </div>
        </div>

        {/* Mini stats column */}
        <div className="flex flex-col gap-3">
          <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-center">
            <ArrowDownRight size={15} className="text-emerald-400 mb-1.5" />
            <p className="text-white font-bold text-lg leading-none">{totalBought.toLocaleString('pt-BR')}</p>
            <p className="text-xs text-zinc-500 mt-1">comprados</p>
          </div>
          <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-center">
            <ArrowUpRight size={15} className="text-red-400 mb-1.5" />
            <p className="text-white font-bold text-lg leading-none">{totalSpent.toLocaleString('pt-BR')}</p>
            <p className="text-xs text-zinc-500 mt-1">gastos</p>
          </div>
        </div>
      </div>

      {/* Payment methods */}
      <div>
        <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Métodos de pagamento</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setShowCardModal(true)}
            className="w-40 h-24 border border-dashed border-zinc-700 rounded-2xl flex items-center gap-3 px-4 hover:border-pink-500/40 hover:bg-pink-500/5 transition-colors group"
          >
            <div className="w-9 h-9 rounded-xl bg-zinc-800 group-hover:bg-pink-500/15 flex items-center justify-center transition-colors">
              <Plus size={16} className="text-pink-400" />
            </div>
            <div className="text-left">
              <p className="text-xs text-white font-semibold">Novo cartão</p>
              <p className="text-xs text-zinc-600">Adicionar</p>
            </div>
          </button>

          <div className="w-40 h-24 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-3 px-4">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center">
              <QrCode size={16} className="text-emerald-400" />
            </div>
            <div className="text-left">
              <p className="text-xs text-white font-semibold">PIX</p>
              <p className="text-xs text-zinc-600">Disponível</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent transactions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Últimas transações</h2>
          <Link to="/creditos/historico" className="text-xs text-pink-400 hover:text-pink-300 font-medium">
            Ver tudo →
          </Link>
        </div>

        {recentHistory.length === 0 ? (
          <div className="text-center py-10 text-zinc-600">
            <Wallet size={28} className="mx-auto mb-2 text-zinc-700" />
            <p className="text-sm">Nenhuma transação ainda</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {recentHistory.map((h) => {
              const { Icon, color, bg } = typeIcon(h.type)
              return (
                <div key={h.id} className="flex items-center gap-3 bg-zinc-900/60 border border-zinc-800/80 rounded-xl px-4 py-3 hover:bg-zinc-900 transition-colors">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${bg}`}>
                    <Icon size={16} className={color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium">
                      {h.type}{h.actress ? ` · ${h.actress}` : ''}
                    </p>
                    <p className="text-xs text-zinc-600 mt-0.5">{h.date}</p>
                  </div>
                  <p className={`text-sm font-bold shrink-0 ${h.credits > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {h.credits > 0 ? '+' : ''}{h.credits.toLocaleString('pt-BR')} cr
                  </p>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Add card modal */}
      {showCardModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setShowCardModal(false)}>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2.5 mb-5">
              <CreditCard size={18} className="text-pink-400" />
              <h3 className="text-lg font-bold text-white">Adicionar cartão</h3>
            </div>
            <div className="space-y-3 mb-5">
              <input
                type="text"
                placeholder="Número do cartão"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-pink-500 transition-colors"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="MM/AA"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-pink-500 transition-colors"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-pink-500 transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder="Nome no cartão"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-pink-500 transition-colors"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowCardModal(false)} className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-sm transition-colors">
                Cancelar
              </button>
              <button onClick={() => setShowCardModal(false)} className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
