import { createContext, useContext, useState, useEffect } from 'react'
import { login as loginApi, getMe } from '../services/authService'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('token')
      const storedUser = localStorage.getItem('user')

      if (token && storedUser) {
        try {
          const { user: freshUser } = await getMe()
          // storedUser carries the role (the /me endpoint doesn't return
          // it), freshUser carries up-to-date profile fields — merge both.
          setUser({ ...JSON.parse(storedUser), ...freshUser })
        } catch (error) {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
        }
      }

      setIsLoading(false)
    }

    restoreSession()
  }, [])

  const login = async (email, password, role = 'student') => {
    const data = await loginApi(email, password, role)

    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    setUser(data.user)

    return data.user
  }

  // Not wired to a real backend endpoint — there is no public
  // self-registration route by design (admin/counselor/student
  // accounts are created by an admin). Left as the original local
  // mock so any existing "Sign Up" flow keeps working as before.
  const register = async (name, email, password, role = 'student') => {
    const newUser = {
      id: Date.now(),
      name,
      email,
      role,
    }

    setUser(newUser)

    return newUser
  }

  const logout = async () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  const updateUser = (updatedData) => {
    setUser((prev) => ({
      ...prev,
      ...updatedData,
    }))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}

export default AuthContext