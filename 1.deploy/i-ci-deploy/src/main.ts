import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import piniaPluginPersist from 'pinia-plugin-persist'

//依赖安装
import install from './install'

// 公共css样式
import '@e-hit/kernel--i-context/styles/index.scss'

const pinia = createPinia()
const app = createApp(App)

install(app)
//基础组件
console.log('piniaPluginPersist', pinia)
pinia.use(piniaPluginPersist)
app.use(pinia)

app.mount('#app')
