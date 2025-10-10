import { createApp } from 'vue'
import App from './App.vue'

// 公共css样式
import '@e-hit/kernel--i-context/styles/index.scss'
import './styles/index.scss'
import '../public/font.scss' //字体

//依赖安装
import install from './install'
const app = createApp(App)
install(app)
app.mount('#app')

