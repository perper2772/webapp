<template>
  <div
    :class="['v-main-view-render', { 'collapse-lay': !isCollapse }, { 'menuVertical-lay': !menuVertical }]"
    :style="{ height: state.data.showLabel == 'Y' ? 'calc(100% - 24px)' : '100%' }"
  >
    <template v-if="!state.path">
      <div class="empty-info"> 渲染面板 </div>
    </template>
    <template v-else>
      <div v-if="state.data.showLabel == 'Y'" class="label flex-row icon-move">
        <v-icon :value="state.data.labelIcon" :size="'14px'" :style="{ 'margin-right': '4px' }" />
        <span>{{ state.data.label }}</span>
      </div>
      <displayForm
        v-if="state.data.modType === 'vform' || !/\.vue$/.test(state.path)"
        v-model="state.form"
        :formId="state.path"
        :routeJump="routeJump"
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
        <microApp :data="modelValue" />
      </template>

      <!-- 只读模式 -->
      <template v-if="props.renderType == 'D'">
        <view-mask :z-index="state.zIndex"></view-mask>
      </template>
    </template>
    <boxDialogue v-if="state.boxVisbile" v-model="state.boxVisbile" :item="state.boxItem" />
  </div>
</template>
<script setup>
  import { reactive, markRaw, defineAsyncComponent, computed } from 'vue'
  import ViewMask from './view-mask.vue'
  import { VIcon } from '@e-hit/shared--modules'
  import microApp from './microApp.vue'
  import { displayForm } from '@e-hit/shared--i-designer'
  import { computedLayout } from '../computedLayout.js'
  import { useAppStore } from '@e-hit/shared--stores'
  import boxDialogue from './boxDialogue.vue'
  import { routeJump } from '../../../router/index'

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

  const isCollapse = computed(() => AppConfig.value.layout?.asideShow)
  const menuVertical = computed(() => AppConfig.value.layout?.menuVertical)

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

  async function renderComponent() {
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
      if (state.path) {
        if (import.meta.env.DEV) {
          let path = state.path
          // 根据类型加载文件
          if (state.path.includes('kernel')) {
            path = `../../../../../../2.${state.path}`
          } else if (state.path.includes('internal')) {
            path = `../../../../../../${state.path}`
          }
          state.component = markRaw(
            defineAsyncComponent({
              loader: () => import(/* @vite-ignore */ path),
              errorComponent: () => `<h1>error</h1>`,
            })
          )
        } else {
          try {
            const res = await fetch(`./.vite/manifest.json`)
            const manifest = await res.json()
            const item = Object.keys(manifest).find((k) => k.includes(state.path))
            const fileUrl = window.location.origin + window.location.pathname + manifest[item].file
            const cssFiles = manifest[item].css || []
            cssFiles.forEach((f) => {
              if (!document.head.querySelector(`link[data-dynamic-css="${f}"]`)) {
                const link = document.createElement('link')
                link.rel = 'stylesheet'
                link.href = `./${f}`
                link.dataset.dynamicCss = f
                document.head.appendChild(link)
              }
            })
            const mod = await import(/* @vite-ignore */ fileUrl)
            state.component = markRaw(mod.default)
          } catch (err) {
            console.error('[DynamicModules] 加载 manifest.json 失败:', err)
          }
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

  .v-main-view-render {
    background: #ffffff;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.12);
    margin-left: var(--lay-default);
    border-radius: 4px;
    overflow-y: auto;
    overflow-x: hidden;
  }
  .collapse-lay {
    margin-left: var(--side-collapse-width);
    transition: 0.3s;
  }
  .menuVertical-lay {
    margin-left: 0;
    transition: 0.3s;
  }
</style>
