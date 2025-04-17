import microApp from '@micro-zoe/micro-app'
import { useViewStore, useAppStore, useSessionStore, useGlobalStore } from '@e-hit/shared--stores'
import { APP_GLOBAL } from '@e-hit/shared--constants'
//import {tool,func} from "@e-hit/shared--utils"

export const MICRO_APP = microApp
//主应用启动
export function MA_INIT_MAIN() {
  microApp.start({
    iframe: true, // 全局开启iframe沙箱，默认为false
    inline: false, // 全局开启内联script模式运行js，默认为false
    destroy: false, // 全局开启destroy模式，卸载时强制删除缓存资源，默认为false
    ssr: false, // 全局开启ssr模式，默认为false
    disableScopecss: false, // 全局禁用样式隔离，默认为false
    disableSandbox: false, // 全局禁用沙箱，默认为false
    'disable-scopecss': false, // 全局禁用样式隔离，默认为false
    'disable-sandbox': false, // 全局禁用沙箱，默认为false
    'keep-alive': false, // 全局开启保活模式，默认为false
    'disable-memory-router': false, // 全局关闭虚拟路由系统，默认值false
    'keep-router-state': false, // 子应用在卸载时保留路由状态，默认值false
    'disable-patch-request': false, // 关闭子应用请求的自动补全功能，默认值false
    //iframeSrc: location.origin, // 设置iframe沙箱中iframe的src地址，默认为子应用所在页面地址
    customProxyDocumentProps: new Map([
      //忽略 document.title 执行
      ['title', (value) => {}],
    ]),
    globalAssets: {
      js: [
        // 如果 Element Plus 通过 CDN 引入，直接填写 CDN 地址
        // 'https://unpkg.com/element-plus@2.x.x/dist/index.full.js'
        '../../../../node_modules/element-plus',
        './aaaa.js',
        '/node_modules/element-plus',
      ],
      css: [
        // Element Plus 的 CSS 文件
        '/node_modules/element-plus/dist/index.css',
        '@e-hit/kernel--i-context/styles/index.scss',
      ],
    },
  })
}
//初始化子应用数据
export function MA_SYNC_DATA(microAppId: string) {
  return new Promise((resolve, reject) => {
    //复制主应用状态 ==> 子应用
    const store = useGlobalStore()
    const data = {
      key: 'SET_GLOBALSTORE',
      value: store.GET_GLOBAL(),
    }
    MA_SET_DATA(microAppId, data, null).then((res) => {
      resolve(res)
    })
  })
}
export function MA_SET_DATA(microAppId: string, data: any, callback: any) {
  return new Promise((resolve, reject) => {
    microApp.forceSetData(microAppId, data, (res: any) => {
      if (typeof callback == 'function') {
        resolve(res)
      } else {
        resolve(null)
      }
    })
  })
}
export function MA_SET_NAV(microAppId: string, path: string) {
  //推送数据约定格式,子应用根据KEY做处理:{key:string,value:any}
  return new Promise((resolve, reject) => {
    const data = {
      key: 'SET_NAV_PATH',
      value: path,
    }
    MA_SET_DATA(microAppId, data, null).then((res) => {
      resolve(res)
    })
  })
}
//监听子应用数据
export function MA_WACTH_DATA(microAppId: string, callback: any) {
  if (typeof callback == 'function') {
    microApp.addDataListener(microAppId, callback)
  }
}
//注册全局方法给子应用使用   window.top.APP_GLOBAL.FUNC['GET_VIEWSTORE']()
export function MA_INIT_ACTION(microAppId: any) {
  APP_GLOBAL.FUNC['GET_VIEWSTORE'] = function () {
    return useViewStore()
  }
  APP_GLOBAL.FUNC['GET_APPSTORE'] = function () {
    return useAppStore()
  }
  APP_GLOBAL.FUNC['GET_SESSIONSTORE'] = function () {
    return useSessionStore()
  }
  APP_GLOBAL.FUNC['GET_GLOBALSTORE'] = function () {
    return useGlobalStore()
  }
}
//监听 store
export function MA_WACTH_GLOBALSTORE(microAppId: string) {
  const store = useGlobalStore()
  const subscribe = store.$subscribe(
    (mutation, state) => {
      const data = {
        key: 'SET_GLOBALSTORE',
        value: state.GLOBAL,
      }
      MA_SET_DATA(microAppId, data, null)
    },
    { detached: false }
  )
  return subscribe
}

// 子应用触发主应用路由跳转
export const routeJump = (value: string, query: any = {}) => {
  if (window) {
    window?.microApp.forceDispatch({
      type: 'ROUTEJUMP',
      value,
      query,
    })
  }
}

export const disPatchData = (data) => {
  if (typeof data !== 'object') return console.warn('data must be object')
  if (Array.isArray(data)) return console.warn('data must be object, But get array')
  if (window.microApp) {
    window?.microApp.forceDispatch(data)
  }
}

export default {
  MA_INIT_MAIN,
  MA_SYNC_DATA,
  MA_SET_DATA,
  MA_SET_NAV,
  MA_WACTH_DATA,
  MA_INIT_ACTION,
  MA_WACTH_GLOBALSTORE,
  routeJump,
  disPatchData,
}
