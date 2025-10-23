import { App, createApp } from 'vue'
import AppComponent from './App.vue'

//依赖安装
import install from './install'
// 公共css样式
import '@e-hit/kernel--i-context/styles/index.scss'
import '@e-hit/kernel--i-context/styles/iconfont/iconfont.js'
// 框架页面代码注入
import { installContext } from '@e-hit/kernel--i-context'
const app: App<Element> = createApp(AppComponent)
install(app)
app.mount('#app')
installContext()
