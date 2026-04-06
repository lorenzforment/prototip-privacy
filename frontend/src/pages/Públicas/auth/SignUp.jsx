import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function SignUp() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', cpf: '', email: '', password: '' })
  const [accepted, setAccepted] = useState(false)
  const [isAdult, setIsAdult] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Nome obrigatório'
    if (!form.cpf.trim() || form.cpf.replace(/\D/g, '').length !== 11) e.cpf = 'CPF inválido'
    if (!form.email.includes('@')) e.email = 'E-mail inválido'
    if (form.password.length < 6) e.password = 'Senha deve ter ao menos 6 caracteres'
    if (!accepted) e.accepted = 'Aceite os termos para continuar'
    if (!isAdult) e.isAdult = 'Você deve confirmar que tem 18 anos ou mais'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setLoading(true)
    setTimeout(() => navigate('/cadastro/verificacao'), 600)
  }

  const formatCpf = (val) => {
    const n = val.replace(/\D/g, '').slice(0, 11)
    return n
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1-$2')
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">
            PRIVACY IA
          </h1>
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="h-1.5 w-8 bg-pink-500 rounded-full" />
            <span className="h-1.5 w-4 bg-zinc-700 rounded-full" />
            <span className="h-1.5 w-4 bg-zinc-700 rounded-full" />
          </div>
          <p className="text-zinc-400 text-xs mt-1">Passo 1 de 3 — Dados pessoais</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-white font-semibold text-lg mb-5">Criar conta</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Nome completo</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Seu nome completo"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">CPF</label>
              <input
                type="text"
                value={form.cpf}
                onChange={(e) => setForm({ ...form, cpf: formatCpf(e.target.value) })}
                placeholder="000.000.000-00"
                maxLength={14}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500"
              />
              {errors.cpf && <p className="text-red-400 text-xs mt-1">{errors.cpf}</p>}
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">E-mail</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="seu@email.com"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">Senha</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Mínimo 6 caracteres"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500"
              />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-0.5 accent-pink-500"
                />
                <span className="text-xs text-zinc-400">
                  Aceito os{' '}
                  <Link to="/termos" className="text-pink-400 hover:underline">Termos de Uso</Link>
                  {' '}e a{' '}
                  <Link to="/privacidade" className="text-pink-400 hover:underline">Política de Privacidade</Link>
                </span>
              </label>
              {errors.accepted && <p className="text-red-400 text-xs">{errors.accepted}</p>}

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAdult}
                  onChange={(e) => setIsAdult(e.target.checked)}
                  className="mt-0.5 accent-pink-500"
                />
                <span className="text-xs text-zinc-400">Confirmo que tenho 18 anos ou mais</span>
              </label>
              {errors.isAdult && <p className="text-red-400 text-xs">{errors.isAdult}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm hover:opacity-90 disabled:opacity-50"
            >
              {loading ? 'Aguarde...' : 'Continuar →'}
            </button>
          </form>

          <p className="text-center text-xs text-zinc-500 mt-4">
            Já tem conta?{' '}
            <Link to="/login" className="text-pink-400 hover:text-pink-300">Entrar</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
