import router from '@/router'
// import generateRoute from '@/router/generate'
// import { useViewStore } from '@/store/ViewStore'
import { useViewStore } from '@e-hci/shared--stores'
import { baseHttp } from '@e-hci/shared--installs'
import { EncryptB64, getUrlParam, func } from '@e-hci/shared--utils'
import { markRaw } from 'vue'

export const otherToken = () => {
  // 获取查询参数对象
  if (getUrlParam('token')) {
    // storage.SET_TOKEN(getUrlParam('token'))

    UA_VERIFY('admin', '123456', '54').then((data) => {
      storage.SET_TOKEN(data.userToken)
      storage.SET_LOGON(UA_FORMAT(data, true))

      initApp()
      // router.push({ name: 'index' })
    })
  }
}

// 获取系统配置信息
const GetAppConfig = function () {
  const LOGON = storage.GET_LOGON()
  if (LOGON) {
    const config = storage.GET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'])
    if (config) storage.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)
  }

  const url = APP_GLOBAL.API['BASE']['app-config-query']
  const params = { userId: LOGON['USER.ID'], roleId: LOGON['ROLE.ID'] }

  http.requestJSON('post', url, params).then((response) => {
    if (response.data) {
      const config = JSON.parse(response.data.sdata)
      if (config) {
        storage.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)

        if (config.theme) themeConfigSet(config.theme)
      } else {
        message('获取用户设置失败,将使用默认设置.', 'info')
        const config = storage.GET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'])
        storage.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)
      }
    }
  })
}

/**
 *  静态路由跳转生成
 * @param {string} path 路由路径
 */
export function routeGenerateTab(path) {
  const ViewStore = useViewStore()

  const route = {
    name: data.menuCode,
    path: '/' + data.menuCode,
    meta: {
      title: data.menuName,
      icon: data.menuIcon,
      url: its.modPath,
      canclose: true,
      openType: data.menuOpen,
      visible: true,
      keepAlive: data.menuKeepAlive,
      view: data,
      modType: its.modType,
      modPath: its.modPath,
    },
  }
  ViewStore.ADD_TAG_VIEWS(route)
}
