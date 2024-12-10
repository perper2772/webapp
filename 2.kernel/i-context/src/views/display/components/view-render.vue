<template>
  <div class="flex-column" style="width: 100%; height: 100%">
    <template v-if="!state.path">
      <div class="empty-info"> 渲染面板 </div>
    </template>
    <template v-else>
      <div
        v-if="state.data.showLabel == 'Y'"
        class="label flex-row icon-move"
        :style="{ 'border-color': theme.color, width: '100%' }"
      >
        <v-icon :value="state.data.labelIcon" :size="'14px'" :color="theme.color" :style="{ 'margin-right': '4px' }" />
        <span>{{ state.data.label }}</span>
      </div>
      <div :style="{ height: state.data.showLabel == 'Y' ? 'calc(100% - 24px)' : '100%', width: '100%' }">
        <template v-if="state.data.appCode.indexOf('kernel--') != -1">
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
          ></micro-app>
        </template>

        <!-- 只读模式 -->
        <template v-if="props.renderType == 'D'">
          <view-mask :z-index="state.zIndex"></view-mask>
        </template>
      </div>
    </template>
  </div>
</template>
<script setup>
  import { ref, onMounted, onBeforeUnmount, reactive, markRaw, watch, nextTick, defineAsyncComponent } from 'vue'
  import { useViewStore } from '@e-hit/shared--stores'
  import { dom, tool } from '@e-hit/shared--utils'
  import ViewMask from './view-mask.vue'
  import { VIcon } from '@e-hit/shared--modules'
  import microApp from '@micro-zoe/micro-app'
  import {
    MA_SET_DATA,
    MA_SET_NAV,
    MA_WACTH_DATA,
    MA_SYNC_DATA,
    MA_INIT_ACTION,
    MA_WACTH_GLOBALSTORE
  } from '@e-hit/shared--hooks/src/use-microapp'

  import { useTheme } from '@e-hit/shared--hooks'
  const { theme } = useTheme()
  const ViewStore = useViewStore()
  import { useRoute } from 'vue-router'
  //根据路由获取 keep-alive
  const route = useRoute()

  const props = defineProps({
    modelValue: {
      type: Object,
      default: function () {
        return {}
      }
    },
    renderType: {
      type: [String],
      default: function () {
        return 'V'
      }
    }
  })
  const render = ref(null)
  // 定义初始组件
  let state = reactive({
    data: props.modelValue,
    path: null,
    appUrl: null,
    component: null,
    zIndex: 9, //zIndex 为auto == 0
    microAppId: ''
  })

  watch(
    () => props.modelValue,
    (newVal, oldVal) => {
      /*
      if(newVal.modPath != state.data.modPath){
        renderComponent()
      }
      */
      state.data = newVal
    },
    { deep: true }
  )
  watch(
    () => state.data.modPath,
    (newVal, oldVal) => {
      renderComponent()
    },
    { deep: true }
  )

  const renderComponent = () => {
    console.log(state.data.appCode, state.data.modPath)
    state.path = state.data.modPath
    //基础应用
    if (!state.data.appCode || state.data.appCode.indexOf('kernel--') != '-1') {
      //判断是否已导入的vue组件
      const modules = ViewStore.GET_MODULES()
      if (state.path) {
        //是否注册过的组件
        if (modules[state.path]) {
          modules[state.path]().then((mod) => {
            state.component = markRaw(
              defineAsyncComponent(
                () =>
                  new Promise((resolve, reject) => {
                    resolve(mod.default)
                  })
              )
            )
          })
        } else {
          tool.message('组件未注册:' + state.path, 'error')
        }
      }
    } else {
      const microAppId = state.data.appCode //'microApp_'+tool.guid(16)
      if (import.meta.env.DEV) {
        state.appUrl = APP_GLOBAL.ENV.DEV[state.data.appCode]
      } else {
        state.appUrl = APP_GLOBAL.ENV.PRO[state.data.appCode]
      }
      state.microAppId = microAppId
    }
    nextTick(function () {
      state.zIndex = dom.getMaxZIndex()
    })
  }

  const handleCreate = function () {
    //console.log(state.data.appCode+'创建了')
  }

  const handleBeforeMount = function () {
    //console.log(state.data.appCode+'即将被渲染')
    //初始化
    MA_INIT_ACTION(state.microAppId)
  }
  let subscribeAry = []
  const handleMount = function () {
    console.log(state.data.appCode + '已经渲染完成')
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

  const handleError = function () {
    console.log(state.data.appCode + '加载出错了')
  }

  onMounted(() => {
    state.data = props.modelValue
    renderComponent()
  })
  onBeforeUnmount(() => {})
</script>
<style lang="scss" scoped>
  @import '../styles/view-utils.scss';
  micro-app {
    width: 100%;
    height: 100%;
  }
  micro-app-body {
    width: 100%;
    height: 100%;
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
