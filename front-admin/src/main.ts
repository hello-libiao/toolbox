import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import route from '@/router/index'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

createApp(App).use(route)
.use(createPinia())
.use(ElementPlus)
.mount('#app')
