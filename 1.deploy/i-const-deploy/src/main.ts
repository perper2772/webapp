import { createApp } from 'vue'
import App from './App.vue'

//依赖安装
import install from './install'
// 公共css样式
import '@e-hit/kernel--i-context/styles/index.scss'
import '@e-hit/kernel--i-context/styles/iconfont/iconfont.js'

// 框架页面代码注入
import { installContext } from '@e-hit/kernel--i-context'

const app = createApp(App)
install(app)
app.mount('#app')

// 系统页面初始化， 需要在app挂载之后执行
installContext()
