<template>
  <div class="content flex-column" style="width: 100%; height: 100%">
    <el-scrollbar style="width: 100%; height: 100%">
      <grid-layout
        :layout="state.layoutData"
        :col-num="state.config.colNum"
        :row-height="state.config.rowHeight"
        :is-draggable="state.config.isDraggable"
        :is-resizable="state.config.isResizable"
        :is-mirrored="false"
        :vertical-compact="true"
        :margin="state.config.margin"
        :use-css-transforms="true"
        :autoSize="false"
        @layout-created="layoutCreatedEvent"
        @layout-before-mount="layoutBeforeMountEvent"
        @layout-mounted="layoutMountedEvent"
        @layout-ready="layoutReadyEvent"
        @layout-updated="layoutUpdatedEvent"
      >
        <grid-item
          @click="handleSelect($event, item)"
          v-for="(item, index) in state.layoutData"
          :x="item.x"
          :y="item.y"
          :w="item.w"
          :h="item.h"
          :i="item.i"
          :key="item.i"
          :id="item.i"
          dragAllowFrom=".icon-move"
          @mouseover="hoverItem($event, item)"
          @mouseleave="leaveItem($event, item)"
          @resize="resizeEvent"
          @move="moveEvent"
          @resized="resizedEvent"
          @moved="movedEvent"
          :style="[
            {
              zIndex: parseInt(props.zIndex),
              border:
                state.selectItem && state.selectItem.i == item.i && state.renderType === 'D'
                  ? '1px dashed red'
                  : '1px solid ' + theme.color,
            },
            item.origin.style,
          ]"
        >
          <!--设计模式 遮罩层-->
          <div
            v-if="state.renderType === 'D'"
            class="icon-move"
            :style="{
              zIndex: parseInt(props.zIndex),
            }"
          >
          </div>
          <!-- 单组件 -->
          <template v-if="item.origin.component == 'singlepanel'">
            <div style="width: 100%; height: 100%">singlepanel单组件</div>
          </template>
          <!-- 页签组件 -->
          <template v-if="item.origin.component == 'tabpanel'">
            <div style="width: 100%; height: 100%">tabpanel页签组件</div>
          </template>
          <!-- gird布局组件 -->
          <template v-if="item.origin.component == 'drawpanel'">
            <adaptor v-model="item.origin.data" :render-type="state.renderType" :z-index="1 + parseInt(props.zIndex)"></adaptor>
          </template>
        </grid-item>
      </grid-layout>
    </el-scrollbar>
  </div>
</template>

<script setup>
  import {
    inject,
    ref,
    toRefs,
    reactive,
    getCurrentInstance,
    computed,
    defineComponent,
    nextTick,
    watch,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
  } from 'vue'

  import { func } from '@e-hci/shared--utils'
  import { useRouter, useRoute } from 'vue-router'
  import useTheme from '@e-hci/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  const router = useRouter()
  const route = useRoute()

  const props = defineProps({
    modelValue: {
      type: Array,
      default: function () {
        return []
      },
    },
    renderType: {
      type: String,
      default: function () {
        return 'D'
      },
    },
    zIndex: {
      type: [String, Number],
      default: function () {
        return 9
      },
    },
  })

  const state = reactive({
    data: props.modelValue, //原始数据
    renderType: props.renderType,
    cacheData: {}, //缓存数据 按KEY记录
    layoutData: [], //当前数据
    originData: [], //格式化后的原始数据
    hoverkey: '',
    selectItem: null,
    config: {
      colNum: 100,
      itemW: 50,
      itemH: 40,
      layoutkey: 'dyn_layoutkey_1',
      margin: [2, 2],
      rowHeight: 1, // 一行高度
      isDraggable: true,
      isResizable: true,
    },
    menuConfig: {
      visible: false,
      left: 0,
      top: 0,
    },
  })
  watch(
    () => props.modelValue,
    (newVal, oldVal) => {
      state.data = newVal
      Initializer()
    },
    { deep: true }
  )

  const format_for_grid = function () {
    state.layoutData = []
    for (let i = 0; i < state.data.length; i++) {
      const row = state.data[i]
      if (row['valid'] == 'N') {
        continue
      }
      generator_to_grid(row)
    }
  }

  // 添加项目
  const generator_to_grid = function (row) {
    let item = {
      x: parseInt(row.coord.x) || 0,
      y: parseInt(row.coord.y) || 0,
      w: parseInt(row.coord.w) || state.config.itemW,
      h: parseInt(row.coord.h) || state.config.itemH,
      i: row.id,
      origin: JSON.parse(JSON.stringify(row)),
    }
    //计算位置
    let Ys = [],
      maxX = 0,
      maxY = 0,
      edgeX = 0,
      edgeY = 0
    state.layoutData.map((item) => {
      Ys.push(item.y + item.h)
    })
    edgeY = (Ys.length && Math.max.apply(null, Ys)) || 0
    item.y = edgeY
    state.layoutData.push(item)
  }

  const saveLayout = () => {}

  const emit = defineEmits(['update:modelValue'])
  const format_for_model = function () {
    //使用原始数据更新
    let model = []
    for (let i = 0; i < state.layoutData.length; i++) {
      const row = state.layoutData[i]
      model.push(generator_to_model(JSON.parse(JSON.stringify(row))))
    }
    emit('update:modelValue', model)
  }
  const generator_to_model = function (row) {
    let item = row.origin
    item.coord.w = row.w
    item.coord.h = row.h
    item.coord.x = row.x
    item.coord.y = row.y
    return item
  }

  const hoverItem = function (event, item) {
    //$event.currentTarget.
    state.hoverkey = item.i
  }
  const leaveItem = function (event, item) {
    state.hoverkey = ''
  }
  const handleSelect = function (event, item) {
    state.selectItem = item
    event.preventDefault()
    event.stopPropagation()
    return false
  }
  const handleClone = function (event, item) {
    //generator(item, item.UNIT_X, item.UNIT_Y + state.config.itemH)
  }
  const handleDelete = function (event, _item) {}

  const resizeEvent = function (i, newH, newW, newHPx, newWPx) {
    event.preventDefault()
    event.stopPropagation()
    return false
  }
  const moveEvent = function (i, newX, newY) {
    event.preventDefault()
    event.stopPropagation()
    return false
  }
  const resizedEvent = function (i, newH, newW, newHPx, newWPx) {
    if (state.renderType === 'V') {
      saveLayout()
    } else {
      format_for_model()
    }
  }
  const movedEvent = function (i, newX, newY) {
    if (state.renderType === 'V') {
      saveLayout()
    } else {
      format_for_model()
    }
    event.preventDefault()
    event.stopPropagation()
    return false
  }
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
    //console.log(state.data);
    //format_for_model()
  }
  const Initializer = function () {
    /*
    cacheData:[],//缓存数据
    layoutData:[],//当前数据
    originData:[],//原始数据
    */

    format_for_grid()
    return

    new Promise((resolve, reject) => {
      //取配置数据 originData
      format_for_grid()
      resolve()
    })
      .then(() => {
        //处理用户配置缓存 cacheData
        return new Promise((resolve, reject) => {
          if (state.renderType === 'V') {
            state.LOGON = func.GET_LOGON()
            //按路由记录route.name
            const key = 'view_layout_' + route.name + '_' + state.LOGON['USER.ID'] + '_' + state.LOGON['ROLE.ID']
            const cacheData = window.localStorage.getItem(key)
            if (cacheData) {
              state.cacheData = JSON.parse(cacheData)
            } else {
              state.cacheData = {}
            }
          }
          resolve()
        })
      })
      .then(() => {
        //处理渲染数据 layoutData
        let layoutData = [],
          h = 0,
          defAry = JSON.parse(JSON.stringify(state.originData))
        if (state.cacheData && JSON.stringify(state.cacheData) != '{}') {
          for (let i in defAry) {
            if (state.cacheData[defAry[i].i]) {
              let item = { ...defAry[i], ...state.cacheData[defAry[i].i] }
              layoutData.push(item)
              if (item.h > h) {
                h = item.h
              }
            } else {
              let item = { ...defAry[i] }
              item.h = h
              layoutData.push(item)
            }
          }
        } else {
          layoutData = defAry
        }
        state.layoutData = layoutData
      })
  }
  onMounted(() => {
    nextTick(function () {
      Initializer()
    })
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    -webkit-user-select: none; /* Safari */
    -moz-user-select: none; /* Firefox */
    -ms-user-select: none; /* IE10+/Edge */
    user-select: none; /* Standard syntax */
  }

  .vue-grid-layout {
    //background: #eee;
    height: 100%;
  }

  .card-title {
    height: 24px;
    font-size: 12px;
    border-bottom: 0.5px dashed #409eff;
    justify-content: flex-start;
    align-items: center;
    padding: 4px;
  }

  :deep(.vue-grid-item > .vue-resizable-handle) {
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

  :deep(.vue-grid-placeholder) {
    background-color: #409eff;
  }

  .vue-grid-item {
    //background: aquamarine;
    z-index: 9;
    border: 1px dashed #409eff;
  }

  .item-action-bar {
    /*border: 1px solid #dcdfe6;*/
    position: fixed;
    right: 14px;
    bottom: 0px;
    z-index: 9999;
    justify-content: center;
    align-items: center;
  }

  .item-action {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    width: 24px;
    font-size: 14px;
    cursor: pointer;
  }

  .contextmenu {
    position: absolute;
    margin: 0;
    background: #f3f6fb;
    z-index: 100;
    list-style-type: none;
    padding: 5px 0;
    //border-radius: 4px;
    font-size: 12px;
    color: #333;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);
  }

  .contextmenu > li {
    margin: 0;
    padding: 5px;
    cursor: pointer;

    &:hover {
      background: rgb(6, 239, 25);
    }
  }
  .icon-move {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: calc(100% - 20px);
  }
</style>
