import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function EsqueciSenha() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1000)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">
            PRIVACY IA
          </h1>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          {!sent ? (
            <>
              <h2 className="text-white font-semibold text-lg mb-2">Recuperar senha</h2>
              <p className="text-zinc-400 text-sm mb-5">
                Informe seu e-mail cadastrado e enviaremos um link para redefinir sua senha.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">E-mail</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-pink-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? 'Enviando...' : 'Enviar link'}
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="text-4xl mb-3 text-center">📧</div>
              <h2 className="text-white font-semibold text-lg mb-2 text-center">E-mail enviado!</h2>
              <p className="text-zinc-400 text-sm text-center mb-5">
                Verifique sua caixa de entrada em <span className="text-white">{email}</span> e clique no link para redefinir sua senha.
              </p>
            </>
          )}

          <p className="text-center text-xs text-zinc-500 mt-4">
            <Link to="/login" className="text-pink-400 hover:text-pink-300">← Voltar ao login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
