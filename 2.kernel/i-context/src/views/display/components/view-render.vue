<template>
  <div :class="computedLayout" :style="{ height: state.data.showLabel == 'Y' ? 'calc(100% - 24px)' : '100%' }">
    <template v-if="!state.path">
      <div class="empty-info"> 渲染面板 </div>
    </template>
    <template v-else>
      <div v-if="state.data.showLabel == 'Y'" class="label flex-row icon-move">
        <v-icon :value="state.data.labelIcon" :size="'14px'" :style="{ 'margin-right': '4px' }" />
        <span>{{ state.data.label }}</span>
      </div>
      <div class="cover-all">
        <displayForm
          v-if="state.data.modType === 'vform' || !/\.vue$/.test(state.path)"
          v-model="state.form"
          :formId="state.path"
        />
        <template
          v-else-if="
            state.data.appCode &&
            (state.data.appCode.indexOf('kernel--') !== -1 || state.data.appCode.indexOf('internal--') != '-1')
          "
        >
          <component v-if="state.component" :is="state.component"></component>
          <iframe v-else style="border: none" width="100%" height="100%" v-bind:src="state.path"></iframe>
        </template>
        <template v-else>
          <!-- 集成 micro-app -->
          <!--
              iframe
              clear-data
              keep-alive
              router-mode='search/native/native-scope/pure'
              fiber 当开启fiber后，micro-app会降低子应用的优先级，通过异步执行子应用的js文件，以减小对主应用的影响，快速响应用户操作
              router-mode='pure' pure模式是指子应用独立于浏览器进行渲染，即不修改浏览器地址，也不增加路由堆栈，pure模式下的子应用更像是一个组件
          -->
          <micro-app
            :name="state.microAppId"
            :url="state.appUrl"
            iframe
            clear-data
            :keep-alive="route.meta.keepAlive"
            router-mode="pure"
            @created="handleCreate"
            @beforemount="handleBeforeMount"
            @mounted="handleMount"
            @unmount="handleUnmount"
            @error="handleError"
            :data="state.microData"
            @datachange="handleDataChange"
          ></micro-app>
        </template>

        <!-- 只读模式 -->
        <template v-if="props.renderType == 'D'">
          <view-mask :z-index="state.zIndex"></view-mask>
        </template>
      </div>
    </template>
    <boxDialogue v-if="state.boxVisbile" v-model="state.boxVisbile" :item="state.boxItem" />
  </div>
</template>
<script setup>
  import { ref, computed, onBeforeUnmount, reactive, markRaw, watch, nextTick } from 'vue'
  import { useViewStore, useAppStore, useDictStore } from '@e-hit/shared--stores'
  import ViewMask from './view-mask.vue'
  import { VIcon } from '@e-hit/shared--modules'
  import microApp from '@micro-zoe/micro-app'
  import { ElMessage } from 'element-plus'
  import { displayForm } from '@e-hit/shared--i-designer'
  import {
    MA_SET_DATA,
    MA_SET_NAV,
    MA_WACTH_DATA,
    MA_SYNC_DATA,
    MA_INIT_ACTION,
    MA_WACTH_GLOBALSTORE,
  } from '@e-hit/shared--hooks/src/use-microapp'

  const ViewStore = useViewStore()
  import { useRoute, useRouter } from 'vue-router'
  import { routeJump } from '../../../router'
  import { computedLayout } from '../computedLayout.js'
  import boxDialogue from './boxDialogue.vue'

  //根据路由获取 keep-alive
  const route = useRoute()

  const AppStore = useAppStore()
  const AppConfig = computed(() => AppStore.GET_CONFIG())

  const props = defineProps({
    modelValue: {
      type: Object,
      default: function () {
        return {}
      },
    },
    renderType: {
      type: [String],
      default: function () {
        return 'V'
      },
    },
  })
  const render = ref(null)
  // 定义初始组件
  let state = reactive({
    data: props.modelValue,
    form: {},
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
    },
    boxVisbile: false,
    boxItem: null,
  })

  watch(
    () => props.modelValue.modPath,
    (newVal, oldVal) => {
      state.data = props.modelValue
      renderComponent()
    }
  )
  watch(
    () => route.path,
    (n, b) => {
      // 设置 路由信息给子应用
      state.microData.route = route
      renderComponent()
    }
  )

  // 初始化传入子应用的数据
  function initMicroData() {
    const router = useRouter()
    state.microData.route = route
    state.microData.router = router
    state.microData.menuKV = useViewStore().GET_KV()
    state.microData.routeJump = routeJump
    state.microData.dict = useDictStore().GET_DICTS() // 字典
    state.microData.BASEURL = window.APP_GLOBAL.CONFIG.BASE_URL
  }

  // 是否自定义子应用地址
  function getcacheServer() {
    const customemServer = window.localStorage.getItem('customemServer')
    if (customemServer) {
      const serverList = JSON.parse(customemServer)
      if (serverList[state.data.appCode]) {
        return serverList[state.data.appCode]
      }
    }
    return APP_GLOBAL.ENV.PRO[state.data.appCode]
  }

  // 根据不同环境设置子应用地址
  function setMicroAppUrl() {
    if (import.meta.env.DEV) {
      state.appUrl = APP_GLOBAL.ENV.DEV[state.data.appCode]
    } else {
      state.appUrl = getcacheServer()
    }
    return state.appUrl
  }

  function renderComponent() {
    state.path = state.data.modPath
    console.log(`打开应用`, state.data.appCode, state.path)
    state.form = {}
    //基础应用
    if (
      !state.data.appCode ||
      state.data.appCode.indexOf('kernel--') != '-1' ||
      state.data.appCode.indexOf('internal--') != '-1'
    ) {
      //判断是否已导入的vue组件
      const modules = ViewStore.GET_MODULES()
      if (state.path) {
        //是否注册过的组件
        if (modules[state.path]) {
          modules[state.path]().then((mod) => {
            state.component = markRaw(mod.default)
            // defineAsyncComponent 方法会影响缓存
            // defineAsyncComponent(
            //   () =>
            //     new Promise((resolve, reject) => {
            //       resolve(mod.default)
            //     })
            // )
          })
        } else {
          // ElMessage.warning(`请先配置子应用的 appCode`)
        }
      }
    } else {
      initMicroData()

      const microAppId = state.data.appCode // 'microApp_'+tool.guid(16)
      setMicroAppUrl()

      const items = route.meta.view.appView.appViewUnits.find((it) => it.modPath === state.path)

      // 向子应用发送数据
      if (items && items.modPath) MA_SET_NAV(state.microAppId, items.modPath)

      // 处理打开页面为同一个产品模块时，重新加载新子应用
      state.microAppId = `${microAppId}${new Date().getTime()}`
      if (!microAppId) ElMessage.warning(`请先配置子应用的 appCode`)
    }
    // nextTick(function () {
    // state.zIndex = dom.getMaxZIndex()
    // })
  }

  const handleCreate = function () {
    //console.log(state.data.appCode+'创建了')
  }

  const handleBeforeMount = function () {
    //console.log(state.data.appCode+'即将被渲染')
    //初始化
    MA_INIT_ACTION(state.microAppId)
  }

  import NProgress from 'nprogress'
  import 'nprogress/nprogress.css'
  let subscribeAry = []

  const handleMount = function () {
    console.log(state.data.appCode + '已经渲染完成')
    NProgress.done()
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
  //监听子应用发送的数据
  const dataListener = function (data) {
    console.log('来自' + state.data.appCode + '的数据', data)

    if (data.type === 'ROUTEJUMP') {
      routeJump(data.value, data.query)
    }

    // 打开系统弹框
    if (data.type === 'BOX') {
      state.boxVisbile = true
      state.boxItem = data.item
      state.boxItem.appCode = state.data.appCode
    }
  }

  const handleUnmount = function () {
    console.log(state.data.appCode + '卸载了')
    // 解绑监听子应用的函数
    microApp.removeDataListener(state.microAppId, dataListener)
    microApp.clearDataListener(state.microAppId)
    for (var i = 0, len = subscribeAry.length; i < len; i++) {
      if (typeof subscribeAry[i] == 'function') {
        subscribeAry[i]()
      }
    }
  }

  const handleError = function (err) {
    console.log(`handleError->err`, err)
    ElMessage.error(`加载子应用 ${state.data.appCode} 失败，请检查 ${setMicroAppUrl()} 服务是否启动！！！`)
  }

  const handleDataChange = () => {
    console.log(`output->handleDataChange`)
  }

  renderComponent()
  onBeforeUnmount(() => {})
</script>
<style lang="scss" scoped>
  micro-app {
    width: 100%;
    height: 100%;
  }
  micro-app-body {
    width: 100%;
    height: 100%;
  }

  .icon-move {
    border-color: var(--theme-color);
  }
  .label {
    height: 24px;
    font-size: 12px;
    border-bottom: 0.5px solid #409eff;
    justify-content: flex-start;
    align-items: center;
    padding: 4px;
  }
</style>
