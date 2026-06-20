<template>
  <div class="flex items-center justify-center h-[100vh] flex-col space-y-10 bg-[#f4f4f4]">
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
      <div class="w-[200px] h-[200px] rounded-md bg-[#e6873f] flex items-center justify-center text-2xl">TypeScript</div>
      <div class="w-[200px] h-[200px] rounded-md bg-[#e6873f] flex items-center justify-center text-2xl"><Camera /></div>
    </div>
    <div>
      <el-button @click = "message.primary('普通消息')" type = "primary" size="large">普通消息</el-button>
      <el-button @click = "message.success('成功消息')" type = "success" size="large">成功消息</el-button>
      <el-button @click = "message.warning('警告消息')" type = "warning" size="large">警告消息</el-button>
      <el-button @click = "message.error  ('错误消息')" type = "danger"  size="large">错误消息</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTestStore } from '@/stores/test-store'
import message from '@/utils/message';
import { Camera } from '@lucide/vue';
import { storeToRefs } from 'pinia'

const testStore = useTestStore()
// 变量要使用storeToRefs
const { count, doubleCount } = storeToRefs(testStore)
// 方法可以直接结构
const { increment } = testStore
</script>

<style lang="scss" scoped></style>
