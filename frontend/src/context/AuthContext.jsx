import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken]         = useState(localStorage.getItem('token'))
  const [adminName, setAdminName] = useState(localStorage.getItem('adminName') || '')
  const navigate = useNavigate()

  const login = (token, name) => {
    localStorage.setItem('token', token)
    localStorage.setItem('adminName', name)
    setToken(token)
    setAdminName(name)
    navigate('/dashboard')
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('adminName')
    setToken(null)
    setAdminName('')
    navigate('/')
  }

  const isAuthenticated = !!token

  return (
    <AuthContext.Provider value={{ token, adminName, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}