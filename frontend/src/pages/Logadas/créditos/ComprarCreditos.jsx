import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'
import { creditPackages } from '../../../mocked/data'
import { ArrowLeft, Zap, Crown, Star, Gem, Check, QrCode, CreditCard } from 'lucide-react'
import Modal from '../../../components/Modal'

const PKG_ICONS = [Zap, Star, Crown, Gem]

export default function ComprarCreditos() {
  const { user, addCredits } = useApp()
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)
  const [payMethod, setPayMethod] = useState('pix')
  const [showConfirm, setShowConfirm] = useState(false)
  const [done, setDone] = useState(false)

  const confirm = () => {
    if (!selected) return
    addCredits(selected.credits)
    setShowConfirm(false)
    setDone(true)
    setTimeout(() => navigate('/creditos'), 2000)
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to="/creditos" className="w-9 h-9 rounded-xl bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center transition-colors">
          <ArrowLeft size={16} className="text-zinc-400" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Comprar Créditos</h1>
          <p className="text-zinc-500 text-sm">
            Saldo atual: <span className="text-pink-400 font-semibold">{user.credits.toLocaleString('pt-BR')} cr</span>
          </p>
        </div>
      </div>

      {done ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-emerald-400" />
          </div>
          <p className="text-xl font-bold text-white mb-1">Créditos adicionados!</p>
          <p className="text-zinc-400">+{selected?.credits.toLocaleString('pt-BR')} créditos no seu saldo</p>
          <p className="text-zinc-600 text-sm mt-3">Redirecionando...</p>
        </div>
      ) : (
        <>
          {/* Packages */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {creditPackages.map((pkg, i) => {
              const PkgIcon = PKG_ICONS[i] || Zap
              const isSelected = selected?.id === pkg.id
              return (
                <button
                  key={pkg.id}
                  onClick={() => setSelected(pkg)}
                  className={`relative p-5 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-pink-500/10 border-pink-500 shadow-lg shadow-pink-500/10'
                      : pkg.highlight
                        ? 'bg-zinc-900 border-pink-500/30 hover:border-pink-500/60'
                        : 'bg-zinc-900 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {pkg.badge && (
                    <span className={`absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full font-semibold ${
                      pkg.highlight ? 'bg-pink-600 text-white' : 'bg-zinc-700 text-zinc-300'
                    }`}>
                      {pkg.badge}
                    </span>
                  )}

                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${
                    isSelected ? 'bg-pink-500/20' : 'bg-zinc-800'
                  }`}>
                    <PkgIcon size={18} className={isSelected ? 'text-pink-400' : 'text-zinc-400'} />
                  </div>

                  <p className="text-zinc-500 text-xs font-medium mb-0.5">{pkg.name}</p>
                  <p className="text-2xl font-bold text-white">{pkg.credits.toLocaleString('pt-BR')}</p>
                  <p className="text-xs text-zinc-500 mb-3">créditos</p>

                  <div className="flex items-baseline justify-between">
                    <p className={`text-lg font-bold ${isSelected ? 'text-pink-400' : 'text-white'}`}>
                      R$ {pkg.price.toFixed(2).replace('.', ',')}
                    </p>
                    <p className="text-xs text-zinc-600">{(pkg.credits / pkg.price).toFixed(0)} cr/R$</p>
                  </div>

                  {/* Barra de valor */}
                  <div className="mt-3 h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"
                      style={{ width: `${Math.min(100, (pkg.credits / pkg.price) / 2.6)}%` }}
                    />
                  </div>
                </button>
              )
            })}
          </div>

          {/* Payment method */}
          {selected && (
            <>
              <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
                Método de pagamento
              </h2>
              <div className="space-y-2 mb-6">
                {[
                  { value: 'pix', label: 'PIX', Icon: QrCode, desc: 'Aprovação imediata', iconColor: 'text-emerald-400', iconBg: 'bg-emerald-500/15' },
                  { value: 'credit', label: 'Cartão de crédito', Icon: CreditCard, desc: 'Visa, Master, Elo', iconColor: 'text-violet-400', iconBg: 'bg-violet-500/15' },
                ].map((m) => (
                  <button
                    key={m.value}
                    onClick={() => setPayMethod(m.value)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all ${
                      payMethod === m.value
                        ? 'bg-pink-500/10 border-pink-500'
                        : 'bg-zinc-900 border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${m.iconBg}`}>
                      <m.Icon size={18} className={m.iconColor} />
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-sm font-medium text-white">{m.label}</p>
                      <p className="text-xs text-zinc-500">{m.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      payMethod === m.value ? 'border-pink-500 bg-pink-500' : 'border-zinc-600'
                    }`}>
                      {payMethod === m.value && <Check size={12} className="text-white" />}
                    </div>
                  </button>
                ))}
              </div>

              {/* Summary */}
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-zinc-500">Pacote</span>
                  <span className="text-white font-medium">{selected.name} — {selected.credits.toLocaleString('pt-BR')} cr</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-zinc-500">Pagamento</span>
                  <span className="text-white font-medium">{payMethod === 'pix' ? 'PIX' : 'Cartão de crédito'}</span>
                </div>
                <div className="h-px bg-zinc-800 my-3" />
                <div className="flex justify-between text-sm mb-4">
                  <span className="text-zinc-400 font-medium">Total</span>
                  <span className="text-white font-bold text-lg">R$ {selected.price.toFixed(2).replace('.', ',')}</span>
                </div>
                <button
                  onClick={() => setShowConfirm(true)}
                  className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-pink-500/20"
                >
                  Finalizar compra
                </button>
              </div>
            </>
          )}
        </>
      )}

      {/* Confirm modal */}
      {showConfirm && selected && (
        <Modal title="Confirmar compra" onClose={() => setShowConfirm(false)}>
          <div className="text-center mb-5">
            <div className="w-14 h-14 rounded-full bg-pink-500/15 flex items-center justify-center mx-auto mb-3">
              <Crown size={24} className="text-pink-400" />
            </div>
            <p className="text-white font-bold text-lg">+{selected.credits.toLocaleString('pt-BR')} créditos</p>
          </div>
          <div className="bg-zinc-800 rounded-xl p-4 mb-5 space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Pacote</span>
              <span className="text-white font-medium">{selected.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Pagamento</span>
              <span className="text-white">{payMethod === 'pix' ? 'PIX' : 'Cartão'}</span>
            </div>
            <div className="h-px bg-zinc-700" />
            <div className="flex justify-between text-sm font-bold">
              <span className="text-zinc-400">Total</span>
              <span className="text-white">R$ {selected.price.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowConfirm(false)} className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-sm transition-colors">
              Cancelar
            </button>
            <button onClick={confirm} className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
              Confirmar
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
