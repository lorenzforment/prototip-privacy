import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'

export default function SignIn() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ identifier: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.identifier || !form.password) {
      setError('Preencha todos os campos.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      // Mock: any credentials work
      login()
      navigate('/home')
    }, 800)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">
            PRIVACY IA
          </h1>
          <p className="text-zinc-400 text-sm mt-1">Bem-vindo de volta</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-white font-semibold text-lg mb-5">Entrar na conta</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">E-mail ou CPF</label>
              <input
                type="text"
                value={form.identifier}
                onChange={(e) => setForm({ ...form, identifier: e.target.value })}
                placeholder="seu@email.com ou 000.000.000-00"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Senha</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500 transition-colors"
              />
            </div>

            {error && <p className="text-red-400 text-xs">{error}</p>}

            <div className="text-right">
              <Link to="/esqueci-senha" className="text-xs text-pink-400 hover:text-pink-300">
                Esqueceu sua senha?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <p className="text-center text-xs text-zinc-500 mt-4">
            Não tem conta?{' '}
            <Link to="/cadastro" className="text-pink-400 hover:text-pink-300">
              Criar conta grátis
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
