import { defineStore } from 'pinia'
import axios from 'axios'

const STORAGE_KEY = 'finance_transactions'

const loadStoredTransactions = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('LocalStorage okunamadı:', error)
    return []
  }
}

const saveStoredTransactions = (transactions) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  } catch (error) {
    console.error('LocalStorage kaydedilemedi:', error)
  }
}

export const useFinanceStore = defineStore('finance', {
  state: () => ({
    transactions: loadStoredTransactions(),
    filter: 'all'
  }),
  getters: {
    totalBalance: (state) => state.transactions.reduce((acc, item) => acc + Number(item.amount), 0),
    totalIncome: (state) => state.transactions
      .filter(t => Number(t.amount) > 0)
      .reduce((acc, item) => acc + Number(item.amount), 0),
    totalExpense: (state) => state.transactions
      .filter(t => Number(t.amount) < 0)
      .reduce((acc, item) => acc + Number(item.amount), 0),
    filteredTransactions: (state) => {
      if (state.filter === 'income') return state.transactions.filter(t => Number(t.amount) > 0)
      if (state.filter === 'expense') return state.transactions.filter(t => Number(t.amount) < 0)
      return state.transactions
    }
  },
  actions: {
    getAuthHeader() {
      
      const token = localStorage.getItem('token')
      if (!token) {
        console.warn("Token bulunamadı, giriş yapılması gerekiyor.")
        return {}
      }
      return { 
        headers: { 
          Authorization: `Bearer ${token}` 
        } 
      }
    },

    async fetchTransactions() {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/transactions/', this.getAuthHeader())
       
        this.transactions = res.data.map(t => ({ 
          ...t, 
          category: t.category || 'Diğer' 
        }))
        saveStoredTransactions(this.transactions)
        console.log("Veriler başarıyla çekildi:", this.transactions)
      } catch (err) { 
        console.error("Veri çekme hatası (Backend çalışıyor mu?):", err.response?.data || err)
        
        this.transactions = loadStoredTransactions()
      }
    },

    async addTransaction(data) {
      try {
        const payload = {
          text: data.text,
          amount: Number(data.amount),
          category: data.category || 'Diğer'
        }
        
        
        const res = await axios.post('http://127.0.0.1:8000/api/transactions/', payload, this.getAuthHeader())
        
        
        if (res.status === 201) {
          const newTransaction = { ...res.data, category: res.data.category || payload.category }
          this.transactions.unshift(newTransaction)
          saveStoredTransactions(this.transactions)
          console.log("İşlem Django'ya kaydedildi!")
        }
      } catch (err) { 
        console.error("Ekleme hatası! Veri Django'ya gitmedi:", err.response?.data || err)
        const fallbackTransaction = {
          id: Date.now(),
          text: data.text,
          amount: Number(data.amount),
          category: payload.category
        }
        this.transactions.unshift(fallbackTransaction)
        saveStoredTransactions(this.transactions)
        alert("Kayıt hatası: Backend erişilemedi, yerel olarak kaydedildi.")
      }
    },

    async deleteTransaction(id) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/transactions/${id}/`, this.getAuthHeader())
        this.transactions = this.transactions.filter(t => t.id !== id)
        saveStoredTransactions(this.transactions)
      } catch (err) { 
        console.error("Silme hatası:", err)
        this.transactions = this.transactions.filter(t => t.id !== id)
        saveStoredTransactions(this.transactions)
      }
    }
  }
})