import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-6">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent mb-2">
        PRIVACY IA
      </h1>
      <p className="text-zinc-400 text-center mb-8 max-w-sm">
        Conteúdo adulto gerado por inteligência artificial. Suas atrizes favoritas, a qualquer momento.
      </p>
      <div className="flex gap-3">
        <Link
          to="/cadastro"
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Criar conta grátis
        </Link>
        <Link
          to="/login"
          className="px-6 py-3 bg-zinc-900 border border-zinc-700 text-white rounded-lg font-semibold hover:bg-zinc-800 transition-colors"
        >
          Já tenho conta
        </Link>
      </div>
      <p className="text-zinc-600 text-xs mt-8">Conteúdo exclusivo para maiores de 18 anos.</p>
    </div>
  )
}
