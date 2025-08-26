import { generateRoute, formatTilte, refreshDirection } from './generate.ts'
import { useViewStore, useSessionStore, useAppStore, useNoteStore } from '@e-hit/shared--stores'
import { GET_TOKEN } from '@e-hit/shared--utils'
import { createRouter, createWebHashHistory } from 'vue-router'

const whitePage: string[] = ['tokenParse']

const baseRouter: any = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/tokenParse',
      name: 'tokenParse',
      component: () => import('./components/getInfoByToken.vue'),
    },
  ],
})

// 是否第一次加载，首次加载标识，刷新时会处理
let firstLoading = true
const baseBeforeEachOptions = async (to, from, next) => {
  // 设置浏览器标题
  formatTilte(to)
  if (whitePage.includes(to.name)) {
    next()
  } else {
    if (to.name == 'login') {
      //登录页面重置 Pinia 默认值  清除本地存储值
      resetPinia()
    }

    const SessionStore = useSessionStore()
    if (SessionStore.GET_LOCK() && to.name !== 'login') {
      next(false)
    } else {
      const TOKEN = GET_TOKEN()
      if (!TOKEN && to.name !== 'login') {
        next({ name: 'login' })
      } else {
        if (!from.name && firstLoading) {
          firstLoading =  false
          // 刷新页面时，定位到刷新之前的页面，如果路由未匹配到，则跳转到首页
          const hasReloadingPage = await refreshDirection(baseRouter)
          if (!hasReloadingPage) next({ name: 'index' })
          else next()
        } else {
          next()
        }
      }
    }
  }
}

// 设置路由拦截
export function createBaseRouter(options: any = baseBeforeEachOptions) {
  baseRouter.beforeEach(options)
  return baseRouter
}

function resetPinia() {
  useSessionStore().$reset()
  useViewStore().DEL_ALL_VIEWS()
  useAppStore().$reset()
  useNoteStore().$reset()
  localStorage.clear()

  // 不清空 版本信息
  const version = sessionStorage.getItem('version') || ''
  sessionStorage.clear()
  sessionStorage.setItem('version', version)
}

export const routeJump = (keyCode: string, params: any) => {
  // 微前端环境使用此方法调用主应用的方法
  if (window.__MICRO_APP_ENVIRONMENT__) {
    const { routeJump } = window.microApp.getData()
    routeJump(keyCode, params)
    return
  }
  // 动态匹配workUnitCode，以防workUnitCode改变
  const menuKV = useViewStore().GET_KV()
  let menuItem = { menuKeepAlive: false }
  let menuCode = ''
  const url = keyCode.indexOf('.vue') > -1 ? keyCode : ''

  if (menuKV[keyCode]) {
    menuItem = menuKV[keyCode]
    menuCode = menuKV[keyCode].menuCode
  } else {
    for (let key in menuKV) {
      const list = menuKV[key].appView?.appViewUnits || []
      if (list.length && list[0].modPath.includes(keyCode)) {
        menuItem = menuKV[key]
        menuCode = menuKV[key].menuCode
        break
      }
    }
  }

  if (baseRouter.hasRoute(menuCode)) {
    baseRouter.removeRoute(menuCode)
  }

  // 跳转到医嘱
  generateRoute(menuCode, params, menuItem.menuKeepAlive, baseRouter)
}

export { generateRoute, formatTilte, refreshDirection }
