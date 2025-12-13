import message from '@/utils/message'
import { defineStore } from 'pinia'
import { acceptHMRUpdate } from 'pinia'
import { computed, ref } from 'vue'

export const useTestStore = defineStore('testStore', () => {
  const count = ref(0)

  const doubleCount = computed(() => count.value * 2)

  function increment() {
    count.value++
    message.success('congratulation!')
  }

  return {
    count,
    increment,
    doubleCount
  }
})

// 热更新支持
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useTestStore, import.meta.hot))
}
