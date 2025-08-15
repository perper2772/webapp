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
        <!-- <displayForm
          v-if="state.data.modType === 'vform' || !/\.vue$/.test(state.path)"
          v-model="state.form"
          :formId="state.path"
        /> -->
        <template
          v-if="
            state.data.appCode &&
            (state.data.appCode.indexOf('kernel--') !== -1 || state.data.appCode.indexOf('internal--') != '-1')
          "
        >
          <component v-if="state.component" :is="state.component"></component>
          <iframe v-else style="border: none" width="100%" height="100%" v-bind:src="state.path"></iframe>
        </template>
        <template v-else>
          <!-- 集成 micro-app -->
          <microApp />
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
  import { ref, computed, reactive, markRaw, watch } from 'vue'
  import { useViewStore } from '@e-hit/shared--stores'
  import ViewMask from './view-mask.vue'
  import { VIcon } from '@e-hit/shared--modules'
  import microApp from './microApp.vue'
  import { ElMessage } from 'element-plus'
  // import { displayForm } from '@e-hit/shared--i-designer'
  import { MA_SET_NAV, MA_WACTH_DATA, MA_SYNC_DATA, MA_INIT_ACTION, MA_WACTH_GLOBALSTORE } from '@e-hit/shared--hooks'

  const ViewStore = useViewStore()
  import { useRoute, useRouter } from 'vue-router'
  import { computedLayout } from '../computedLayout.js'
  import boxDialogue from './boxDialogue.vue'

  //根据路由获取 keep-alive
  const route = useRoute()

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
            const components = mod.default
            // console.log(`omod.default`, components.name)
            components.__name = 'microApp' + components.__name
            console.log(`omod.default`, components.__name)
            state.component = markRaw(components)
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
    }
    // nextTick(function () {
    // state.zIndex = dom.getMaxZIndex()
    // })
  }

  renderComponent()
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
