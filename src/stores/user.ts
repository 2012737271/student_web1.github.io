import { defineStore } from 'pinia'
import type { User } from '../types'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as User | null,
    token: localStorage.getItem('token') || '',
    rememberMe: false,
    permissions: [] as string[]
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    userRole: (state) => state.user?.role || null,
    userName: (state) => state.user?.name || '',
    userId: (state) => state.user?.id || ''
  },

  actions: {
    setUser(user: User) {
      this.user = user
    },

    setToken(token: string, rememberMe = false) {
      this.token = token
      this.rememberMe = rememberMe
      if (rememberMe) {
        localStorage.setItem('token', token)
      } else {
        sessionStorage.setItem('token', token)
        localStorage.removeItem('token')
      }
    },

    logout() {
      this.user = null
      this.token = ''
      this.permissions = []
      localStorage.removeItem('token')
      sessionStorage.removeItem('token')
    },

    hasPermission(permission: string) {
      return this.permissions.includes(permission)
    },

    hasRole(role: string) {
      return this.user?.role === role
    }
  }
})
