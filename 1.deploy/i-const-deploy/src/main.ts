import { createApp } from 'vue'
import App from './App.vue'
import '@/styles/index.scss'

// 引入框架基本样式
import { layoutScss } from '@e-hci/kernel--i-context'

//依赖安装
import install from './install'
const app = createApp(App)
install(app)
app.mount('#app')
