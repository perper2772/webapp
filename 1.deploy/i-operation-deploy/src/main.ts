import { createApp } from 'vue'
import App from './App.vue'
import './styles/index.scss'
//依赖安装
import install from './install'

// 公共css样式
import '@e-hit/kernel--i-context/styles/index.scss'
import { installContext } from '@e-hit/kernel--i-context'

const app = createApp(App)
install(app)
app.mount('#app')

installContext()
