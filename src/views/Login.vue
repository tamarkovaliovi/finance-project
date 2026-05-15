<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
    <div class="w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden">
      <div class="bg-indigo-600 p-8 text-white text-center">
        <h1 class="text-3xl font-black tracking-tight">Finance App</h1>
        <p class="mt-2 text-sm text-indigo-100">Giriş yaparak finans yönetimini başlatın.</p>
      </div>

      <div class="p-8 space-y-6">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">Hoş geldiniz</h2>
          <p class="mt-2 text-sm text-slate-500">Hesabınıza giriş yapmak için kullanıcı adı ve şifrenizi girin.</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-slate-700 text-sm font-semibold mb-2">Kullanıcı Adı</label>
            <input v-model="username" type="text" placeholder="Kullanıcı Adı"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>

          <div>
            <label class="block text-slate-700 text-sm font-semibold mb-2">Şifre</label>
            <input v-model="password" type="password" placeholder="Şifre"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>

          <div class="flex items-center justify-between text-sm text-slate-500">
            <span>Henüz hesabınız yok mu?</span>
            <button type="button" @click="router.push('/register')" class="font-semibold text-indigo-600 hover:text-indigo-700">Kayıt Ol</button>
          </div>

          <button type="submit" class="w-full rounded-2xl bg-indigo-600 py-3 text-white font-bold uppercase tracking-[0.15em] transition hover:bg-indigo-700">
            Giriş Yap
          </button>
        </form>

        <div v-if="error" class="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-rose-700 text-sm">
          {{ error }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const error = ref('')
const auth = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
  error.value = ''
  const success = await auth.login(username.value, password.value)
  if (success) {
    router.push('/')
  } else {
    error.value = 'Kullanıcı adı veya şifre yanlış. Lütfen tekrar deneyin.'
  }
}

watchEffect(() => {
  if (auth.token) {
    router.replace('/')
  }
})
</script>
