<template>
  <micro-app
    :name="state.microAppId"
    :url="state.appUrl"
    iframe
    clear-data
    :keep-alive="state.keepAlive"
    router-mode="pure"
    @created="handleCreate"
    @beforemount="handleBeforeMount"
    @mounted="handleMount"
    @unmount="handleUnmount"
    @error="handleError"
    :data="state.microData"
    @datachange="handleDataChange"
    disableScopecss
  ></micro-app>
</template>

<script setup lang="ts">
  import { reactive, watch } from 'vue'
  import microApp from '@micro-zoe/micro-app'
  import { useRoute, useRouter } from 'vue-router'
  import {
    MA_SET_NAV,
    MA_WACTH_DATA,
    MA_SYNC_DATA,
    MA_INIT_ACTION,
    MA_WACTH_GLOBALSTORE,
    MA_SET_DATA,
    useEventBus,
  } from '@e-hit/shared--hooks'
  import { ElMessage } from 'element-plus'
  import { routeJump } from '../../../router'
  import { useViewStore, useDictStore } from '@e-hit/shared--stores'
  const { $EventBus } = useEventBus()

  const props = defineProps({
    data: {
      type: Object,
      default: function () {
        return {}
      },
    },
  })
  const state = reactive({
    microAppId: '',
    appUrl: '',
    path: '',
    keepAlive: false,
    // 传给子应用的数据
    microData: {
      route: {},
      router: {},
      menuKV: [],
      TabViews: [],
      ViewStore: {},
      dict: [],
      routeJump: routeJump,
      BASEURL: window.APP_GLOBAL.CONFIG.BASE_URL,
    },
  })
  const subscribeAry: Record<string, any>[] = []

  const route = useRoute()
  // import NProgress from 'nprogress'
  // import 'nprogress/nprogress.css'

  watch(
    () => props.data.modPath,
    (newVal, oldVal) => {
      MA_SET_DATA(state.microAppId, state.microData, (name) => {
        console.log(`MA_SET_DATA->name`, name)
      })
      parseTemplate()
    },
    { immediate: true }
  )

  state.microData.route = route
  state.keepAlive = !!route.meta.keepAlive

  const handleMount = function () {
    console.log(props.data.appCode + '已经渲染完成')
    
    // 表示关闭tab时，当前路由页面为非打开页面，但是需要关闭tab栏得由子应用决定， 等待子应用加载完成之后，在通知子应用是否需要关闭当前tab栏
    if(!!sessionStorage.closeTabBarRouteFromSubApp){
      $EventBus.emit('closeCurTabsBarRoute', {
        microAppId: state.microAppId,
      })
    }

    // NProgress.done()
    Promise.resolve()
      .then((res) => {
        //初始化子应用数据
        return MA_SYNC_DATA(state.microAppId)
      })
      .then(() => {
        //发送子应用渲染组件
        return MA_SET_NAV(state.microAppId, state.path)
      })
      .then(() => {
        //添加监听
        subscribeAry.push(MA_WACTH_GLOBALSTORE(state.microAppId))
        //监听来自子应用的数据
        MA_WACTH_DATA(state.microAppId, dataListener)
      })
  }

  function parseTemplate() {
    initMicroData()

    const microAppId = props.data.appCode // 'microApp_'+tool.guid(16)
    setMicroAppUrl()

    const items = route.meta.view.appView.appViewUnits.find((it) => it.modPath === state.path)

    // 向子应用发送数据
    if (items && items.modPath) MA_SET_NAV(microAppId, items.modPath)

    // 处理打开页面为同一个产品模块时，重新加载新子应用
    // state.microAppId = `${microAppId}${new Date().getTime()}`
    let microAppCode =`${microAppId}${new Date().getTime()}`;
    (state.microData.route as any).meta.view.appView.microAppCode = microAppCode
    state.microAppId = microAppCode
    if (!microAppId) ElMessage.warning(`请先配置子应用的 appCode`)
  }

  // 根据不同环境设置子应用地址
  function setMicroAppUrl() {
    if (import.meta.env.DEV) {
      state.appUrl = window.APP_GLOBAL.ENV.DEV[props.data.appCode]
    } else {
      state.appUrl = getcacheServer()
    }
    return state.appUrl
  }
  //监听子应用发送的数据
  function dataListener(data) {
    console.log('来自' + props.data.appCode + '的数据', data)

    // 监听子应用通知是否关闭tab栏
    if(data?.isCloseTabBar){
      $EventBus.emit('changeTabsBarRoute', data?.isCloseTabBar)
    }

    if (data.type === 'ROUTEJUMP') {
      routeJump(data.value, data.query)
    }
    
    // 打开系统弹框
    // if (data.type === 'BOX') {
    //   state.boxVisbile = true
    //   state.boxItem = data.item
    //   state.boxItem.appCode = props.data.appCode
    // }
  }

  // 初始化传入子应用的数据
  function initMicroData() {
    state.path = props.data.modPath
    console.log(`打开应用`, props.data.appCode, state.path)

    const router = useRouter()
    state.microData.route = route
    state.microData.router = router
    state.microData.menuKV = useViewStore().GET_KV()
    state.microData.TabViews = useViewStore().GET_TAB_VIEWS()
    state.microData.ViewStore = useViewStore()
    state.microData.routeJump = routeJump
    state.microData.dict = useDictStore().GET_DICTS() // 字典
    state.microData.BASEURL = window.APP_GLOBAL.CONFIG.BASE_URL
  }

  const handleCreate = function () {
    //console.log(props.data.appCode+'创建了')
  }

  const handleUnmount = function () {
    console.log(props.data.appCode + '卸载了')
    // 解绑监听子应用的函数
    microApp.removeDataListener(state.microAppId, dataListener)
    microApp.clearDataListener(state.microAppId)
    for (var i = 0, len = subscribeAry.length; i < len; i++) {
      if (typeof subscribeAry[i] == 'function') {
        subscribeAry[i]()
      }
    }
  }

  const handleBeforeMount = function () {
    //console.log(props.data.appCode+'即将被渲染')
    //初始化
    MA_INIT_ACTION(state.microAppId)
  }

  const handleError = function (err) {
    console.log(`handleError->err`, err)
    ElMessage.error(`加载子应用 ${props.data.appCode} 失败，请检查 ${setMicroAppUrl()} 服务是否启动！！！`)
  }

  const handleDataChange = () => {
    console.log(`output->handleDataChange`)
  }

  // 是否自定义子应用地址
  function getcacheServer() {
    const customemServer = window.localStorage.getItem('customemServer')
    if (customemServer) {
      const serverList = JSON.parse(customemServer)
      if (serverList[props.data.appCode]) {
        return serverList[props.data.appCode]
      }
    }
    return window.APP_GLOBAL.ENV.PRO[props.data.appCode]
  }
</script>
