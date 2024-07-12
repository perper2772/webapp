<template>
  <div
    :class="['sidebar', 'flex-row', props.isCollapse ? 'lay-sider-expansion' : 'lay-sider-colapse']"
    v-click-outside="onClickOutside"
  >
    <div class="flex-column" :style="{ width: '34px', height: '100%', 'border-right': '1px solid #d8dce5' }">
      <div class="menu-contrl" style="width: 100%; height: 34px">
        <span class="arrow-left-box" :class="props.isCollapse === false ? 'arrow-left-active' : ''" @click="targetIcon">
          <el-icon :style="{ color: theme.color, 'font-size': '16px' }">
            <Fold />
          </el-icon>
        </span>
      </div>
      <el-scrollbar style="width: 100%; height: calc(100% - 34px)">
        <div
          v-for="(item, index) in menuTree"
          @click="AppClickHandler(item)"
          class="flex-column app-icon"
          :key="index"
          :style="calIconStyle(item)"
          @mouseover="hoverIcon($event, item)"
          @mouseleave="leaveIcon($event, item)"
        >
          <el-tooltip :content="item.menuName" placement="right">
            <v-icon :value="item.menuIcon" :color="item.menuCode === state.hoverApp?.menuCode ? theme.color : ''" />
          </el-tooltip>
        </div>
      </el-scrollbar>
    </div>
    <div class="flex-column" v-show="props.isCollapse" style="width: calc(100% - 34px); height: 100%">
      <div class="menu-query">
        <input placeholder="请输入" v-model="filterText" @keyup.enter.prevent="filterTree" @input="filterTree" />
      </div>
      <el-scrollbar style="width: 100%; height: calc(100% - 34px)">
        <vertical-menu
          :data="state.menudata"
          :active-id="state.curId"
          :text-color="'#606266'"
          :active-color="theme.color"
          :expand="state.openeds"
          @node-click="menuNodeClick"
        />
      </el-scrollbar>
    </div>
    <div v-show="state.FloatMenu" class="float-menu lay-sider-default">
      <div class="menu-query">
        <input placeholder="请输入" v-model="filterText" @keyup.enter.prevent="filterTree()" @input="filterTree()" />
      </div>
      <el-scrollbar style="width: 100%; height: calc(100% - 34px)">
        <vertical-menu
          :data="state.menudata"
          :active-id="state.curId"
          :text-color="'#FFF'"
          :active-color="theme.color"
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
    defineAsyncComponent,
  } from 'vue'
  import { useRouter } from 'vue-router'
  import { generateMenu, generateRoute } from '../index.ts'
  import { tool, func, dom } from '@e-hci/shared--utils'
  import { useViewStore, useAppStore } from '@e-hci/shared--stores'
  import { VIcon } from '@e-hci/shared--modules'
  import VerticalMenu from './vertical-menu.vue'
  import useTheme from '@e-hci/shared--hooks/src/use-theme'
  const props = defineProps({
    isCollapse: [String, Boolean],
    minSize: String,
    maxSize: String,
  })

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const ViewStore = useViewStore()
  const AppStore = useAppStore()
  const router = useRouter()
  const theme = computed(() => AppStore.GET_THEME())

  const state = reactive({
    activeIndex: 'Home',
    LOGON: {},
    menudata: [],
    variables: {
      menuText: '#fff', // "#bfcbd9"
      menuActiveText: '#ffd04b',
    },
    tree: [],
    openeds: [],
    curId: '',
    FloatMenu: false,
    hoverApp: null,
  })
  const emit = defineEmits(['targetIcon'])
  const targetIcon = function () {
    emit('targetIcon', !props.isCollapse)
    //关闭悬浮菜单
    state.FloatMenu = false
  }
  const menuTree = computed(() => ViewStore.GET_TREE())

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
      if (state.hoverApp && item.menuCode == state.hoverApp.menuCode) {
        style = 'color:' + theme.value.color + ';border-color:' + theme.value.color + ';'
      }
    }
    return style
  }
  const isActive = function (item) {
    return ActiveMap.value && ActiveMap.value.menuCode == item.menuCode
  }
  const setDefault = () => {
    ViewStore.SET_ACT(null)
    initMenudata(menuTree.value)
    /*
      for (let key in menuTree.value) {
        if (menuTree.value.length > 0) {
          AppClickHandler(menuTree.value[0])
          break;
        }
      }
      */
  }

  const initMenudata = (item) => {
    state.menudata = item
    state.tree = item
  }
  const ActiveMap = computed(() => {
    const activeMap = ViewStore.GET_ACT()
    return activeMap
  })
  const AppClickHandler = (item) => {
    //再次点击 取消选中 显示全部菜单
    if (ActiveMap.value && ActiveMap.value.menuCode == item.menuCode) {
      ViewStore.SET_ACT(null)
      initMenudata(menuTree.value)
    } else {
      ViewStore.SET_ACT(item)
      initMenudata([item])
    }

    //菜单折叠-->打开悬浮菜单
    if (!props.isCollapse && !state.FloatMenu) {
      state.FloatMenu = true
    }
  }

  const menuNodeClick = function (data) {
    if (data.appView?.appViewUnits?.length > 0) {
      const its = data.appView?.appViewUnits[0]
      const path = `./views/` + its.modPath
      const modules = ViewStore.GET_MODULES()
      const route = {
        name: data.menuCode,
        path: '/' + data.menuCode,
        meta: {
          title: data.menuName,
          icon: data.menuIcon,
          url: its.modPath,
          canclose: true,
          openType: data.menuOpen,
          visible: true,
          keepAlive: data.menuKeepAlive,
          view: data,
          modType: its.modType,
          modPath: its.modPath,
        },
        component: modules[path],
      }

      ViewStore.ADD_TAG_VIEWS(route)
      // 设置页签tab打开数量限制
      // if (ViewStore.GET_TAG_VIEWS().length > 15)
      //   return proxy.$message({ type: 'warning', message: '已超过默认打开页签输量，请关闭一些' })
      if (router.hasRoute(data.menuCode)) {
        router.push({ name: data.menuCode })
      } else {
        generateRoute(data.menuCode)
      }
    }
    state.curId = data.menuCode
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
    let filterData = _this.$tool.filterTree({
      value: keywords,
      data: treeArr,
      prop: 'menuName',
      filter: true,
      callback: function (node) {
        //console.log(node)
      },
    })
    //console.log(openeds)
    //state.openeds = openeds; //不起作用
    state.menudata = filterData

    //展开
    let openeds = []
    function openeNode(data) {
      data.forEach((item, index, array) => {
        if (openeds.indexOf(item.menuCode) == '-1') {
          openeds.push(item.menuCode)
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
    },
  }

  const onClickOutside = (el) => {
    state.FloatMenu = false
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    setDefault()
  }
  Initializer()
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
  .sidebar {
    height: 100%;
  }

  .menu-contrl {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    border-bottom: 1px solid #d8dce5;
  }

  .app-icon {
    width: 26px;
    height: 26px;
    justify-content: center;
    align-items: center;
    border: 1px solid #d8dce5;
    margin-top: 4px;
    border-radius: 4px;
  }

  .menu-query {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    /*border-bottom: 0.5px solid rgb(0, 228, 255);*/
    width: 100%;
  }

  .menu-query input {
    border-radius: 0;
    width: calc(100% - 2px);
    height: calc(100% - 2px);
    padding-left: 10px;
    padding-right: 10px;
    font-size: var(--theme-font-size);
    height: 34px;
    border: 1px solid #d8dce5;
    border-left: 0;
    border-right: 0;
    //border: 0.5px solid;
  }

  .menu-query input:focus {
    border: 1px solid #d8dce5;
    border-left: 0;
    border-right: 0;
    outline: 0;
    border-radius: 0;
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

  .float-menu {
    height: calc(100% - 50px);
    z-index: 999;
    position: absolute;
    left: 34px;
    top: 50px;
    background: transparent;
    background-color: rgba(0, 0, 0, 0.5);
  }
</style>
