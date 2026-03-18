import { useEffect, useState } from 'react'
import { loginRequest, logoutRequest, meRequest, registerRequest } from '../services/authService'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('gymflow_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function hydrateSession() {
      const currentToken = localStorage.getItem('gymflow_token')

      if (!currentToken) {
        setLoading(false)
        return
      }

      try {
        const currentUser = await meRequest()
        setUser(currentUser)
        setToken(currentToken)
      } catch {
        localStorage.removeItem('gymflow_token')
        setToken(null)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    hydrateSession()
  }, [])

  useEffect(() => {
    const handleUnauthorized = () => {
      localStorage.removeItem('gymflow_token')
      setToken(null)
      setUser(null)
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [])

  const login = async (payload) => {
    const data = await loginRequest(payload)
    localStorage.setItem('gymflow_token', data.token)
    setToken(data.token)
    setUser(data.user)
    return data
  }

  const register = async (payload) => {
    const data = await registerRequest(payload)
    localStorage.setItem('gymflow_token', data.token)
    setToken(data.token)
    setUser(data.user)
    return data
  }

  const logout = async () => {
    try {
      await logoutRequest()
    } finally {
      localStorage.removeItem('gymflow_token')
      setToken(null)
      setUser(null)
    }
  }

  const refreshUser = async () => {
    const currentUser = await meRequest()
    setUser(currentUser)
    return currentUser
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        loading,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
