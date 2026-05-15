<template>
  <div class="min-h-screen bg-[#F0F2F5] p-4 sm:p-8 font-sans antialiased text-slate-900">
    <div class="max-w-xl mx-auto space-y-6">
      
      <div class="relative bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl overflow-hidden group">
        <div class="relative z-10">
          <div class="flex justify-between items-start">
            <div>
              <p class="text-slate-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-1">Hesap Özeti</p>
              <h2 class="text-4xl font-black tracking-tighter">{{ financeStore.totalBalance }}₺</h2>
            </div>
            <div class="bg-white/10 p-3 rounded-2xl backdrop-blur-md">
              <WalletIcon class="w-6 h-6 text-indigo-400" />
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-3 mt-8">
            <div class="bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-colors">
              <div class="flex items-center gap-2 mb-1">
                <TrendingUpIcon class="w-3 h-3 text-emerald-400" />
                <span class="text-[10px] font-bold text-slate-400 uppercase">Gelir</span>
              </div>
              <p class="text-lg font-bold text-emerald-400">+{{ financeStore.totalIncome }}₺</p>
            </div>
            <div class="bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-colors">
              <div class="flex items-center gap-2 mb-1">
                <TrendingDownIcon class="w-3 h-3 text-rose-400" />
                <span class="text-[10px] font-bold text-slate-400 uppercase">Gider</span>
              </div>
              <p class="text-lg font-bold text-rose-400">{{ financeStore.totalExpense }}₺</p>
            </div>
          </div>
        </div>
        <div class="absolute -right-20 -bottom-20 w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px] group-hover:bg-indigo-600/30 transition-all duration-700"></div>
      </div>

      <div class="bg-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white">
        <h3 class="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800 uppercase tracking-tight">
          <PlusCircleIcon class="w-5 h-5 text-indigo-600" />
          Yeni Kayıt
        </h3>
        
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="space-y-4">
            <div class="relative">
              <input v-model="text" type="text" placeholder="Harcama açıklaması..." 
                class="w-full bg-slate-50 border-2 border-transparent p-4 pl-12 rounded-2xl focus:border-indigo-500/20 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none text-sm font-medium">
              <PenLineIcon class="w-5 h-5 absolute left-4 top-4 text-slate-300" />
            </div>

            <div class="relative">
              <input v-model.number="amount" type="number" placeholder="0.00" 
                class="w-full bg-slate-50 border-2 border-transparent p-4 pl-12 rounded-2xl focus:border-indigo-500/20 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none text-lg font-black text-slate-700">
              <span class="absolute left-4 top-4 font-bold text-slate-300">₺</span>
            </div>
          </div>

          <div class="space-y-3">
            <label class="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Kategori Seçin</label>
            <div class="grid grid-cols-3 gap-2">
              <button v-for="cat in categoryOptions" :key="cat.name" type="button"
                @click="category = cat.name"
                :class="category === cat.name ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 border-indigo-600' : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-200'"
                class="flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all duration-300">
                <component :is="cat.icon" class="w-5 h-5" />
                <span class="text-[10px] font-bold">{{ cat.name }}</span>
              </button>
            </div>
          </div>

          <button class="w-full bg-slate-900 text-white p-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-600 hover:shadow-2xl hover:shadow-indigo-200 transition-all active:scale-[0.97]">
            İşlemi Tamamla
          </button>
        </form>
      </div>

      <div class="space-y-3">
        <div v-for="t in financeStore.filteredTransactions" :key="t.id" 
          class="bg-white p-4 rounded-3xl flex items-center justify-between shadow-sm border border-white hover:border-indigo-100 transition-all group">
          <div class="flex items-center gap-4">
            <div :class="t.amount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'" 
              class="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors group-hover:scale-110 duration-300">
              <component :is="getCategoryIcon(t.category)" class="w-5 h-5" />
            </div>
            <div>
              <p class="font-bold text-slate-800 text-sm tracking-tight">{{ t.text }}</p>
              <p class="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{{ t.category }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="font-black text-sm" :class="t.amount > 0 ? 'text-emerald-600' : 'text-slate-900'">
              {{ t.amount > 0 ? '+' : '' }}{{ t.amount }}₺
            </p>
            <p class="text-[9px] text-slate-300 font-medium">{{ new Date(t.id).toLocaleDateString('tr-TR') }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useFinanceStore } from '../stores/finance'
import { 
  WalletIcon, TrendingUpIcon, TrendingDownIcon, PlusCircleIcon, 
  PenLineIcon, UtensilsIcon, HomeIcon, TicketIcon, ShoppingBagIcon, LayersIcon 
} from 'lucide-vue-next'

const financeStore = useFinanceStore()
const text = ref('')
const amount = ref('')
const category = ref('Diğer')

onMounted(() => {
  if (localStorage.getItem('token')) {
    financeStore.fetchTransactions()
  }
})

const categoryOptions = [
  { name: 'Gıda', icon: UtensilsIcon },
  { name: 'Kira & Faturalar', icon: HomeIcon },
  { name: 'Eğlence', icon: TicketIcon },
  { name: 'Alışveriş', icon: ShoppingBagIcon },
  { name: 'Diğer', icon: LayersIcon }
]

const getCategoryIcon = (catName) => {
  const found = categoryOptions.find(c => c.name === catName)
  return found ? found.icon : LayersIcon
}

const handleSubmit = async () => {
  if (!text.value || amount.value === '') return
  await financeStore.addTransaction({ text: text.value, amount: amount.value, category: category.value })
  text.value = ''; amount.value = ''; category.value = 'Diğer'
}
</script>