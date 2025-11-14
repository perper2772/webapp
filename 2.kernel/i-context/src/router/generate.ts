import { useViewStore, useSessionStore } from '@e-hit/shared--stores'
import { getUrlParam, GET_LOGON } from '@e-hit/shared--utils'
import type { MenuItem } from './components/menu'
import { cachedComponents } from '../views/index'
import { h, markRaw } from 'vue'

// 设置浏览器标题
export const formatTilte = (route) => {
  try {
    const SessionStore = useSessionStore()
    if (!SessionStore.GET_LOGON()['USER.NAME']) return (document.title = window.APP_GLOBAL?.CONFIG.APP_NAME)
    document.title = `${SessionStore?.GET_LOGON()['EMP.NAME']} ${!!SessionStore.GET_LOGON().deptName ? SessionStore.GET_LOGON().deptName : SessionStore.GET_LOGON()['DEP.NAME']
      } ${SessionStore.GET_LOGON()['ROLE.NAME']}`
  } catch (err) {
    console.warn('获取信息失败', err)
    document.title = window.APP_GLOBAL?.CONFIG.APP_NAME
  }
}

export const generateQuery = (urParams: string) => {
  // item.extensionFields.urlParams.includes('?') ? item.extensionFields.urlParams ? generateQuery(item.extensionFields.urlParams) : {}
  const urlParams = getUrlParam('', urParams)
  return { ...urlParams }
}

// 系统页面解析
const systemComponentRender = (item: MenuItem) => {
  return new Promise((resolve) => {
    const isKeepAlive = item.menuKeepAlive
    import('../views/display/view-resolver.vue').then((mod: Record<string, any>) => {
      const BaseComp: Record<string, any> = mod.default
      let pathUrl = ''
      try {
        pathUrl = item.appView?.appViewUnits?.[0].modPath
        pathUrl = pathUrl.replace(/^.*\/([^\/]+)\.vue$/, "$1")
      } catch (err) {
        console.warn('解析路径失败', err)
      }
      // 动态生成唯一 name
      const compName = `${BaseComp.__hmrId || 'Resolver'}-${pathUrl}`
      const WrappedComp = {
        name: compName,
        setup(props: any, { attrs, slots }) {
          return () => h(BaseComp, attrs, slots)
        }
      }
      if (isKeepAlive && !cachedComponents.value.includes(compName)) {
        cachedComponents.value.push(compName)
      }
      resolve(markRaw(WrappedComp))
    })
  })
}

const formatComponentType = (item: MenuItem) => {
  return systemComponentRender(item)
}

export const formationRoute = async (item: any, query = {}) => {
  // query为动态生成诊疗页面
  let canclose = true
  const { pathId, titleName }: { pathId?: string; titleName?: string } = query || {}

  // query 参数
  let queryParams = item.extensionFields ? generateQuery(JSON.parse(item.extensionFields).urlParams) : {}

  // 路由path
  const path = '/' + item.menuCode + (pathId ? '/' + pathId : '')

  if (item.extensionFields) {
    try {
      const urlParamsStr = JSON.parse(item.extensionFields).urlParams
      if (urlParamsStr?.includes('?')) {
        queryParams = generateQuery(urlParamsStr)
      }
    } catch (err) {
      console.warn('extensionFields 解析失败', err)
    }
  }
  // const path = `${route.meta.view?.appView?.appCode}${route.path}`
  const componet = await formatComponentType(item)
  // 当有 pathId 时， 为路由url传参， 不需要 加入到 query,页面获取路由参数即可
  const isResolveQuery = pathId ? { ...queryParams } : { ...queryParams, ...query }

  const route = {
    code: item.menuCode + (pathId || ''),
    name: item.menuCode + (pathId || ''),
    path: path,
    home: false,
    meta: {
      title: (titleName || '') + item.menuName,
      icon: item.menuIcon,
      url: item.appView?.appViewUnits[0].modPath,
      canclose: canclose,
      keepAlive: item.menuKeepAlive, // item.menuKeepAlive,
      openType: item.menuOpen,
      visible: true,
      view: item,
      viewLplan: item.appView?.viewLplan,
      query: isResolveQuery,
      ...query,
    },
    component: componet,
  }

  // 是否是设置的主页
  const homeCode = GET_LOGON()['ROLE.HOME']
  if (homeCode && item.menuCode == homeCode) {
    route.path = ''
    route.name = homeCode
    route.home = true
    route.meta.canclose = false
  }

  return new Promise((resolve, reject) => {
    resolve(route)
  })
}

// 根据路由类型，跳转处理
const jumpbyRouteType = (route: any, router: any) => {
  const ViewStore = useViewStore()
  //页签
  if (route.meta.openType == 'VF') {
    // 当不是home时， 添加到页签
    // if (!route.home) {
      ViewStore.ADD_TAB_VIEWS(route)
    // }
    if (!window.__MICRO_APP_ENVIRONMENT__) {
      router.push({ name: route.name, query: route.meta.query })
      return
    }
  }
  //弹窗
  if (route.meta.openType == 'WIN') {
    ViewStore.ADD_WIN_VIEWS(route)
  }
  //新窗口
  if (route.meta.openType == 'BRO') {
    //地址需要处理
    const url = router.resolve(route)
    let _url = url.href
    let _title = route.meta.title
    let _width = window.screen.availWidth * 0.9
    let _height = window.screen.availHeight * 0.8
    let iTop = (window.screen.availHeight - 10 - _height) / 2
    let iLeft = (window.screen.availWidth - 10 - _width) / 2
    window.open(
      _url,
      _title,
      'height=' +
      _height +
      ',,innerHeight=' +
      _height +
      ',width=' +
      _width +
      ',innerWidth=' +
      _width +
      ',top=' +
      iTop +
      ',left=' +
      iLeft +
      ',resizable=yes,scrollbars=yes'
    )
  }
}

//动态生成路由
export function generateRoute(code: string, query = {}, keepAlive?: boolean, router?: any, home?: boolean) {
  return new Promise((resolve, reject) => {
    const ViewStore = useViewStore()
    const menuKV = ViewStore.GET_KV()
    if (!menuKV[code])
      return console.warn('不存在路由配置:', code, `如需打开页面是跳转 tab页面， 则需在系统配置组件等相关操作！！！`)
    // 当手动传入时，根据传入参数设置是否缓存
    if (keepAlive) {
      menuKV[code].menuKeepAlive = true
    }
    console.log('getRoutes', router.getRoutes())

    formationRoute(menuKV[code], query).then((route: any) => {
      if (router.hasRoute(code)) {
        // 根据路由类型，跳转处理
        jumpbyRouteType(route, router)
      } else {
        //新窗口添加根路由
        if (route.meta.openType == 'WIN') {
          route.name = 'ViewWindow'
          route.path = '/ViewWindow'
          router.addRoute(route)
        } else {
          router.addRoute('index', route)
        }
        // 根据路由类型，跳转处理
        jumpbyRouteType(route, router)
      }
      resolve(true)
    })
  })
}

//  重定向到刷新前的路由页面
export const redirectPathFn = (router: any) => {
  if (sessionStorage.redirectPath) {
    const redirectPath:any = JSON.parse(sessionStorage.redirectPath)
    refreshDirection(router, redirectPath)
    sessionStorage.removeItem('redirectPath')
  }
}

// 刷新后，设置的有主页时未注册需要手动重新注册一下
export const registerHome = (router: any) => {
  if (router.hasRoute('home')) return
  const indexRoute = router.getRoutes().find((item: any) => item.name === 'index')

  // 手动注册有主页时未注册主页路由
  if (indexRoute.children.length === 0) {
    const ViewStore = useViewStore()
    const menuKV = ViewStore.GET_KV()
    const homeCode = GET_LOGON()['ROLE.HOME']
    if (homeCode && menuKV[homeCode]) {
      formationRoute(menuKV[homeCode]).then((route: any) => {
        route.path = ''
        route.name = 'home'
        route.home = true
        router.addRoute('index', route)

        // 手动注册主页路由到index路由下后，是否有缓存的路由，动态生成改路由，则刷新到该路由（主要是野蛮刷新之后，重新定向到刷新前的路由页面）
        redirectPathFn(router)
      })
    }else{
      // 没有 homeCode 需要手动注册主页，看是否有缓存的路由，动态生成改路由，则刷新到该路由
      redirectPathFn(router)
    }
  }else {
    // 如果有缓存的路由，动态生成改路由，则刷新到该路由（主要是野蛮刷新之后，重新定向到刷新前的路由页面）
    redirectPathFn(router)
  }
}

// 刷新后重新定向到 url 地址上的 路由
export const refreshDirection = (router: any, redirectPath?:any) => {
  const ViewStore = useViewStore()
  const menuKV = ViewStore.GET_KV()

  // 截取 ？之前
  const path = redirectPath?.path || window.location.hash.substring(2)?.replace(/\?.*/, '')

  // 重新加载query参数
  const query = redirectPath?.query || generateQuery(window.location.href) || {}
  const route = menuKV[path]

  // 刷新从菜单menuKV中没有匹配到当前路由时， 缓存到 sessionStorage 中， 等待异步获取了菜单然后再解析
  if(!route && !!path && path != 'index') sessionStorage.redirectPath = JSON.stringify({ path, query,})

  // 匹配到路由时，根据路由类型，动态生成路由
  if (route) {
    return generateRoute(path, query, route?.menuKeepAlive || false, router)
  } else {
    // 没有找到时，返回到首页
    return Promise.resolve(false)
  }
}
