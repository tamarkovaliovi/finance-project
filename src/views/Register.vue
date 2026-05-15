<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
    <div class="w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden">
      <div class="bg-indigo-600 p-8 text-white text-center">
        <h1 class="text-3xl font-black tracking-tight">Yeni Hesap Oluştur</h1>
        <p class="mt-2 text-sm text-indigo-100">Finance uygulamasına kayıt olun ve harcamalarınızı yönetin.</p>
      </div>

      <div class="p-8 space-y-6">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">Hesabınızı oluşturun</h2>
          <p class="mt-2 text-sm text-slate-500">Kullanıcı adı, e-posta ve şifre belirleyerek kaydolabilirsiniz.</p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-slate-700 text-sm font-semibold mb-2">Kullanıcı Adı</label>
            <input v-model="username" type="text" placeholder="Kullanıcı Adı"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>
          <div>
            <label class="block text-slate-700 text-sm font-semibold mb-2">E-posta</label>
            <input v-model="email" type="email" placeholder="you@example.com"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>
          <div>
            <label class="block text-slate-700 text-sm font-semibold mb-2">Şifre</label>
            <input v-model="password" type="password" placeholder="Şifre"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>
          <div>
            <label class="block text-slate-700 text-sm font-semibold mb-2">Şifre Tekrar</label>
            <input v-model="password2" type="password" placeholder="Şifreyi tekrar girin"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>

          <button type="submit" class="w-full rounded-2xl bg-indigo-600 py-3 text-white font-bold uppercase tracking-[0.15em] transition hover:bg-indigo-700">
            Kayıt Ol
          </button>
        </form>

        <div class="text-center text-sm text-slate-500">
          Zaten bir hesabınız var?
          <button @click="router.push('/login')" class="font-semibold text-indigo-600 hover:text-indigo-700">Giriş Yapın</button>
        </div>

        <div v-if="error" class="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-rose-700 text-sm">
          {{ error }}
        </div>
        <div v-if="success" class="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-700 text-sm">
          {{ success }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const username = ref('')
const email = ref('')
const password = ref('')
const password2 = ref('')
const error = ref('')
const success = ref('')
const router = useRouter()
const auth = useAuthStore()

const handleRegister = async () => {
  error.value = ''
  success.value = ''

  if (!username.value || !email.value || !password.value || !password2.value) {
    error.value = 'Lütfen tüm alanları doldurun.'
    return
  }

  if (password.value !== password2.value) {
    error.value = 'Şifreler eşleşmiyor.'
    return
  }

  const result = await auth.register(username.value, email.value, password.value, password2.value)
  if (result) {
    success.value = 'Kayıt başarılı. Giriş sayfasına yönlendiriliyorsunuz.'
    setTimeout(() => router.push('/login'), 1200)
  } else {
    error.value = 'Kayıt başarısız. Lütfen bilgilerinizi kontrol edin.'
  }
}
</script>
