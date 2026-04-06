import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Layout from './Layout'

export default function ProtectedRoute({ children, withLayout = true }) {
  const { isLoggedIn } = useApp()
  if (!isLoggedIn) return <Navigate to="/login" replace />
  if (withLayout) return <Layout>{children}</Layout>
  return children
}
