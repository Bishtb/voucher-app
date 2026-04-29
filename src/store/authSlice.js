import { createSlice } from '@reduxjs/toolkit'

const USERS = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'staff', password: 'staff123', role: 'staff' },
]

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isLoggedIn: false,
    error: '',
  },
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload
      const found = USERS.find(
        (u) => u.username === username && u.password === password
      )
      if (found) {
        state.user = found
        state.isLoggedIn = true
        state.error = ''
      } else {
        state.error = 'Invalid username or password'
      }
    },
    logout: (state) => {
      state.user = null
      state.isLoggedIn = false
      state.error = ''
    },
    clearError: (state) => {
      state.error = ''
    },
  },
})

export const { login, logout, clearError } = authSlice.actions
export default authSlice.reducer