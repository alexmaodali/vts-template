<template>
  <div class="flex items-center justify-center h-[80vh] flex-col space-y-10">
    <div class="text-[100px] text-[#3af0a1]">SUCCESS</div>
    <div>
      <button @click="increment" class="cursor-pointer bg-white border-[1px] w-[200px] h-[40px] rounded-md">{{ count }}</button>
      <button class="ml-8 cursor-pointer bg-teal-300 w-[200px] h-[40px] rounded-md">DoubleCount: {{ doubleCount }}</button>
    </div>
    <div class="grid grid-cols-4 gap-x-10">
      <div class="w-[200px] h-[200px] rounded-md bg-[#00AEEC] flex items-center justify-center text-2xl">DaisyUI</div>
      <div class="w-[200px] h-[200px] rounded-md bg-[#ecd45c] flex items-center justify-center text-2xl">Pinia</div>
      <div class="w-[200px] h-[200px] rounded-md bg-[#25c513ce] flex items-center justify-center text-2xl">
        <el-button type="primary"><el-icon><Menu /></el-icon> ElementPlus</el-button>
      </div>
      <div class="w-[200px] h-[200px] rounded-md bg-[#00AEEC] flex items-center justify-center text-2xl">section1</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTestStore } from '@/stores/test-store'
import { storeToRefs } from 'pinia'

const testStore = useTestStore()
// 变量要使用storeToRefs
const { count, doubleCount } = storeToRefs(testStore)
// 方法可以直接结构
const { increment } = testStore
</script>

<style lang="scss" scoped></style>
