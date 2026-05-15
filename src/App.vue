<template>
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <header class="bg-white border-b border-slate-200 shadow-sm">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div class="flex items-center gap-3">
          <span class="text-xl font-black text-indigo-600">Finance App</span>
          <nav class="hidden md:flex items-center gap-4 text-sm text-slate-600">
            <router-link to="/" class="hover:text-indigo-600">Dashboard</router-link>
            <router-link to="/finance" class="hover:text-indigo-600">Finanslar</router-link>
            <router-link to="/profile" class="hover:text-indigo-600">Profil</router-link>
          </nav>
        </div>
        <div class="hidden md:flex items-center gap-4">
          <button v-if="auth.isAuthenticated" @click="handleLogout" class="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
            Çıkış Yap
          </button>
        </div>
      </div>
    </header>

    <router-view />
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  auth.logout()
  router.push('/login')
}
</script>
