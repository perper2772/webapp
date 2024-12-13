import { App, createApp } from 'vue'
import AppComponent from './App.vue'

//依赖安装
import install from './install'
// 公共css样式
import '@e-hit/kernel--i-context/styles/index.scss'

const app: App<Element> = createApp(AppComponent)
install(app)
app.mount('#app')
