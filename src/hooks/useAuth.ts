import { useAuthStore } from '@/stores/useAuthStore'
import { LoginCredentials, RegisterCredentials, User } from '@/types/auth'
import { useRouter } from 'next/navigation'
import { useCallback } from 'react'

export const useAuth = () => {
  const router = useRouter()
  const { user, loading, login: storeLogin, register: storeRegister, logout: storeLogout } = useAuthStore()

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      await storeLogin(credentials)
      router.push('/')
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    }
  }, [storeLogin, router])

  const register = useCallback(async (credentials: RegisterCredentials) => {
    try {
      await storeRegister(credentials)
      router.push('/')
    } catch (error) {
      console.error('Registration failed:', error)
      throw error
    }
  }, [storeRegister, router])

  const logout = useCallback(() => {
    storeLogout()
    router.push('/login')
  }, [storeLogout, router])

  return {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isCouncilMember: user?.role === 'council'
  }
}