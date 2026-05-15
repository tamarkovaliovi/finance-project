<template>
  <div class="max-w-xl mx-auto space-y-6 flex flex-col">
    
    <div class="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
      <div class="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white text-3xl font-black mb-4">
        {{ auth.user?.username?.[0]?.toUpperCase() || 'T' }}
      </div>
      
      <h2 class="text-2xl font-black text-slate-800">{{ auth.user?.username }}</h2>
      <p class="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Finance Manager</p>
      
      <div class="flex gap-3 mt-6 w-full">
        <div class="flex-1 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <p class="text-[10px] font-bold text-slate-400 uppercase">Hesap</p>
          <p class="text-sm font-bold text-indigo-600">Premium</p>
        </div>
        <div class="flex-1 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <p class="text-[10px] font-bold text-slate-400 uppercase">Durum</p>
          <p class="text-sm font-bold text-emerald-600">Aktif</p>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
      <button @click="router.push('/')" class="w-full flex items-center justify-between p-5 hover:bg-slate-50 border-b border-slate-50">
        <div class="flex items-center gap-4">
          <LayoutDashboardIcon class="w-5 h-5 text-indigo-600" />
          <span class="font-bold text-slate-700">Paneli Görüntüle</span>
        </div>
        <ChevronRightIcon class="w-5 h-5 text-slate-300" />
      </button>

      <button @click="handleLogout" class="w-full flex items-center justify-between p-5 hover:bg-rose-50">
        <div class="flex items-center gap-4">
          <LogOutIcon class="w-5 h-5 text-rose-600" />
          <span class="font-bold text-rose-600">Güvenli Çıkış</span>
        </div>
        <ChevronRightIcon class="w-5 h-5 text-rose-200" />
      </button>
    </div>

    <p class="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-4">
      FINANCEAPP V2.0 • 2026
    </p>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import { LayoutDashboardIcon, LogOutIcon, ChevronRightIcon } from 'lucide-vue-next'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  auth.logout()
  router.push('/login')
}
</script>