import { useViewStore } from '@e-hci/shared--stores'
import { getUrlParam } from '@e-hci/shared--utils'

export const formationRoute = (item: any, query = {}) => {
  const ViewStore = useViewStore()
  const modules = ViewStore.GET_MODULES()

  // query为动态生成诊疗页面
  let canclose = true
  const { pathId, titleName }: { pathId?: string; titleName?: string } = query || {}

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
      keepAlive: true, // item.menuKeepAlive,
      openType: item.menuOpen,
      visible: true,
      view: item,
      viewLplan: item.appView?.viewLplan,
      ...query,
    },
    component: () => import('../views/display/view-resolver.vue'),
  }

  return route
}

//动态生成路由
export function generateRoute(code: string, query = {}, keepAlive?: boolean, router?: any) {
  const ViewStore = useViewStore()

  console.log(`output->@e-hci/shared--stores`, ViewStore)
  const menuKV = ViewStore.GET_KV()
  console.log(`menuKV`, menuKV)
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
