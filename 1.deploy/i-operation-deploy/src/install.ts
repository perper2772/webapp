//基础组件
import { usePinia, useElementPlus, useVueGridLayout } from '@e-hit/shared--installs'
//公共模块
import directives from '@e-hit/shared--directives'
//应用模块
import { useIContext, useIOperation, useEventBus } from '@e-hit/shared--installs'
import { APP_GLOBAL } from '@e-hit/shared--constants'
//基础路由
import router from './router/index.js'
export default (app: any) => {
  //事件总线
  app.use(useEventBus)
  //基础组件
  app.use(usePinia)
  app.use(useElementPlus)
  app.use(useVueGridLayout)

  //公共模块
  app.use(directives)
  //注册应用
  app.use(useIContext)
  app.use(useIOperation)
  //注册路由
  app.use(router)

  /*
  if (import.meta.env.DEV) {
    APP_GLOBAL.CONFIG.BASE_URL = 'http://localhost:8020'
  } else {
    APP_GLOBAL.CONFIG.BASE_URL = window.location.protocol + '//' + window.location.host
  }
  */
}
