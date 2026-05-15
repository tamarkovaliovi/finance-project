<template>
  <div class="min-h-screen bg-[#F0F2F5] p-4 sm:p-8 pb-32">
    <div class="max-w-2xl mx-auto space-y-6">
      
      <div class="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden">
        <div class="relative z-10">
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-xl font-black tracking-tight uppercase text-indigo-400">Harcama Analizi</h3>
            <PieChartIcon class="w-6 h-6 text-slate-500" />
          </div>
          
          <div class="flex items-end gap-2">
            <h2 class="text-4xl font-black text-white">{{ Math.abs(financeStore.totalExpense) }}₺</h2>
            <p class="text-slate-400 text-xs font-bold mb-1.5 uppercase tracking-widest">Aylık Gider</p>
          </div>
        </div>
        <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl"></div>
      </div>

      <div class="bg-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white">
        <div class="h-[300px] relative">
          <Doughnut :data="computedChartData" :options="chartOptions" />
          
          <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dağılım</span>
            <span class="text-lg font-black text-slate-800 leading-none">%100</span>
          </div>
        </div>
      </div>

      <div class="bg-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white">
        <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 class="text-lg font-bold text-slate-800 uppercase tracking-tight">Finans Ekleme Bölümü</h3>
            <p class="mt-1 text-sm text-slate-500">Harcamalarınızı ve gelirlerinizi eklemek için finans sayfasına gidin.</p>
          </div>
          <button @click="router.push('/finance')" type="button"
            class="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
            Finans Sayfasına Git
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-3">
        <div v-for="(val, index) in categoryData" :key="index" 
          class="bg-white p-4 rounded-3xl flex items-center justify-between border border-white shadow-sm hover:border-indigo-100 transition-all">
          <div class="flex items-center gap-3">
            <div :style="{ backgroundColor: chartColors[index] }" class="w-3 h-3 rounded-full shadow-sm"></div>
            <span class="text-sm font-bold text-slate-700">{{ categories[index] }}</span>
          </div>
          <p class="font-black text-sm text-slate-900">{{ val }}₺</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Doughnut } from 'vue-chartjs'
import { useFinanceStore } from '../stores/finance'
import { PieChartIcon } from 'lucide-vue-next'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, CategoryScale } from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale)

const router = useRouter()
const financeStore = useFinanceStore()
const categories = ['Gıda', 'Kira & Faturalar', 'Eğlence', 'Alışveriş', 'Diğer']
const chartColors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#94a3b8']

const categoryData = computed(() => {
  return categories.map(cat => {
    return financeStore.transactions
      .filter(t => t.category === cat && t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0)
  })
})

const computedChartData = computed(() => {
  return {
    labels: categories,
    datasets: [{
      backgroundColor: chartColors,
      hoverOffset: 20,
      borderWidth: 0,
      borderRadius: 10,
      spacing: 5,
      data: categoryData.value
    }]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false 
    },
    tooltip: {
      backgroundColor: '#1e293b',
      titleFont: { size: 14, weight: 'bold' },
      padding: 12,
      cornerRadius: 12,
      displayColors: true
    }
  },
  cutout: '75%'
}
</script>