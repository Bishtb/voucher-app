import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login, clearError } from '../store/authSlice'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { error } = useSelector((state) => state.auth)

  function handleSubmit(e) {
    e.preventDefault()
    dispatch(login({ username, password }))
  }

  // if login succeeds navigate to home
  const { isLoggedIn } = useSelector((state) => state.auth)
  if (isLoggedIn) navigate('/')

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold text-blue-700 mb-1">Voucher Entry</h2>
        <p className="text-gray-400 text-sm mb-6">Sign in to continue</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-1">Username</label>
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
              value={username}
              onChange={(e) => { setUsername(e.target.value); dispatch(clearError()) }}
              placeholder="admin or staff"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-1">Password</label>
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); dispatch(clearError()) }}
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-2 rounded text-sm hover:bg-blue-800"
          >
            Sign In
          </button>
        </form>

        <div className="mt-4 text-xs text-gray-400">
          <p>Admin: admin / admin123</p>
          <p>Staff: staff / staff123</p>
        </div>
      </div>
    </div>
  )
}