//基础组件
import { usePinia, useElementPlus, useEcharts, useNaiveUI, useIcons5, useVueGridLayout } from '@e-hit/shared--installs'
//公共模块
import directives from '@e-hit/shared--directives'
//应用模块
import { useIContext, useISystem, useIBdp, useEventBus, useMicroApp } from '@e-hit/shared--installs'
import VModule from '@e-hit/shared--modules'
// import '@e-hit/shared--modules/lib/style.css'
//基础路由
import router from './router/index.js'
import { http } from '@e-hit/shared--utils'
import ElementPlus from 'element-plus'
// console.log('UnivIcon', window)
// window.AAAAAAAAAAAA = {
//   VModule,
//   useElementPlus
// }

window.__MICRO_APP_SHARED__ = {
  VModule,
  ElementPlus,
}

console.log(`output-> as `, ElementPlus)
export default (app: any) => {
  //事件总线
  app.use(useEventBus)
  app.use(VModule, {})
  //基础组件
  app.use(usePinia)
  app.use(useElementPlus)
  app.use(useEcharts)
  app.use(useNaiveUI)
  app.use(useVueGridLayout)
  app.use(useIcons5)
  //公共模块
  app.use(directives)
  //注册应用
  app.use(useIContext)
  app.use(useISystem)
  app.use(useIBdp)
  //注册路由
  app.use(router)
  app.use(useMicroApp)
  app.config.globalProperties.$http = http
  // app.use(useHttp)
}
