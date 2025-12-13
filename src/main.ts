import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router'
import '@/assets/css/global.css'
import '@/assets/css/daisyui.css'
import pinia from './utils/pinia'

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')
