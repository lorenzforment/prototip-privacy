import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'

export default function VerificacaoFacial() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [step, setStep] = useState('instructions') // instructions | camera | analyzing | approved | rejected

  const startCamera = () => setStep('camera')

  const simulateVerification = () => {
    setStep('analyzing')
    setTimeout(() => setStep('approved'), 2500)
  }

  const finish = () => {
    login()
    navigate('/home')
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">
            PRIVACY IA
          </h1>
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="h-1.5 w-4 bg-zinc-700 rounded-full" />
            <span className="h-1.5 w-8 bg-pink-500 rounded-full" />
            <span className="h-1.5 w-4 bg-zinc-700 rounded-full" />
          </div>
          <p className="text-zinc-400 text-xs mt-1">Passo 2 de 3 — Verificação de idade</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
          {step === 'instructions' && (
            <>
              <div className="text-5xl mb-4">📷</div>
              <h2 className="text-white font-semibold text-lg mb-2">Verificação Facial de Idade</h2>
              <p className="text-zinc-400 text-sm mb-6">
                Para confirmar que você tem 18 anos ou mais, precisamos verificar seu rosto com IA. O processo é rápido e seus dados não são armazenados.
              </p>
              <ul className="text-left text-xs text-zinc-400 space-y-2 mb-6 bg-zinc-800 rounded-lg p-4">
                <li>✓ Posicione seu rosto no centro da câmera</li>
                <li>✓ Ambiente bem iluminado</li>
                <li>✓ Sem óculos ou máscara</li>
                <li>✓ Olhe diretamente para a câmera</li>
              </ul>
              <button
                onClick={startCamera}
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm hover:opacity-90"
              >
                Abrir câmera
              </button>
            </>
          )}

          {step === 'camera' && (
            <>
              <h2 className="text-white font-semibold text-lg mb-4">Posicione seu rosto</h2>
              {/* Mock camera view */}
              <div className="relative w-full aspect-square max-w-xs mx-auto mb-4 bg-zinc-800 rounded-xl overflow-hidden border-2 border-pink-500/50">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-56 border-2 border-pink-500 rounded-full opacity-60" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl">👤</div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-xs text-zinc-300 p-2">
                  Câmera ativa (simulada)
                </div>
              </div>
              <button
                onClick={simulateVerification}
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm hover:opacity-90"
              >
                Capturar e verificar
              </button>
            </>
          )}

          {step === 'analyzing' && (
            <>
              <div className="text-5xl mb-4 animate-pulse">🔍</div>
              <h2 className="text-white font-semibold text-lg mb-2">Analisando...</h2>
              <p className="text-zinc-400 text-sm mb-4">A IA está verificando sua identidade. Aguarde um momento.</p>
              <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-pink-500 to-rose-600 rounded-full animate-pulse" style={{ width: '70%' }} />
              </div>
            </>
          )}

          {step === 'approved' && (
            <>
              <div className="text-5xl mb-4">✅</div>
              <h2 className="text-white font-semibold text-lg mb-2">Verificação aprovada!</h2>
              <p className="text-zinc-400 text-sm mb-6">Sua identidade foi confirmada. Bem-vindo ao Privacy IA!</p>
              <div className="flex items-center justify-center gap-2 mt-3 mb-6">
                <span className="h-1.5 w-4 bg-zinc-700 rounded-full" />
                <span className="h-1.5 w-4 bg-zinc-700 rounded-full" />
                <span className="h-1.5 w-8 bg-green-500 rounded-full" />
              </div>
              <button
                onClick={finish}
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-semibold text-sm hover:opacity-90"
              >
                Acessar a plataforma →
              </button>
            </>
          )}

          {step === 'rejected' && (
            <>
              <div className="text-5xl mb-4">❌</div>
              <h2 className="text-white font-semibold text-lg mb-2">Verificação não aprovada</h2>
              <p className="text-zinc-400 text-sm mb-6">
                Não foi possível confirmar sua maioridade. Verifique as condições de iluminação e tente novamente.
              </p>
              <button
                onClick={() => setStep('instructions')}
                className="w-full py-3 bg-zinc-800 border border-zinc-700 text-white rounded-lg font-semibold text-sm hover:bg-zinc-700"
              >
                Tentar novamente
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
