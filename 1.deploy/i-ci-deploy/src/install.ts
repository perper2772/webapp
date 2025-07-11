//基础组件
import { usePinia, useElementPlus, useIContext, useISystem, useIBdp, useEventBus, useMicroApp } from '@e-hit/shared--installs'
//公共模块
import directives from '@e-hit/shared--directives'
//应用模块
import VModule from '@e-hit/shared--modules'
import '@e-hit/shared--modules/dist/style.css'
import { useViewStore, useSessionStore } from '@e-hit/shared--stores'
//基础路由
import router from './router/index.js'
import { http } from '@e-hit/shared--utils'
import ElementPlus from 'element-plus'

window.__MICRO_APP_SHARED__ = {
  VModule,
  ElementPlus,
}

console.log(`outputinstall`)

export default (app: any) => {
  //事件总线
  app.use(useEventBus)
  app.use(VModule, {})
  //基础组件
  app.use(usePinia)

  // setTimeout(() => {

  const aaa = useSessionStore()
  console.log(`output->aaa`, aaa)
  // }, 500)

  app.use(useElementPlus)
  // app.use(useVueGridLayout)
  //公共模块
  app.use(directives)
  //注册应用
  setTimeout(() => {
    app.use(useIContext)
    app.use(useISystem)
    app.use(useIBdp)
  }, 2000)
  //注册路由
  app.use(router)
  app.use(useMicroApp)
  app.config.globalProperties.$http = http
  // app.use(useHttp)
}
