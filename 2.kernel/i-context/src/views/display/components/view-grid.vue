<template>
  <div ref="grid" class="v-grid v-layout">
    <template v-if="!state.data.length">
      <div class="empty-info"> 流式面板 </div>
    </template>
    <template v-else>
      <grid-layout
        :layout="state.data"
        :col-num="state.config.colNum"
        :row-height="state.config.rowHeight"
        :is-draggable="state.config.isDraggable"
        :is-resizable="state.config.isResizable"
        :is-mirrored="false"
        :vertical-compact="state.config.compact"
        :margin="state.config.margin"
        :use-css-transforms="false"
        :autoSize="false"
        @layout-created="layoutCreatedEvent"
        @layout-before-mount="layoutBeforeMountEvent"
        @layout-mounted="layoutMountedEvent"
        @layout-ready="layoutReadyEvent"
        @layout-updated="layoutUpdatedEvent"
      >
        <grid-item
          @click="clickEvent(panel)"
          @dblclick="doubleClickEvent(panel)"
          v-for="(panel, index) in state.data"
          :x="parseInt(panel.x)"
          :y="parseInt(panel.y)"
          :w="parseInt(panel.w)"
          :h="parseInt(panel.h)"
          :i="panel.i"
          :key="panel.i"
          :id="panel.i"
          :class="{
            'view-panel': true,
            'view-panel-normal': state.panel == null || (state.panel && state.panel.i != panel.i),
            'view-panel-auxiliary': state.panel != null && state.panel.i == panel.i
          }"
          @resize="resizeEvent"
          @move="moveEvent"
          @resized="resizedEvent"
          @moved="movedEvent"
        >
        <view-adaptor :data="panel" :z-index="props.zIndex" :render-type="props.renderType"></view-adaptor>
        <!--
        <template v-if="panel.showLabel == 'Y'">
            <div class="flex-column" style="width: 100%; height: 100%">
                <div
                    class="label flex-row icon-move"
                    :style="{ 'border-color': theme.color, width: '100%' }"
                >
                    <v-icon
                    :value="panel.labelIcon"
                    :size="'14px'"
                    :color="theme.color"
                    :style="{ 'margin-right': '4px' }"
                    />
                    <span>{{ panel.label }}</span>
                </div>
                <div style="height: calc(100% - 24px); width: 100%">
                    <view-adaptor :data="panel" :z-index="props.zIndex" :render-type="props.renderType"></view-adaptor>
                </div>
                </div>
        </template>
        <template v-else>
            <view-adaptor :data="panel" :z-index="props.zIndex" :render-type="props.renderType"></view-adaptor>
        </template>
        -->
        </grid-item>
      </grid-layout>
    </template>
  </div>
</template>

<script setup>
  import { ref, toRefs, computed, reactive, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'
  import elementResizeDetectorMaker from 'element-resize-detector'
  import { getPanel, getPixelPosition, move, resize } from '../scripts/view-utils.js'
  import ViewPanel from './view-panel.vue'
  import ViewAdaptor from './view-adaptor.vue'
  import {VIcon} from '@e-hci/shared--modules'
  import { dom } from '@e-hci/shared--utils'
  import { useTheme, useEventBus } from '@e-hci/shared--hooks'
  const { theme } = useTheme()
  const { $EventBus } = useEventBus()
  const grid = ref(null)
  let erd = null
  let resizeObserver = null
  const props = defineProps({
    modelValue: {
      type: Array,
      default: function () {
        return []
      }
    },
    zIndex: {
      type: [String, Number],
      default: function () {
        return ''
      }
    },
    renderType: {
      type: [String],
      default: function () {
        return ''
      }
    }
  })
  const state = reactive({
    data: props.modelValue,
    config: {
      colNum: 100,
      margin: [4, 4],
      rowHeight: 1,
      compact:true,
      isDraggable: true,
      isResizable: true
    },
    panel: null
  })

  watch(
    () => props.modelValue,
    (newVal, oldVal) => {
      state.data = newVal
    },
    { deep: true }
  )
  const clickEvent = function (panel) {
    if (props.renderType == 'D') {
      $EventBus.emit('panelClick', panel)
    }
    state.panel=panel;
    event.preventDefault()
    event.stopPropagation()
    return false
  }
  const doubleClickEvent = function (panel) {
    if (props.renderType == 'D') {
      $EventBus.emit('panelDoubleClick', panel)
    }
    event.preventDefault()
    event.stopPropagation()
    return false
  }
  //提供外部选择panel
 $EventBus.on('panelSelect', clickEvent)

// 布局组件的生命周期  参数newLayout=> 布局的数据 每个布局数据
const layoutCreatedEvent = function (newLayout) {
    //console.log("1Created");
  }
  const layoutBeforeMountEvent = function (newLayout) {
    //console.log("2Mount");
  }
  const layoutMountedEvent = function (newLayout) {
    //console.log("3Mounted");
  }
  const layoutReadyEvent = function (newLayout) {
    //console.log("4Ready");
  }
  const layoutUpdatedEvent = function (newLayout) {
    //console.log("Updated");
  }

  const resizeEvent = function (i, newH, newW, newHPx, newWPx) {
    //console.log("大小正在改变",i, newH, newW, newHPx, newWPx);
  }
  const moveEvent = function (i, newX, newY) {
    //console.log("正在移动",i, newX, newY);
  }
  const resizedEvent = function (i, newH, newW, newHPx, newWPx) {
    //console.log("大小改变完了",i, newH, newW, newHPx, newWPx);
  }
  const movedEvent = function (i, newX, newY) {
    // console.log("移动结束了", i, newX, newY);
  }

  defineExpose({
    state,
    grid
  })
  const maxzIndex = computed(() => {
    return dom.getMaxZIndex()
  });
  onMounted(() => {
    
  })
  onBeforeUnmount(() => {
    $EventBus.off('panelSelect', clickEvent)
  })
</script>
<style lang="scss" scoped>
  @import '../styles/view-utils.scss';
  @import '../styles/view-layout.scss';
  .v-grid {
    width: 100%;
    height: 100%;
  }
  :deep(.vue-grid-item > .vue-resizable-handle) {
    z-index: v-bind('maxzIndex');
    position: absolute;
    width: 20px;
    height: 20px;
    bottom: 0;
    right: 0;
    background-image: url('data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNjM5MDI5MzY1MjY1IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQ5NjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxkZWZzPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+PC9zdHlsZT48L2RlZnM+PHBhdGggZD0iTTkzOC42NjY2NjcgOTM4LjY2NjY2NyA4NTMuMzMzMzMzIDkzOC42NjY2NjcgODUzLjMzMzMzMyA4NTMuMzMzMzMzIDkzOC42NjY2NjcgODUzLjMzMzMzMyA5MzguNjY2NjY3IDkzOC42NjY2NjdNOTM4LjY2NjY2NyA3NjggODUzLjMzMzMzMyA3NjggODUzLjMzMzMzMyA2ODIuNjY2NjY3IDkzOC42NjY2NjcgNjgyLjY2NjY2NyA5MzguNjY2NjY3IDc2OE03NjggOTM4LjY2NjY2NyA2ODIuNjY2NjY3IDkzOC42NjY2NjcgNjgyLjY2NjY2NyA4NTMuMzMzMzMzIDc2OCA4NTMuMzMzMzMzIDc2OCA5MzguNjY2NjY3TTc2OCA3NjggNjgyLjY2NjY2NyA3NjggNjgyLjY2NjY2NyA2ODIuNjY2NjY3IDc2OCA2ODIuNjY2NjY3IDc2OCA3NjhNNTk3LjMzMzMzMyA5MzguNjY2NjY3IDUxMiA5MzguNjY2NjY3IDUxMiA4NTMuMzMzMzMzIDU5Ny4zMzMzMzMgODUzLjMzMzMzMyA1OTcuMzMzMzMzIDkzOC42NjY2NjdNOTM4LjY2NjY2NyA1OTcuMzMzMzMzIDg1My4zMzMzMzMgNTk3LjMzMzMzMyA4NTMuMzMzMzMzIDUxMiA5MzguNjY2NjY3IDUxMiA5MzguNjY2NjY3IDU5Ny4zMzMzMzNaIiBwLWlkPSI0OTYzIiBmaWxsPSIjNDA5RUZGIj48L3BhdGg+PC9zdmc+');
    //background: url("data:image/svg+xml;base64,PHN2ZyBzdHlsZT0iYmFja2dyb3VuZC1jb2xvcjojZmZmZmZmMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjYiIGhlaWdodD0iNiI+PHBhdGggZD0iTTYgNkgwVjQuMmg0LjJWMEg2djZ6IiBvcGFjaXR5PSIuMzAyIi8+PC9zdmc+");
    background-position-x: 0%;
    background-position-y: 0%;
    background-repeat: repeat;
    background-origin: padding-box;
    background-position: 100% 100%;
    padding: 0 0px 0px 0;
    background-repeat: no-repeat;
    background-origin: content-box;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    cursor: se-resize;
    // background: url("data:image/svg+xml;base64,PHN2ZyBzdHlsZT0iYmFja2dyb3VuZC1jb2xvcjojZmZmZmZmMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjYiIGhlaWdodD0iNiI+PHBhdGggZD0iTTYgNkgwVjQuMmg0LjJWMEg2djZ6IiBvcGFjaXR5PSIuMzAyIi8+PC9zdmc+"), linear-gradient(#f00,#f00);
  }

 
</style>
