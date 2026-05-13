import { defineStore } from 'pinia'
import {
  getStoredCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  type AuthUser,
  type LoginPayload,
  type RegisterPayload,
} from '@/services/authService'

interface AuthState {
  currentUser: AuthUser | null
  isLoading: boolean
  errorMessage: string
  successMessage: string
}

const getErrorText = (error: unknown) => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Произошла неизвестная ошибка.'
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    currentUser: null,
    isLoading: false,
    errorMessage: '',
    successMessage: '',
  }),

  getters: {
    isAuthenticated: (state) => {
      return Boolean(state.currentUser)
    },

    isAdmin: (state) => {
      return state.currentUser?.role === 'admin'
    },

    userDisplayName: (state) => {
      return state.currentUser?.fullName || state.currentUser?.username || 'Гость'
    },

    userInitials: (state) => {
      if (!state.currentUser) {
        return ''
      }

      const nameParts = state.currentUser.fullName
        .trim()
        .split(' ')
        .filter(Boolean)

      if (nameParts.length === 0) {
        return state.currentUser.username.slice(0, 2).toUpperCase()
      }

      return nameParts
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase()
    },
  },

  actions: {
    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },

    setCurrentUser(user: AuthUser | null) {
      this.currentUser = user
    },

    loadCurrentUser() {
      this.currentUser = getStoredCurrentUser()
    },

    async login(payload: LoginPayload) {
      this.isLoading = true
      this.clearMessages()

      try {
        const user = await loginUser(payload)

        this.currentUser = user
        this.successMessage = 'Вы успешно вошли в аккаунт.'

        return user
      } catch (error) {
        this.currentUser = null
        this.errorMessage = getErrorText(error)

        return null
      } finally {
        this.isLoading = false
      }
    },

    async register(payload: RegisterPayload) {
      this.isLoading = true
      this.clearMessages()

      try {
        const user = await registerUser(payload)

        this.currentUser = user
        this.successMessage = 'Регистрация прошла успешно.'

        return user
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return null
      } finally {
        this.isLoading = false
      }
    },

    logout() {
      logoutUser()

      this.currentUser = null
      this.clearMessages()
      this.successMessage = 'Вы вышли из аккаунта.'
    },
  },
})

export type {
  AuthUser,
  LoginPayload,
  RegisterPayload,
}