import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router'
import '@/assets/css/global.css'
import '@/assets/css/daisyui.css'
import pinia from './utils/pinia'
import ElementPlus from 'element-plus'
import '@/assets/css/el-custom-message.css'
import 'element-plus/dist/index.css'
import useElementPlusIconsVue from './utils/use-element-icon'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(ElementPlus, { message: { duration: 1000 } })
useElementPlusIconsVue(app)

app.mount('#app')
