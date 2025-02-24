import { generateRoute, formatTilte, refreshDirection } from './generate.ts'
import { useViewStore } from '@e-hit/shared--stores'
import { createRouter, createWebHashHistory } from 'vue-router'

let baseRouter: any = createRouter({
  history: createWebHashHistory(),
  routes: [],
})
export function createBaseRouter(constRouter?: []) {
  return baseRouter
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
