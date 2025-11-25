import React, { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '@/services/authService'
import './NotificationContext.css'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Check for existing auth on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = localStorage.getItem('authToken')
        const savedUser = localStorage.getItem('user')
        
        if (token && savedUser) {
          const userData = JSON.parse(savedUser)
          setUser(userData)
          setIsAuthenticated(true)
          console.log('✅ Restored auth from localStorage:', userData.email)
        }
      } catch (error) {
        console.error('❌ Error restoring auth:', error)
        // Clear invalid auth data
        localStorage.removeItem('authToken')
        localStorage.removeItem('user')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuthStatus()
  }, [])

  const login = async (email, password) => {
    try {
      console.log('🔐 AuthContext: Starting login process...')
      setIsLoading(true)
      
      const result = await authService.login(email, password)
      console.log('✅ AuthContext: Login successful:', result)

      if (result.success && result.user && result.token) {
        // Save to state
        setUser(result.user)
        setIsAuthenticated(true)
        
        // Save to localStorage
        localStorage.setItem('authToken', result.token)
        localStorage.setItem('user', JSON.stringify(result.user))
        
        console.log('💾 Auth data saved to localStorage')
        return { success: true, user: result.user }
      } else {
        throw new Error(result.message || 'Login failed')
      }
    } catch (error) {
      console.error('❌ AuthContext: Login error:', error)
      // Clear any existing auth data on failure
      localStorage.removeItem('authToken')
      localStorage.removeItem('user')
      setUser(null)
      setIsAuthenticated(false)
      
      return { 
        success: false, 
        error: error.message || 'Login failed. Please try again.' 
      }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      console.log('🚪 AuthContext: Logging out...')
      await authService.logout()
    } catch (error) {
      console.error('❌ AuthContext: Logout error:', error)
    } finally {
      // Always clear local state and storage
      setUser(null)
      setIsAuthenticated(false)
      localStorage.removeItem('authToken')
      localStorage.removeItem('user')
      console.log('✅ AuthContext: Logout completed')
    }
  }

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    setUser
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext