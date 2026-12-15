import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, isLoading } = useAuth()

  // Still checking localStorage / confirming the session — don't
  // redirect yet, or a logged-in user gets bounced on every refresh.
  if (isLoading) {
    return null
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute