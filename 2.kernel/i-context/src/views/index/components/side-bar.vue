<template>
  <div
    class="sidebar flex-row"
    :style="{ width: props.isCollapse == true ? props.minSize : props.maxSize }"
    v-click-outside="onClickOutside"
  >
    <div ref="icontrigger" class="flex-column trigger">
      <div class="trigger-icon">
        <span class="arrow-left-box" :class="props.isCollapse == true ? 'arrow-left-active' : ''" @click="targetIcon">
          <el-icon :style="{ color: theme.color, 'font-size': '16px' }">
            <Fold />
          </el-icon>
        </span>
      </div>
      <el-scrollbar class="trigger-list">
        <div class="flex-column" style="width: 100%; height: 100%; justify-content: flex-start; align-items: center">
          <div
            v-for="(item, index) in menuTree"
            @click="AppClickHandler(item)"
            class="flex-column trigger-list-icon"
            :key="index"
            :style="calIconStyle(item)"
            @mouseover="hoverIcon($event, item)"
            @mouseleave="leaveIcon($event, item)"
          >
            <el-tooltip :content="item.MENU_NAME" placement="right">
              <v-icon :value="item.MENU_ICON" size="16px" />
            </el-tooltip>
          </div>
        </div>
      </el-scrollbar>
    </div>
    <div class="flex-column menu-container" v-show="props.isCollapse == false">
      <div class="flex-row menu-query">
        <input placeholder="请输入" v-model="filterText" @keyup.enter="filterTree()" @input="filterTree()" />
      </div>
      <el-scrollbar class="menu-data">
        <vertical-menu
          :data="state.menudata"
          :active-id="state.curId"
          :text-color="'#000'"
          :active-color="theme.color"
          :font-size="'12px'"
          :expand="state.openeds"
          @node-click="menuNodeClick"
        />
      </el-scrollbar>
    </div>

    <div v-show="state.FloatMenu" class="float-menu-container" :style="state.fix">
      <div class="flex-row float-menu-query">
        <input placeholder="请输入" v-model="filterText" @keyup.enter="filterTree()" @input="filterTree()" />
      </div>
      <el-scrollbar class="float-menu-data">
        <vertical-menu
          :data="state.menudata"
          :active-id="state.curId"
          :text-color="'#FFF'"
          :active-color="theme.color"
          :font-size="'12px'"
          :expand="state.openeds"
          @node-click="menuNodeClick"
        />
      </el-scrollbar>
    </div>
  </div>
</template>
<script setup>
  import {
    inject,
    ref,
    toRefs,
    reactive,
    getCurrentInstance,
    onMounted,
    watch,
    nextTick,
    defineComponent,
    computed,
    markRaw,
    defineAsyncComponent
  } from 'vue'
  import { useRouter } from 'vue-router'
  import { generateMenu, generateRoute } from '../index.ts'
  import { tool, func, dom } from '@e-hit/shared--utils'
  import { useViewStore, useAppStore } from '@e-hit/shared--stores'
  import { VIcon } from '@e-hit/shared--modules'
  import VerticalMenu from './vertical-menu.vue'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  const props = defineProps({
    isCollapse: [String, Boolean],
    minSize: String,
    maxSize: String
  })
  const ViewStore = useViewStore()
  const AppStore = useAppStore()
  const router = useRouter()

  const state = reactive({
    activeIndex: 'Home',
    LOGON: {},
    menudata: [],
    variables: {
      menuText: '#fff', // "#bfcbd9"
      menuActiveText: '#ffd04b'
    },
    tree: [],
    openeds: [],
    curId: '',
    FloatMenu: false,
    hoverApp: null,
    fix: {}
  })
  const icontrigger = ref(null)
  const emit = defineEmits(['targetIcon'])
  const targetIcon = function () {
    emit('targetIcon', !props.isCollapse)
    //关闭悬浮菜单
    state.FloatMenu = false
  }

  const menuTree = computed(() => {
    return ViewStore.GET_TREE()
  })
  watch(
    () => menuTree,
    (newValue, oldValue) => {
      setDefault()
    },
    { deep: true }
  )

  const hoverIcon = function ($event, item) {
    state.hoverApp = item
  }
  const leaveIcon = function ($event, item) {
    state.hoverApp = null
  }
  const calIconStyle = (item) => {
    let style = ''
    if (isActive(item)) {
      style = 'color:#fff;background:' + theme.value.color + ';'
    } else {
      if (state.hoverApp && item.MENU_CODE == state.hoverApp.MENU_CODE) {
        style = 'color:' + theme.value.color + ';border-color:' + theme.value.color + ';'
      }
    }
    return style
  }
  const isActive = function (item) {
    return ActiveMap.value && ActiveMap.value.MENU_CODE == item.MENU_CODE
  }

  const setDefault = () => {
    ViewStore.SET_ACT(null)
    initMenudata(menuTree.value)
  }

  const initMenudata = (item) => {
    state.menudata = JSON.parse(JSON.stringify(item))
    state.tree = JSON.parse(JSON.stringify(item))
  }
  const ActiveMap = computed(() => {
    const activeMap = ViewStore.GET_ACT()
    return activeMap
  })
  const AppClickHandler = (item) => {
    //再次点击 取消选中 显示全部菜单
    if (ActiveMap.value && ActiveMap.value.MENU_CODE == item.MENU_CODE) {
      ViewStore.SET_ACT(null)
      initMenudata(menuTree.value)
    } else {
      ViewStore.SET_ACT(item)
      initMenudata([item])
    }

    //菜单折叠-->打开悬浮菜单
    if (props.isCollapse && !state.FloatMenu) {
      showFloatMenu()
    }
  }
  const showFloatMenu = () => {
    if (icontrigger.value) {
      const targetTop = dom.getTop(icontrigger.value)
      const targetLeft = dom.getLeft(icontrigger.value)
      const targetWidth = icontrigger.value.offsetWidth
      const targetHeight = icontrigger.value.offsetHeight
      state.fix = {
        left: targetLeft + targetWidth + 'px',
        top: targetTop + 'px',
        height: 'calc(100% - ' + targetTop + 'px)'
      }
      state.FloatMenu = true
    }
  }

  const menuNodeClick = function (data) {
    state.curId = data.MENU_CODE
    if (data.MENU_VIEW && data.MENU_VIEW.VIEW_UNIT.length > 0) {
      generateRoute(router, data.MENU_CODE)
    }
  }

  const filterText = ref()
  watch(
    () => filterText,
    (newValue, oldValue) => {
      //直接监听
      if (newValue.length > 0) {
        filterTree()
      } else {
        state.menudata = state.tree
      }
    }
  )
  const filterTree = () => {
    let treeArr = JSON.parse(JSON.stringify(state.tree))
    let keywords = filterText.value
    let filterData = tool.filterTree({
      value: keywords,
      data: treeArr,
      prop: 'MENU_NAME',
      filter: true,
      callback: function (node) {
        //console.log(node)
      }
    })
    state.menudata = filterData
    //展开
    let openeds = []
    function openeNode(data) {
      data.forEach((item, index, array) => {
        if (openeds.indexOf(item.MENU_CODE) == '-1') {
          openeds.push(item.MENU_CODE)
        }
        if (item.children && item.children.length > 0) {
          openeNode(item.children)
        }
      })
    }
    openeNode(filterData)
    state.openeds = openeds
  }
  // 定义局部自定义指令，这里是在 setup 标签下编写，指令名称以 v 开头，无需额外注册逻辑
  const vClickOutside = {
    mounted(el, binding) {
      function eventHandler(e) {
        if (el.contains(e.target)) {
          return false
        }
        // 如果绑定的参数是函数，正常情况也应该是函数，执行
        if (binding.value && typeof binding.value === 'function') {
          binding.value(e)
        }
      }
      // 用于销毁前注销事件监听
      el.__click_outside__ = eventHandler
      // 添加事件监听
      document.addEventListener('click', eventHandler)
    },
    beforeUnmount(el) {
      // 移除事件监听
      document.removeEventListener('click', el.__click_outside__)
      // 删除无用属性
      delete el.__click_outside__
    }
  }

  const onClickOutside = (el) => {
    state.FloatMenu = false
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    setDefault()
  }
  onMounted(() => {
    //nextTick(function () {
    Initializer()
    //});
  })
</script>
<style scoped src="../../../styles/index.scss" lang="scss"></style>
<style rel="stylesheet/scss" lang="scss" scoped>
  .sidebar {
    width: 100%;
    height: 100%;
    position: relative;
    box-sizing: border-box;
    overflow: hidden;
  }
  .trigger {
    width: v-bind('props.minSize');
    height: 100%;
  }
  .trigger-icon {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    border-bottom: 1px solid #d8dce5;
    box-sizing: border-box;
    width: 100%;
    height: 36px;
  }
  .arrow-left-box {
    transition: all 0.5s;
    transform-origin: center center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }

  .arrow-left-active {
    transform: rotate(180deg);
  }
  .trigger-list {
    width: 100%;
    height: calc(100% - 36px);
  }
  .trigger-list-icon {
    width: 26px;
    height: 26px;
    justify-content: center;
    align-items: center;
    border: 1px solid #d8dce5;
    box-sizing: border-box;
    margin-top: 4px;
    border-radius: 4px;
  }
  .menu-container {
    width: calc(100% - v-bind('props.minSize'));
    height: 100%;
  }

  .menu-query {
    justify-content: center;
    align-items: center;
    border-left: 1px solid #d8dce5;
    border-bottom: 1px solid #d8dce5;
    box-sizing: border-box;
    height: 36px;
    width: 100%;
  }

  .menu-query input {
    border: 0;
    border-radius: 0;
    width: calc(100% - 8px);
    height: calc(100% - 6px);
    font-size: 12px;
    outline: 0;
  }
  .menu-query input:focus {
    //border: 1px solid #d8dce5;
    border: 0;
    outline: 0;
    border-radius: 0;
  }

  .menu-data {
    border-left: 1px solid #d8dce5;
    box-sizing: border-box;
    width: 100%;
    height: calc(100% - 36px);
  }

  .float-menu-container {
    width: calc(v-bind('props.maxSize') - v-bind('props.minSize'));
    //height: calc(100% - 44px);
    z-index: 999;
    position: fixed;
    //left: 40px;
    //top: 44px;
    box-sizing: border-box;
    border-right: 1px solid #d8dce5;
    border-top: 1px solid #d8dce5;
    background: transparent;
    background-color: rgba(0, 0, 0, 0.5);
  }

  .float-menu-query {
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    height: 36px;
    width: 100%;
  }

  .float-menu-query input {
    border: 0;
    border-radius: 0;
    width: calc(100% - 8px);
    height: calc(100% - 6px);
    font-size: 12px;
    outline: 0;
  }
  .float-menu-query input:focus {
    //border: 1px solid #d8dce5;
    border: 0;
    outline: 0;
    border-radius: 0;
  }

  .float-menu-data {
    border-left: 0;
    box-sizing: border-box;
    width: 100%;
    height: calc(100% - 36px);
  }
</style>
