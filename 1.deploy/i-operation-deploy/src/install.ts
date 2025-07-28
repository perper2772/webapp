//基础组件
import { usePinia, useElementPlus, useEventBus } from '@e-hit/shared--installs'
//公共模块
import directives from '@e-hit/shared--directives'
//基础路由
import router from './router/index.js'
export default (app: any) => {
  //事件总线
  app.use(useEventBus)
  //基础组件
  app.use(usePinia)
  app.use(useElementPlus)

  app.use(directives)
  //注册路由
  app.use(router)
}
