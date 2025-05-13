import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import * as authService from '@/lib/services/auth'
import { User, LoginCredentials, RegisterCredentials } from '@/types/auth'

interface AuthState {
  user: User | null
  loading: boolean
  initialized: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  register: (credentials: RegisterCredentials) => Promise<void>
  logout: () => void
  initialize: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: true,
      initialized: false,

      initialize: async () => {
        const state = get()
        if (!state.initialized) {
          try {
            const currentUser = await authService.getCurrentUser()
            set({ user: currentUser, initialized: true })
          } catch (error) {
            set({ user: null, initialized: true })
          } finally {
            set({ loading: false })
          }
        }
      },

      login: async (credentials) => {
        await authService.login(credentials)
        const user = await authService.getCurrentUser()
        set({ user })
      },

      register: async (credentials) => {
        const newUser = await authService.register(credentials)
        set({ user: newUser })
      },

      logout: () => {
        authService.logout()
        set({ user: null })
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user })
    }
  )
)