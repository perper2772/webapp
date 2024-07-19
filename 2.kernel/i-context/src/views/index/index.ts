import { baseHttp } from '@e-hci/shared--installs'
import { useViewStore } from '@e-hci/shared--stores'
import { tool, GET_LOGON, GET_APP_CONFIG, func, message, getUrlParam } from '@e-hci/shared--utils'
import { themeConfigSet } from '../login/Initializer'

// 获取系统配置信息
const GetAppConfig = function () {
  const LOGON = GET_LOGON()
  if (LOGON) {
    const config = GET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'])
    if (config) func.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)
  }

  const url = APP_GLOBAL.API['BASE']['app-config-query']
  const params = { userId: LOGON['USER.ID'], roleId: LOGON['ROLE.ID'] }

  baseHttp.requestJSON('post', url, params).then((response) => {
    if (response.data) {
      const config = JSON.parse(response.data.sdata)
      if (config) {
        func.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)

        if (config.theme) themeConfigSet(config.theme)
      } else {
        message('获取用户设置失败,将使用默认设置.', 'info')
        const config = func.GET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'])
        func.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)
      }
    }
  })
}

export const initApp = () => {
  const ViewStore = useViewStore()

  const LOGON = func.GET_LOGON()
  let home = ''
  if (LOGON) {
    home = LOGON['ROLE.HOME']
  }
  GetAppConfig()

  //初始化无数据使用该内置配置维护数据
  //generateMenu(Menu_Ary);
  //打开首页
  //if (home) generateRoute(home,true)

  // 使用缓存的数据
  // if (ViewStore.GET_MENU().length) return
  const url = APP_GLOBAL.API['BASE']['role-menu-query']
  const params = { role_id: LOGON['ROLE.ID'], wf_id: LOGON['ROLE.WF'] }
  return baseHttp.request('post', url, params).then((response) => {
    const Menu_Ary = response.data
    generateMenu(Menu_Ary)

    // 当 tab 没有标签时，跳转设置的首页
    if (!ViewStore.GET_TAG_VIEWS().length) {
      // if (home) generateRoute(home, {}, true)
    }
  })
}

export const generateMenu = async (menuAry) => {
  const ViewStore = useViewStore()
  ViewStore.SET_MENU(menuAry)

  // menuAry = TransformObjectToRoute()

  const menuTree = generateTree(menuAry, '')
  // const menuTree = generateTree(menuAry, 'menuId', 'menuPid', '') //generateTree(menuAry, '')

  const menuKV = generateKV(menuAry)
  ViewStore.SET_TREE(menuTree)
  ViewStore.SET_KV(menuKV)
}

const forappView = (item, it) => {
  const ViewStore = useViewStore()
  const modules = ViewStore.GET_MODULES()
  return new Promise((resolve, reject) => {
    //query为动态生成诊疗页面
    let canclose = true
    const { pathId, titleName } = it.query || {}
    const path = `./views/` + it.modPath
    let route = {
      code: item.menuCode + (pathId || ''),
      name: item.menuCode + (pathId || ''),
      path: '/' + item.menuCode + (pathId ? '/' + pathId : ''),
      meta: {
        title: (titleName || '') + item.menuName,
        icon: item.menuIcon,
        url: it.modPath,
        canclose: canclose,
        openType: item.menuOpen,
        visible: true,
        view: item,
        modType: it.modType,
        keepAlive: item.menuKeepAlive,
        modPath: it.modPath,
        viewLplan: it.appView?.viewLplan,
      },
      component: modules[path],
    }

    if (modules[path]) {
      modules[path]().then((mod) => {
        const file = mod.default
        route.component = markRaw(file)
        resolve(route)
      })
    } else {
      // route.component = () => import('@/views/base/assembly/components/404.vue')
      resolve(route)
    }
  })
}

export const TransformObjectToRoute = () => {
  const ViewStore = useViewStore()
  const RouterList = ViewStore.GET_MENU()

  if (!RouterList) return

  RouterList.forEach((item: any) => {
    item.appView?.appViewUnits?.forEach((it) => {
      if (!router.hasRoute(item.menuCode)) {
        forappView(item, it).then((rout) => {
          if (rout) {
            if (item.appView?.viewLplan !== 'single') {
              router.addRoute('view_render', rout)
            } else {
              router.addRoute('index', rout)
            }
          }
        })
      }
    })
  })
  return RouterList
}

const generateTree = (data: [], pid: string | number) => {
  if (!data) return
  let TreeAry: any = [],
    temp
  for (var i = 0; i < data.length; i++) {
    let item = data[i]
    if (data[i].menuPid == pid) {
      temp = generateTree(data, data[i].menuId)
      if (temp.length > 0) {
        item.children = temp
      }
      TreeAry.push(item)
    }
  }
  return TreeAry
}

const generateKV = (data: []) => {
  if (!data) return
  let kv = {}
  for (var i = 0; i < data.length; i++) {
    const row = data[i]
    if (!kv[row['menuCode']]) {
      kv[row['menuCode']] = row
    }
  }
  return kv
}

export const formationRoute = (item, query = {}) => {
  const ViewStore = useViewStore()
  const modules = ViewStore.GET_MODULES()

  // query为动态生成诊疗页面
  let canclose = true
  const { pathId, titleName } = query || {}

  const path = `./views/` + item.appView?.appViewUnits[0].modPath
  let route = {
    code: item.menuCode + (pathId || ''),
    name: item.menuCode + (pathId || ''),
    path: '/' + item.menuCode + (pathId ? '/' + pathId : ''),
    meta: {
      title: (titleName || '') + item.menuName,
      icon: item.menuIcon,
      url: item.appView?.appViewUnits[0].modPath,
      canclose: canclose,
      keepAlive: item.menuKeepAlive,
      openType: item.menuOpen,
      visible: true,
      view: item,
      viewLplan: item.appView?.viewLplan,
      ...query,
    },
    component: modules[path],
  }

  return route
}

//动态生成路由
export function generateRoute(code: string, query = {}, keepAlive: boolean, router: any) {
  const ViewStore = useViewStore()
  const menuKV = ViewStore.GET_KV()
  new Promise((resolve, reject) => {
    if (!menuKV[code]) return console.warn('不存在路由配置:', code)

    const route = formationRoute(menuKV[code], query)

    // 页面是否单独展示
    if (getUrlParam('system')) {
      router.addRoute('index', route)
    }

    if (router.hasRoute(code)) {
      resolve(route)
    } else {
      //新窗口添加根路由
      if (route.meta.openType == 'WIN') {
        route.name = 'ViewWindow'
        route.path = '/ViewWindow'
        router.addRoute(route)
      } else {
        router.addRoute('index', route)
      }
      resolve(route)
    }
  })
    .then((route: any) => {
      //页签
      if (route.meta.openType == 'VF') {
        ViewStore.ADD_TAB_VIEWS(route)
        router.push({ name: route.code })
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

// //动态生成路由
// export function generateRoute(code: string, query = {}, keepAlive: boolean, router: any) {

//   const ViewStore = useViewStore()
//   const menuKV = ViewStore.GET_KV()
//   if (!menuKV[code]) return console.warn('不存在路由配置:', code)

//   console.log(`outprouterut->r`,router)
//   console.log(`output->r`,code)
//   const route = formationRoute(menuKV[code], query)

//   // 页面是否单独展示
//   if (getUrlParam('system')) {
//     router.addRoute('index', route)
//   }

//   if (router.hasRoute(code)) {
//     resolveRoute(route, query, router)
//   } else {
//     //新窗口添加根路由
//     if (route.meta.openType == 'NW') {
//       route.name = 'NewWindow'
//       route.path = '/NewWindow'
//       //route.query={origin:tool.EncryptB64(JSON.stringify(route.meta.view))}
//       router.addRoute(route)
//     } else {
//       console.log('route', route.meta.viewLplan)
//       if (route.meta.viewLplan && route.meta.viewLplan !== 'single') {
//         router.addRoute('view_render', route)
//       } else {
//         router.addRoute('index', route)
//       }
//     }
//     resolveRoute(route, query, router)
//   }
// }

// const resolveRoute = (route, query, router) => {
//   const ViewStore = useViewStore()

//   //页签
//   if (route.meta.openType == 'VF') {
//     // route 就是 当前页面 则无需跳转
//     let _route = router.currentRoute.value
//     if (_route.name === route.name && JSON.stringify(query) === JSON.stringify(_route.query)) return

//     ViewStore.ADD_TAG_VIEWS(route)
//     const isSystem = getUrlParam('system')

//     if (isSystem) {
//       router.push(_route.fullPath)
//     } else {
//       router.push({ name: route.code, query })
//     }
//   }
//   //弹窗
//   if (route.meta.openType == 'VW') {
//     ViewStore.ADD_VW_VIEWS(route)
//   }
//   //新窗口
//   if (route.meta.openType == 'NW') {
//     //地址需要处理
//     const url = router.resolve(route)
//     let _url = url.href
//     let _title = route.meta.title
//     let _width = window.screen.availWidth * 0.9
//     let _height = window.screen.availHeight * 0.8
//     let iTop = (window.screen.availHeight - 10 - _height) / 2
//     let iLeft = (window.screen.availWidth - 10 - _width) / 2
//     window.open(
//       _url,
//       _title,
//       'height=' +
//         _height +
//         ',,innerHeight=' +
//         _height +
//         ',width=' +
//         _width +
//         ',innerWidth=' +
//         _width +
//         ',top=' +
//         iTop +
//         ',left=' +
//         iLeft +
//         ',resizable=yes,scrollbars=yes'
//     )
//   }
// }
