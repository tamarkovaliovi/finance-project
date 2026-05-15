import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null, 
    token: localStorage.getItem('token') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    async login(username, password) {
      try {
        const res = await axios.post('http://127.0.0.1:8000/api/token/', {
          username,
          password
        })
        
        this.token = res.data.access
        localStorage.setItem('token', this.token)
        
        
        await this.fetchUserProfile()
        
        return true
      } catch (error) {
        console.error("Giriş hatası:", error.response?.data || error)
        return false
      }
    },

    async fetchUserProfile() {
      if (!this.token) return

      try {
        const res = await axios.get('http://127.0.0.1:8000/api/users/me/', {
          headers: { Authorization: `Bearer ${this.token}` }
        })
        
        this.user = res.data
        localStorage.setItem('user', JSON.stringify(this.user))
      } catch (error) {
        console.error("Profil bilgileri çekilemedi:", error)
        if (error.response?.status === 401) {
          this.logout()
        }
      }
    },

    async register(username, email, password, password2) {
      try {
        await axios.post('http://127.0.0.1:8000/api/register/', {
          username,
          email,
          password,
          password2
        })
        return true
      } catch (error) {
        console.error("Kayıt hatası:", error.response?.data || error)
        return false
      }
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.reload() 
    }
  }
})