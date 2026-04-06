import { Routes, Route, Navigate } from 'react-router-dom'

// Public pages
import LandingPage from './pages/Públicas/LandingPage.jsx'
import SignIn from './pages/Públicas/auth/SignIn.jsx'
import SignUp from './pages/Públicas/auth/SignUp.jsx'
import VerificacaoFacial from './pages/Públicas/auth/VerificacaoFacial.jsx'
import EsqueciSenha from './pages/Públicas/auth/Esqueci-senha.jsx'

// Feed pages
import Home from './pages/Logadas/feed/Home.jsx'
import Top10 from './pages/Logadas/feed/Top10.jsx'
import Catalogo from './pages/Logadas/feed/Catalogo.jsx'
import Busca from './pages/Logadas/feed/Busca.jsx'
import Notificacoes from './pages/Logadas/feed/Notificacoes.jsx'

import Mensagens from './pages/Logadas/Mensagens.jsx'

// Actress pages
import PerfilAtriz from './pages/Logadas/AtrizDesbloqueada/PerfilAtriz.jsx'
import ChatAtriz from './pages/Logadas/AtrizDesbloqueada/ChatAtriz.jsx'
import LiveAction from './pages/Logadas/AtrizDesbloqueada/LiveAction.jsx'
import SolicitarConteudo from './pages/Logadas/AtrizDesbloqueada/SolicitarConteudo.jsx'
import MinhasMidias from './pages/Logadas/AtrizDesbloqueada/MinhasMidias.jsx'

// Credits pages
import Creditos from './pages/Logadas/créditos/Creditos.jsx'
import ComprarCreditos from './pages/Logadas/créditos/ComprarCreditos.jsx'
import Historico from './pages/Logadas/créditos/Historico.jsx'

import GerarImagem from './pages/Logadas/GerarImagem.jsx'
import GerarVideo from './pages/Logadas/GerarVideo.jsx'

// Profile page
import Perfil from './pages/Logadas/Perfil.jsx'
import Assinaturas from './pages/Logadas/Assinaturas.jsx'

// Settings pages
import Configuracoes from './pages/Logadas/configuracoes/Configuracoes.jsx'
import ConfiguracoesSeguranca from './pages/Logadas/configuracoes/ConfiguracoesSeguranca.jsx'
import ConfiguracoesPrivacidade from './pages/Logadas/configuracoes/ConfiguracoesPrivacidade.jsx'
import ConfiguracoesNotificacoes from './pages/Logadas/configuracoes/ConfiguracoesNotificacoes.jsx'

import ProtectedRoute from './components/ProtectedRoute.jsx'
import ChatLayout from './components/ChatLayout.jsx'

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<SignIn />} />
      <Route path="/cadastro" element={<SignUp />} />
      <Route path="/cadastro/verificacao" element={<VerificacaoFacial />} />
      <Route path="/esqueci-senha" element={<EsqueciSenha />} />

      {/* Protected routes with layout */}
      <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/top10" element={<ProtectedRoute><Top10 /></ProtectedRoute>} />
      <Route path="/catalogo" element={<ProtectedRoute><Catalogo /></ProtectedRoute>} />
      <Route path="/busca" element={<ProtectedRoute><Busca /></ProtectedRoute>} />
      <Route path="/notificacoes" element={<ProtectedRoute><Notificacoes /></ProtectedRoute>} />
      <Route path="/mensagens" element={<ProtectedRoute><Mensagens /></ProtectedRoute>} />

      <Route path="/atrizes/:handle" element={<ProtectedRoute><PerfilAtriz /></ProtectedRoute>} />
      <Route path="/atrizes/:handle/chat" element={<ProtectedRoute withLayout={false}><ChatLayout><ChatAtriz /></ChatLayout></ProtectedRoute>} />
      <Route path="/atrizes/:handle/live-action" element={<ProtectedRoute><LiveAction /></ProtectedRoute>} />
      <Route path="/atrizes/:handle/solicitar" element={<ProtectedRoute><SolicitarConteudo /></ProtectedRoute>} />
      <Route path="/minhas-midias" element={<ProtectedRoute><MinhasMidias /></ProtectedRoute>} />

      <Route path="/gerar-imagem" element={<ProtectedRoute><GerarImagem /></ProtectedRoute>} />
      <Route path="/gerar-video" element={<ProtectedRoute><GerarVideo /></ProtectedRoute>} />

      <Route path="/creditos" element={<ProtectedRoute><Creditos /></ProtectedRoute>} />
      <Route path="/creditos/comprar" element={<ProtectedRoute><ComprarCreditos /></ProtectedRoute>} />
      <Route path="/creditos/historico" element={<ProtectedRoute><Historico /></ProtectedRoute>} />

      <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
      <Route path="/assinaturas" element={<ProtectedRoute><Assinaturas /></ProtectedRoute>} />

      <Route path="/configuracoes/conta" element={<ProtectedRoute><Configuracoes /></ProtectedRoute>} />
      <Route path="/configuracoes/seguranca" element={<ProtectedRoute><ConfiguracoesSeguranca /></ProtectedRoute>} />
      <Route path="/configuracoes/notificacoes" element={<ProtectedRoute><ConfiguracoesNotificacoes /></ProtectedRoute>} />
      <Route path="/configuracoes/privacidade" element={<ProtectedRoute><ConfiguracoesPrivacidade /></ProtectedRoute>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
