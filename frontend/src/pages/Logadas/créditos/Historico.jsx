import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'
import {
  ArrowLeft, ShoppingCart, Unlock, Mic, Camera, Video, Clapperboard, CreditCard,
  ArrowDownRight, ArrowUpRight,
} from 'lucide-react'

const typeConfig = (type) => {
  if (type.includes('Compra')) return { Icon: ShoppingCart, color: 'text-emerald-400', bg: 'bg-emerald-500/15' }
  if (type.includes('Desbloqueio')) return { Icon: Unlock, color: 'text-violet-400', bg: 'bg-violet-500/15' }
  if (type.includes('Áudio')) return { Icon: Mic, color: 'text-cyan-400', bg: 'bg-cyan-500/15' }
  if (type.includes('Foto')) return { Icon: Camera, color: 'text-pink-400', bg: 'bg-pink-500/15' }
  if (type.includes('Vídeo') || type.includes('Expansão')) return { Icon: Video, color: 'text-orange-400', bg: 'bg-orange-500/15' }
  if (type.includes('Live')) return { Icon: Clapperboard, color: 'text-yellow-400', bg: 'bg-yellow-500/15' }
  return { Icon: CreditCard, color: 'text-zinc-400', bg: 'bg-zinc-500/15' }
}

export default function Historico() {
  const { creditHistory } = useApp()
  const [filter, setFilter] = useState('all')

  const filtered = creditHistory.filter((h) => {
    if (filter === 'income') return h.credits > 0
    if (filter === 'expense') return h.credits < 0
    return true
  })

  const totalIncome = creditHistory.filter((h) => h.credits > 0).reduce((a, h) => a + h.credits, 0)
  const totalExpense = Math.abs(creditHistory.filter((h) => h.credits < 0).reduce((a, h) => a + h.credits, 0))

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to="/creditos" className="w-9 h-9 rounded-xl bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center transition-colors">
          <ArrowLeft size={16} className="text-zinc-400" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Histórico</h1>
          <p className="text-zinc-500 text-sm">Todas as transações de créditos</p>
        </div>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
            <ArrowDownRight size={14} className="text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-zinc-500">Entradas</p>
            <p className="text-emerald-400 font-bold text-sm">+{totalIncome.toLocaleString('pt-BR')}</p>
          </div>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center shrink-0">
            <ArrowUpRight size={14} className="text-red-400" />
          </div>
          <div>
            <p className="text-xs text-zinc-500">Saídas</p>
            <p className="text-red-400 font-bold text-sm">-{totalExpense.toLocaleString('pt-BR')}</p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-5">
        {[
          { value: 'all', label: 'Todos' },
          { value: 'income', label: 'Entradas' },
          { value: 'expense', label: 'Saídas' },
        ].map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              filter === f.value
                ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/20'
                : 'text-zinc-500 border border-zinc-800 hover:border-zinc-600 hover:text-zinc-300'
            }`}
          >
            {f.label}
            {f.value === 'all' && (
              <span className="ml-1.5 text-zinc-400">{creditHistory.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* Transaction list */}
      <div className="space-y-2">
        {filtered.map((item) => {
          const { Icon, color, bg } = typeConfig(item.type)
          return (
            <div key={item.id} className="flex items-center gap-3 bg-zinc-900/60 border border-zinc-800/80 rounded-xl px-4 py-3.5 hover:bg-zinc-900 transition-colors">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${bg}`}>
                <Icon size={16} className={color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm text-white font-medium">{item.type}</p>
                  {item.actress && (
                    <span className="text-xs text-zinc-600 bg-zinc-800 px-2 py-0.5 rounded-full">{item.actress}</span>
                  )}
                </div>
                <p className="text-xs text-zinc-600 mt-0.5">{item.date}</p>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-sm font-bold ${item.credits > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {item.credits > 0 ? '+' : ''}{item.credits.toLocaleString('pt-BR')} cr
                </p>
                <p className="text-xs text-zinc-600">{item.balance.toLocaleString('pt-BR')} saldo</p>
              </div>
            </div>
          )
        })}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-zinc-600">
            <CreditCard size={32} className="mx-auto mb-3 text-zinc-700" />
            <p className="text-sm">Nenhuma transação encontrada</p>
          </div>
        )}
      </div>
    </div>
  )
}
