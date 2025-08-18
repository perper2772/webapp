import { useViewStore, useSessionStore } from '@e-hit/shared--stores'
import { getUrlParam, GET_LOGON } from '@e-hit/shared--utils'
import type { MenuItem } from './components/menu'
import { RouterView } from 'vue-router'
import { cachedComponents } from '../views/index'

// 设置浏览器标题
export const formatTilte = (route) => {
  try {
    const SessionStore = useSessionStore()
    if (!SessionStore.GET_LOGON()['USER.NAME']) return (document.title = APP_GLOBAL?.CONFIG.APP_NAME)
    document.title = `${SessionStore?.GET_LOGON()['EMP.NAME']} ${!!SessionStore.GET_LOGON().deptName ? SessionStore.GET_LOGON().deptName : SessionStore.GET_LOGON()['DEP.NAME']
      } ${SessionStore.GET_LOGON()['ROLE.NAME']}`
  } catch (err) {
    console.warn('获取信息失败', err)
    document.title = APP_GLOBAL?.CONFIG.APP_NAME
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
    // const ViewStore = useViewStore()
    // const modules = ViewStore.GET_MODULES()
    const isKeepAlive = item.menuKeepAlive
    import('../views/display/view-resolver.vue').then((mod: Record<string, any>) => {
      const components: Record<string, any> = mod.default
      components.__name = item.menuCode
      if (isKeepAlive && !cachedComponents.value.includes(components.__name)) {
        cachedComponents.value.push(components.__name)
      }
      resolve(components)
      // state.component = markRaw(components)
      // defineAsyncComponent 方法会影响缓存
      // defineAsyncComponent(
      //   () =>
      //     new Promise((resolve, reject) => {
      //       resolve(mod.default)
      //     })
      // )
    })
  })
}

const formatComponentType = (item: MenuItem) => {
  const appCode = item.appView?.appCode
  console.log(`output->item`, item)


  // if (appCode.indexOf('kernel--') !== -1 || appCode.indexOf('internal--') != '-1') {
  return systemComponentRender(item)
  // } 
  return Promise.resolve(() => import('../views/display/view-resolver.vue'))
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

  const componet = await formatComponentType(item)
  // 当有 pathId 时， 为路由url传参， 不需要 加入到 query,页面获取路由参数即可
  const isResolveQuery = pathId ? { ...queryParams } : { ...queryParams, ...query }

  console.log(`output->componet`, componet)
  let route = {
    code: item.menuCode + (pathId || ''),
    name: item.menuCode + (pathId || ''),
    path: path,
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

  return new Promise((resolve, reject) => {
    resolve(route)
  })
}

//动态生成路由
export function generateRoute(code: string, query = {}, keepAlive?: boolean, router?: any) {
  const ViewStore = useViewStore()

  const menuKV = ViewStore.GET_KV()
  new Promise((resolve, reject) => {
    if (!menuKV[code])
      return console.warn('不存在路由配置:', code, `如需打开页面是跳转 tab页面， 则需在系统配置组件等相关操作！！！`)

    formationRoute(menuKV[code], query).then((route: any) => {

      if (router.hasRoute(code)) {
        resolve(route)
      } else {
        //新窗口添加根路由
        if (route.meta.openType == 'WIN') {
          route.name = 'ViewWindow'
          route.path = '/ViewWindow'
          router.addRoute(route)
        } else {
          const path = `${route.meta.view?.appView?.appCode}${route.path}`
          console.log(`path->route`, path)
          // route.path = path
          router.addRoute('index', route)
        }
        resolve(route)
      }
    })
  })
    .then((route: any) => {
      //页签
      if (route.meta.openType == 'VF') {
        ViewStore.ADD_TAB_VIEWS(route)

        console.log('GET_TAB_VIEW', ViewStore.GET_TAB_VIEWS())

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
    })
    .catch((err) => {
      console.log(err)
    })
}

// 刷新后重新定向到 url 地址上的 路由
export const refreshDirection = (router) => {
  const ViewStore = useViewStore()
  const menuKV = ViewStore.GET_KV()

  // 截取 ？之前的路径
  const path = window.location.hash.substring(2)?.replace(/\?.*/, '')

  // 重新加载query参数
  const query = generateQuery(window.location.href) || {}

  const route = menuKV[path]
  const flag = generateRoute(path, query, route?.menuKeepAlive || false, router)

  // 没有找到时，返回到首页
  if (flag === false) return router.push({ name: 'index' })

  return !!route
}
