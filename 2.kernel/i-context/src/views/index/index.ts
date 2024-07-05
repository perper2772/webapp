import { useViewStore } from '@e-hci/shared--stores'
import { tool } from '@e-hci/shared--utils'

export function generateMenu(menuAry: any) {
  const ViewStore = useViewStore()
  ViewStore.CLEAR_VIEWS()
  const menuTree = tool.conv2Tree(menuAry, 'MENU_ID', 'MENU_PID', '')
  const menuKV = generateKV(menuAry)
  ViewStore.SET_MENU(menuAry)
  ViewStore.SET_TREE(menuTree)
  ViewStore.SET_KV(menuKV)
  return menuTree
}
const generateKV = function (data: any) {
  let kv: any = {}
  for (var i = 0; i < data.length; i++) {
    const row = data[i]
    if (!kv[row['MENU_CODE']]) {
      kv[row['MENU_CODE']] = row
    }
  }
  return kv
}

//动态生成路由
export function generateRoute(router: any, code: any, keepAlive: boolean) {
  const ViewStore = useViewStore()
  const menuKV = ViewStore.GET_KV()
  new Promise((resolve, reject) => {
    if (!menuKV[code]) {
      console.log('不存在路由配置:' + code)
    }
    const item: any = menuKV[code]
    if (item.MENU_KEEP == 'Y') {
      keepAlive = true
    }
    let route = {
      code: item.MENU_CODE,
      name: item.MENU_CODE,
      path: '/' + item.MENU_CODE,
      meta: {
        title: item.MENU_NAME,
        icon: item.MENU_ICON,
        keepAlive: keepAlive,
        openType: item.MENU_OPEN,
        visible: true,
        view: item.MENU_VIEW,
        canclose: true
      },
      //component:() => import('../display/view-resolver.vue'),
      query: { view: tool.EncryptB64(JSON.stringify(item.MENU_VIEW)) }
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
      if (route.meta.openType == 'TAB') {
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
