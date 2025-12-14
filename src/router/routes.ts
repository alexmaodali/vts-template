import type { RouteRecordRaw } from 'vue-router'
import Test from '@/views/test/index.vue'

const routes: RouteRecordRaw[] = [
  { path: '/',     redirect:  '/test' },
  { path: '/test', name: 'Test', component: Test },
]

export default routes
