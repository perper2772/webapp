import { http } from '@e-hit/shared--utils'
import { useViewStore, useDictStore } from '@e-hit/shared--stores'
import { GET_LOGON, GET_APP_CONFIG, func, message } from '@e-hit/shared--utils'
import { APP_GLOBAL } from '@e-hit/shared--constants'
import { ref } from 'vue'

/** 主题色初始化（刷新时优先恢复） */
const themeColor = localStorage.getItem('theme-color')
if (themeColor) {
  document.documentElement.style.setProperty('--theme-color', themeColor)
  document.documentElement.style.setProperty('--el-color-primary', themeColor)
}

export const cachedComponents = ref([])

// 获取系统配置信息
const GetAppConfig = function () {
  const LOGON = GET_LOGON()
  if (LOGON) {
    const config = GET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'])
    if (config) func.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)
  }

  const url = APP_GLOBAL.API['BASIS']['app-config-query']
  const params = { userId: LOGON['USER.ID'], roleId: LOGON['ROLE.ID'] }

  http.requestJSON('post', url, params).then((response) => {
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

import { generateRoute, createBaseRouter } from '../../router'
import { registerHome } from '../../router/generate'

// 系统初始化操作
export const initApp = () => {
  const ViewStore = useViewStore()

  // return generateMenu(adminMenu.data)
  // return generateMenu(systemMenu.data)
  const LOGON = GET_LOGON()
  let home = ''
  if (LOGON) {
    home = LOGON['ROLE.HOME']
  }
  GetAppConfig() //初始化无数据使用该内置配置维护数据

  if (APP_GLOBAL.WORK_FLOW && APP_GLOBAL.WORK_FLOW.length > 0) {
    //使用配置数据
    generateMenu(APP_GLOBAL.WORK_FLOW)
    return
  }

  //generateMenu(Menu_Ary);
  //打开首页
  //if (home) generateRoute(home,true)
  // 使用缓存的数据
  // if (ViewStore.GET_MENU().length) return

  const url = APP_GLOBAL.API['BASIS']['role-menu-query']
  const params = { role_id: LOGON['ROLE.ID'], wf_id: LOGON['ROLE.WF'] }
  return http.requestJSON('post', url, params).then((response) => {
    if (response.data) {
      const Menu_Ary = response.data
      generateMenu(Menu_Ary)
      // 获取公共字典
      getDictsCommons()

      const router = createBaseRouter()
      registerHome(router)
      // 当 tab 没有标签时，跳转设置的首页
      if (!ViewStore.GET_TAB_VIEWS().length) {
        // 设置的首页是否需要缓存，取决于配置的 menuKeepAlive 状态来决定： 如果为 true，则缓存该组件；如果为 false，则不缓存。
        const ViewStore = useViewStore()
        const menuKV = ViewStore.GET_KV()
        if (home) generateRoute(home, {}, !!menuKV[home]?.menuKeepAlive, router)
      }
    }
  })
}

export const generateMenu = async (menuAry) => {
  const ViewStore = useViewStore()
  ViewStore.SET_MENU(menuAry)

  const menuTree = generateTree(menuAry, '')
  // const menuTree = generateTree(menuAry, 'menuId', 'menuPid', '') //generateTree(menuAry, '')

  const menuKV = generateKV(menuAry)
  ViewStore.SET_TREE(menuTree)
  ViewStore.SET_KV(menuKV)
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

/**
 * 根据用户系统配置，设置配置
 * 主题颜色
 */
export function themeColorSet(color) {
  if (!color) return
  const root = document.documentElement
  // 修改 --theme-color 变量的值
  root.style.setProperty('--theme-color', color)
  root.style.setProperty('--v-primary-backgroud-color', color)
  // element-plus 主题颜色
  root.style.setProperty('--el-color-primary', color)
  localStorage.setItem('theme-color', color)
}

/**
 * 根据用户系统配置，设置字体大小
 */
export function themeFontSizeSet(fontSize) {
  if (!fontSize) return
  const root = document.documentElement
  root.style.setProperty('--theme-font-size', fontSize)
  root.style.setProperty('--el-font-size-extra-small', fontSize)
  root.style.setProperty('--el-font-size-extra-small', fontSize)
  root.style.setProperty('--el-font-size-base', fontSize)
  root.style.setProperty('--v-base-font-size', fontSize)

  root.style.setProperty('--el-component-size-large', `calc(${fontSize} * 1.8)`)
}

/**
 * 根据用户系统配置，设置主题
 */
export function themeConfigSet(theme) {
  // 设置主题色
  themeColorSet(theme?.color)

  // 设置字体大小
  themeFontSizeSet(theme?.fontSize)
}

/**
 *
 * @param {evnet} e
 * 系统离开弹框
 * @returns
 */
export function unloadFunction(e) {
  // Cancel the unload process
  e.preventDefault()
  // Standard-compliant browsers
  e.returnValue = ''
  // For older browsers
  return ''
}

/**
 * 新增系统取消弹框
 */
export function addUnloadEvent() {
  window.addEventListener('beforeunload', unloadFunction)
}

/**
 * 注销系统取消弹框事件
 */
export function removeLoadEvent() {
  window.removeEventListener('beforeunload', unloadFunction)
}

/**
 * 获取系统参数,缓存所有系统参数
 */
export const paramter = () => {
  const DictStore = useDictStore()

  // 先清空 系统参数
  DictStore.SYSTEM_CLEAR()

  const url = APP_GLOBAL.API['BASE']['parameter-table-list']

  http.requestJSON('post', url, {}).then((response) => {
    if (response.data) {
      const data = response.data
      data.map((item: any) => {
        if (useDictStore()?.GET_SYSTEM(item.parameterTypeName)) {
          const arr = useDictStore()?.GET_SYSTEM(item.parameterTypeName)
          arr.push(item)
          DictStore.SET_SYSTEM(item.parameterTypeName, arr)
        } else {
          DictStore.SET_SYSTEM(item.parameterTypeName, [item])
        }
      })
    }
  })

  // paramsByType({}).then((res: any) => {
  //   const data = res.data
  //   data.map((item) => {
  //     if (useDictStore()?.GET_SYSTEM(item.parameterTypeName)) {
  //       const arr = useDictStore()?.GET_SYSTEM(item.parameterTypeName)
  //       arr.push(item)
  //       DictStore.SET_SYSTEM(item.parameterTypeName, arr)
  //     } else {
  //       DictStore.SET_SYSTEM(item.parameterTypeName, [item])
  //     }
  //   })
  // })
}
// 获取公共字典的数据
export const getDictsCommons = () => {
  paramter()

  const params = {
    orgId: GET_LOGON()['ORG.ID'],
    pageNum: 1,
    pageSize: 10000,
  }

  const url = APP_GLOBAL.API['BASIS']['dict-query']

  http.requestJSON('post', url, params).then((res) => {
    if (res.data) {
      const DictStore = useDictStore()
      DictStore.SET_DICTS(res.data)
    }
  })
}
