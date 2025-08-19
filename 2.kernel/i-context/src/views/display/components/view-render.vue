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
          <microApp :data="modelValue" />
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
  import { reactive, markRaw, watch } from 'vue'
  import { useViewStore } from '@e-hit/shared--stores'
  import ViewMask from './view-mask.vue'
  import { VIcon } from '@e-hit/shared--modules'
  import microApp from './microApp.vue'
  import { displayForm } from '@e-hit/shared--i-designer'

  const ViewStore = useViewStore()
  import { computedLayout } from '../computedLayout.js'
  import boxDialogue from './boxDialogue.vue'
  import { useRoute } from 'vue-router'
  import { cachedComponents } from '../../index/index'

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
  const state = reactive({
    data: props.modelValue,
    form: {},
    path: null,
    component: null,
    zIndex: 9, //zIndex 为auto == 0
    boxVisbile: false,
    boxItem: null,
  })

  const route = useRoute()
  function renderComponent() {
    state.path = state.data.modPath
    console.log(`appCodeappCode`, state.data)
    console.log(`打开应用`, state.data.appCode, state.path)
    state.form = {}
    const isKeepAlive = route.meta.keepAlive

    console.log(`defineProps->route`, isKeepAlive, route)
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
