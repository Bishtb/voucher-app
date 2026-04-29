import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../store/authSlice'

export default function Navbar() {
  const { user, isLoggedIn } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  if (!isLoggedIn) return null

  function handleLogout() {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <nav className="bg-blue-700 text-white px-6 py-3 flex items-center justify-between">
      <h1 className="text-lg font-semibold">Voucher Entry System</h1>
      <div className="flex items-center gap-4">
        <span className="bg-blue-500 text-sm px-3 py-1 rounded-full">
          {user?.username} | {user?.role}
        </span>
        <button
          onClick={handleLogout}
          className="bg-white text-blue-700 text-sm px-3 py-1 rounded hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}


