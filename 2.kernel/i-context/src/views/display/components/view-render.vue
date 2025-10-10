<template>
  <vMain :class="['v-main-view-render', computedLayout]" :style="{ height: state.data.showLabel == 'Y' ? 'calc(100% - 24px)' : '100%' }">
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
  </vMain>
</template>
<script setup>
  import { reactive, markRaw, defineAsyncComponent } from 'vue'
  import { useViewStore } from '@e-hit/shared--stores'
  import ViewMask from './view-mask.vue'
  import { VIcon } from '@e-hit/shared--modules'
  import microApp from './microApp.vue'
  import { displayForm } from '@e-hit/shared--i-designer'

  const ViewStore = useViewStore()
  import { computedLayout } from '../computedLayout.js'
  import boxDialogue from './boxDialogue.vue'
  import { routeJump } from '../../../router/index'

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

 async  function renderComponent () {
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

        console.log(`output->import.meta`, import.meta.env)
        if (import.meta.env.DEV) {
          const path = `${state.path.includes('kernel--')}` ? `../../../../../../2.${state.path}` : `${state.path}`
          console.log(`statestatestatestate->path`,path)

          state.component = markRaw(
            defineAsyncComponent({
              loader: () => import(/* @vite-ignore */ path),
              errorComponent: () => `<h1>error</h1>`,
            })
          )
          console.log(state.component, 'state.component.value')
        } else {
          //是否注册过的组件

            try {
              const res = await fetch(`./.vite/manifest.json`)
              const manifest = await res.json()

              console.log('mainfest', manifest)
              const itme = Object.keys(manifest).find(k => k.includes(state.path))
              console.log('[urlurlurl] url:', url)
              const uuurl = window.location.origin + window.location.pathname + manifest[itme].file
              console.log(`output->uuurl`, uuurl)
              const mod = await import(/* @vite-ignore */ uuurl)
              state.component = markRaw(mod.default)
              console.log('state.component:', state.component)
              console.log('[DynamicModules] 生产环境加载组件:', itme)
            } catch (err) {
              console.error('[DynamicModules] 加载 manifest.json 失败:', err)
            }
            // modules[state.path]().then((mod) => {
            //   const components = mod.default
            //   state.component = markRaw(components)
            //   // defineAsyncComponent 方法会影响缓存
            //   // defineAsyncComponent(
            //   //   () =>
            //   //     new Promise((resolve, reject) => {
            //   //       resolve(mod.default)
            //   //     })
            //   // )
            // })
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
    background: #F2F2F2;
  }
</style>
