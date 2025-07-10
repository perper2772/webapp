import DefaultTheme from 'vitepress/theme'
import ElementPlus from 'element-plus'
import '@e-hit/kernel--i-context/styles/index.scss'

import '../styles/app.scss'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
// import locale from 'element-plus/lib/locale/lang/zh-cn'
// 图标并进行全局注册
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import { useComponents } from './useComponents'
// import { http } from '@e-hit/shared--utils'

// 基于element-plus二次封装基础组件
// import svmp from '@e-hit/shared--modules'
import '@e-hit/shared--modules/lib/style.css'
// import svmps from 'svmp'
// import '../../public/css/index.css'

export default {
  ...DefaultTheme,
  enhanceApp(ctx) {
    DefaultTheme.enhanceApp(ctx)
    // 注册ElementPlus
    useComponents(ctx.app)

    // document.documentElement.style.setProperty('--v-primary-backgroud-color', 'red')

    ctx.app.use(ElementPlus, {
      // locale, // 语言设置
      size: 'small',
    })

    // 注册所有图标
    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      ctx.app.component(key, component)
    }

    // 全局注册基础组件
    // ctx.app.use(svmp)
    // ctx.app.config.globalProperties.$http = http
  },
}
