
import { useNavigate } from 'react-router-dom'
import { logout, getUser } from '../function/auth'

function Home() {
  const navigate = useNavigate()
  const user = getUser()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">

      <h1 className="mb-4 text-4xl font-bold">
        Welcome, {user?.name || user?.user?.name || 'User'}!
      </h1>

      <p className="mb-6 text-slate-400">
        You successfully entered your account.
      </p>

      <button
        onClick={handleLogout}
        className="rounded-lg bg-red-500 px-6 py-3 hover:bg-red-600"
      >
        Logout
      </button>

    </div>
  )
}

export default Home
