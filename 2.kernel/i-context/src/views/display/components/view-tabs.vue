<template>
  <div :class="['v-tabs-content', 'cover-all', computedLayout]" :style="style">
    <div class="v-tabs-banner">
      <template v-for="(item, index) in state.data" :key="item.i">
        <div
          v-if="!item.banner || item.banner === 'normal' || index == state.data.length - 1"
          class="v-tabs-item v-tabs-label-normal"
          @click="tabClickHandler($event, item)"
          :style="{
            color: state.active == item[state.activeKey] ? '#FFF' : defaultColor,
            'background-color': state.active == item[state.activeKey] ? activeColor : '#FFF',
            'border-color': state.active == item[state.activeKey] ? activeColor : '#dcdfe6',
            'border-left': index == 0 ? '1px solid #dcdfe6' : 'none',
          }"
        >
          <span>{{ item.label }}</span>
        </div>
        <div
          v-if="item.banner === 'arrows' && index != state.data.length - 1"
          class="v-tabs-item v-tabs-label-arrows"
          @click="tabClickHandler($event, item)"
          :style="{
            color: state.active == item[state.activeKey] ? '#FFF' : defaultColor,
            'background-color': state.active == item[state.activeKey] ? activeColor : '#FFF',
            'border-color': state.active == item[state.activeKey] ? activeColor : '#dcdfe6',
            'border-left': index == 0 ? '1px solid #dcdfe6' : 'none',
          }"
        >
          <span>{{ item.label }}</span>
        </div>
      </template>
    </div>
    <div class="v-tabs-view">
      <template v-if="!state.data.length">
        <div class="empty-info"> 页签面板 </div>
      </template>
      <template v-else>
        <!-- <view-adaptor v-model="state.data" :z-index="props.zIndex" :render-type="props.renderType" :active-panel="state.active">
        </view-adaptor>  -->
        <view-adaptor :data="activeTabsId" :z-index="props.zIndex" :render-type="props.renderType"> </view-adaptor>
      </template>
    </div>
  </div>
</template>
<script setup>
  import { ref, reactive, computed, inject, onBeforeUnmount, watch } from 'vue'
  import { findParent } from '../scripts/view-utils.js'
  import ViewCanvas from './view-canvas.vue'
  import { useEventBus } from '@e-hci/shared--hooks'
  import { computedLayout } from '../computedLayout.js'
  import ViewAdaptor from './view-adaptor.vue'

  const { $EventBus } = useEventBus()
  const props = defineProps({
    modelValue: {
      type: Array,
      default: function () {
        return []
      },
    },
    zIndex: {
      type: [String, Number],
      default: function () {
        return ''
      },
    },
    renderType: {
      type: [String],
      default: function () {
        return ''
      },
    },
    width: {
      type: [String],
      default: () => '',
    },
    height: {
      type: [String],
      default: () => '',
    },
    fontSize: {
      type: String,
      default: () => '',
    },
    activeColor: {
      type: [String],
      default: () => '#1dd2af',
    },
    defaultColor: {
      type: [String],
      default: () => '#000',
    },
  })
  const tabs = ref(null)
  // 定义初始组件
  let state = reactive({
    data: props.modelValue,
    active: '',
    width: props.width,
    height: props.height,
    fontSize: props.fontSize,
    activeKey: 'i',
  })

  // 默认展示第一个tab内容
  state.active = state.data.length ? state.data[0].i : ''

  const activeTabsId = computed(() => state.data.find((it) => it.i === state.active))

  watch(
    () => props.modelValue,
    (newVal, oldVal) => {
      state.data = props.modelValue
    },
    { deep: true }
  )

  const style = computed(() => {
    const style = { 'font-size': props.fontSize, width: props.width, height: props.height }
    return style
  })

  const view = inject('view')

  const tabClickHandler = function (e, tab) {
    state.active = tab.i
    if (props.renderType == 'D') {
      $EventBus.emit('panelClick', tab)
    }
    event.preventDefault()
    event.stopPropagation()
    return false
  }

  const handleSetActive = function (panel) {
    if (state.data.indexOf(panel) != '-1') {
      state.active = panel.i
    }
    //父级处理
    const parentPanel = findParent(view.appViewUnits, panel.i)
    if (parentPanel) {
      $EventBus.emit('setActiveTab', parentPanel)
    }
  }
  $EventBus.on('setActiveTab', handleSetActive)
  //提供外部选择panel
  $EventBus.on('panelSelect', handleSetActive)

  //初始化全局配置
  const Initializer = function () {}
  Initializer()
  onBeforeUnmount(() => {
    //取消订阅
    $EventBus.off('setActiveTab', handleSetActive)
    $EventBus.off('panelSelect', handleSetActive)
  })
</script>
<style scoped rel="stylesheet/scss" lang="scss">
  @import '../styles/view-utils.scss';
  @import '../styles/view-layout.scss';

  .v-tabs-content {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: column;
    justify-content: flex-start;
    //cursor: default;
    height: 100%;
  }
  .v-tabs-banner {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    cursor: default;
    width: 100%;
    height: 32px;
    border-bottom: 1px solid #dcdfe6;
  }

  .v-tabs-item {
    //z-index: 10;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: center;
    align-items: center;
    min-width: 100px;
    height: 100%;
    border: 1px solid #dcdfe6;
    cursor: pointer;
    height: 24px;
    //margin-right: 20px;
  }

  .v-tabs-label-normal {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    align-content: center;
    min-width: 100px;
  }
  .v-tabs-label-arrows {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    align-content: center;
    min-width: 100px;
    position: relative;
  }

  .v-tabs-label-arrows:after {
    z-index: 100;
    content: '';
    position: absolute;
    right: -10px;
    top: 2.5px;
    /* move it down because of rounded corners */
    height: 16.97px; //288开方
    /* button_inner_height / sqrt(2) */
    width: 16.97px;
    /* same as height */
    background: inherit;
    /* use parent background */
    border: 1px solid #dcdfe6;
    //border-left: none;
    //border-bottom: none;

    border-right: none;
    border-top: none;

    border-radius: 0 !important;
    -webkit-transform: rotate(225deg);
    -ms-transform: rotate(225deg);
    transform: rotate(225deg);
  }

  .v-active-arrow {
    display: 'inline-block';
    width: 0px;
    height: 0px;
    border: 4px solid transparent;
    border-top-color: transparent;
    //border-top-color: #1dd2af;
  }

  .v-active-line {
    display: 'inline-block';
    width: 100%;
    height: 0px;
    border-top: 1px solid transparent;
    border-top-color: transparent;
  }

  .v-tabs-view {
    position: relative;
    width: 100%;
    height: calc(100% - 32px);
  }
  .v-tabs-pane {
    position: relative;
    width: 100%;
    height: 100%;
  }
</style>
