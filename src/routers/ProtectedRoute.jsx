import { Navigate, Outlet } from 'react-router-dom'
import { getUser } from '../function/auth'

function ProtectedRoute() {
  const user = getUser()

  if (!user?.token) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute