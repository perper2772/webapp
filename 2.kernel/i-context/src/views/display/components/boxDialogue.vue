<template>
  <v-window v-if="dialogueVisible" title="fffffffff" v-model="dialogueVisible" width="80%" height="380px">
    <micro-app
      :name="state.microAppId"
      :url="state.appUrl"
      iframe
      router-mode="pure"
      @created="handleMount"
      :data="state.microData"
      @datachange="handleDataChange"
    ></micro-app>
  </v-window>
</template>

<script setup>
  import { reactive, computed, getCurrentInstance } from 'vue'
  import microApp from '@micro-zoe/micro-app'
  import { useViewStore, useAppStore, useDictStore } from '@e-hit/shared--stores'
  import { useRoute, useRouter } from 'vue-router'
  import {
    MA_SET_DATA,
    MA_SET_NAV,
    MA_WACTH_DATA,
    MA_SYNC_DATA,
    MA_INIT_ACTION,
    MA_WACTH_GLOBALSTORE,
  } from '@e-hit/shared--hooks/src/use-microapp'
  import { routeJump } from '../../../router'

  const route = useRoute()
  // 子组件触发父组件方法
  const emits = defineEmits(['update:modelValue', 'done'])
  const ViewStore = useViewStore()

  // 弹框开关
  const dialogueVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  // 接收父组件传来的方法
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    item: {
      type: Object,
      default: () => ({}),
    },
  })

  const state = reactive({
    data: props.item,
    path: null,
    appUrl: null,
    component: null,
    zIndex: 9, //zIndex 为auto == 0
    microAppId: '',
    // 传给子应用的数据
    microData: {
      route: '',
      router: '',
      menuKV: [],
      dict: [],
      BASEURL: window.APP_GLOBAL.CONFIG.BASE_URL,
      value: '',
    },
    boxVisbile: false,
  })

  state.microData.route = route
  renderComponent()

  // 初始化传入子应用的数据
  function initMicroData() {
    const router = useRouter()
    state.microData.router = router
    state.microData.menuKV = useViewStore().GET_KV()
    state.microData.routeJump = routeJump
    state.microData.dict = useDictStore().GET_DICTS() // 字典
    state.microData.BASEURL = window.APP_GLOBAL.CONFIG.BASE_URL
    state.microData.value = state.data.path
    state.path = state.data.path
  }

  function renderComponent() {
    console.log(`打开应用`, state.data.appCode, state.data.path)
    //基础应用
    if (!state.data.appCode || state.data.appCode.indexOf('kernel--') != '-1') {
      //判断是否已导入的vue组件
      const modules = ViewStore.GET_MODULES()
      if (state.data.path) {
        //是否注册过的组件
        if (modules[state.data.path]) {
          modules[state.data.path]().then((mod) => {
            state.component = markRaw(mod.default)
          })
        } else {
          // ElMessage.warning(`请先配置子应用的 appCode`)
        }
      }
    } else {
      initMicroData()

      const microAppId = state.data.appCode // 'microApp_'+tool.guid(16)
      if (import.meta.env.DEV) {
        state.appUrl = APP_GLOBAL.ENV.DEV[state.data.appCode]
      } else {
        state.appUrl = APP_GLOBAL.ENV.PRO[state.data.appCode]
      }

      // 向子应用发送数据
      MA_SET_NAV(state.microAppId, state.path)

      // 处理打开页面为同一个产品模块时，重新加载新子应用
      state.microAppId = `${microAppId}${new Date().getTime()}`
      if (!microAppId) ElMessage.warning(`请先配置子应用的 appCode`)
    }
  }
  // microApp.addDataListener('i-hos-dts', callback)

  function handleMount() {
    console.log(`output->handleMount`)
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

  const handleDataChange = (data) => {
    console.log(`handleDataChange->data`, data)

    // 发送数据给子应用 my-app，setData第二个参数只接受对象类型
    microApp.setData(state.microAppId, { type: '新的数据 box-msg', data })
  }
</script>
