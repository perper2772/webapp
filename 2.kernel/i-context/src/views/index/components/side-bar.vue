<template>
  <div
    :class="['v-menu-sidebar', 'flex-row', isCollapse ? 'lay-sider-expansion' : 'lay-sider-colapse']"
    v-click-outside="onClickOutside"
  >
    <div class="v-menu-box">
      <div class="menu-contrl" v-if="isCollapse">
        <div class="menu-query">
          <el-icon class="search-icon"><Search /></el-icon>
          <input placeholder="搜索菜单" v-model="filterText" @keyup.enter.prevent="filterTree" @input="filterTree" />
        </div>
      </div>
      <el-scrollbar class="menu-scrollbars">
        <div v-if="!isCollapse">
          <div
            v-for="(item, index) in menuTree"
            @click="AppClickHandler(item, index)"
            :class="['app-icon', item.menuCode === state.hoverApp ? 'app-icon-active' : '']"
            :key="index"
          >
            <v-icon :value="item.menuIcon" size="18px" />
            <span>{{ item.menuName }}</span>
          </div>
        </div>

        <el-scrollbar v-else>
          <vertical-menu
            :data="state.menudata"
            :active-id="state.curId"
            :text-color="theme.color"
            :active-color="theme.color"
            :expand="state.openeds"
            @node-click="menuNodeClick"
          />
        </el-scrollbar>
      </el-scrollbar>

      <div v-show="state.FloatMenu" class="float-menu lay-sider-default" :style="{ top: floatMenuTop + 'px' }">
        <!-- <div class="menu-query">
        <input placeholder="请输入" v-model="filterText" @keyup.enter.prevent="filterTree()" @input="filterTree()" />
      </div> -->
        <el-scrollbar style="width: 100%">
          <vertical-menu
            :data="state.menudata"
            :active-id="state.curId"
            :text-color="theme.color"
            :active-color="theme.color"
            :expand="state.openeds"
            @node-click="menuNodeClick"
          />
        </el-scrollbar>
      </div>
    </div>
  </div>
</template>
<script setup>
  import { ref, reactive, getCurrentInstance, watch, computed } from 'vue'
  import { useRouter } from 'vue-router'
  import { generateRoute } from '../../../router/index.ts'
  import { tool, func, dom } from '@e-hit/shared--utils'
  import { useViewStore, useAppStore } from '@e-hit/shared--stores'
  import { VIcon } from '@e-hit/shared--modules'
  import VerticalMenu from './vertical-menu.vue'
  const props = defineProps({
    minSize: String,
    maxSize: String,
  })

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const ViewStore = useViewStore()
  const AppStore = useAppStore()
  const router = useRouter()
  const theme = computed(() => AppStore.GET_THEME())
  const AppConfig = computed(() => AppStore.GET_CONFIG())
  const floatMenuTop = ref(0)
  const isCollapse = computed(() => AppConfig.value.layout?.asideShow)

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

  const menuTree = computed(() => ViewStore.GET_TREE())

  watch(
    () => menuTree,
    (newValue, oldValue) => {
      setDefault()
    },
    { deep: true }
  )

  watch(
    () => isCollapse.value,
    (newVal) => {
      if (newVal) {
        ViewStore.SET_ACT(null)
        initMenudata(menuTree.value)
      }
    }
  )

  const setDefault = () => {
    ViewStore.SET_ACT(null)
    initMenudata(menuTree.value)
  }

  const initMenudata = (item) => {
    state.menudata = item
    state.tree = item
  }
  const ActiveMap = computed(() => {
    const activeMap = ViewStore.GET_ACT()
    return activeMap
  })
  const AppClickHandler = (item, index) => {
    state.hoverApp = item.menuCode

    ViewStore.SET_ACT(item)
    initMenudata([item])

    // 计算浮动菜单位置
    const icons = document.querySelectorAll('.app-icon')
    const container = document.querySelector('.menu-scrollbars')
    const el = icons[index]
    if (el && container) {
      // 计算相对可视距离
      const elRect = el.getBoundingClientRect()
      const containerRect = container.getBoundingClientRect()
      floatMenuTop.value = elRect.top - containerRect.top < 0 ? 0 : elRect.top - containerRect.top
    }

    //菜单折叠-->打开悬浮菜单
    if (!props.isCollapse && !state.FloatMenu) {
      state.FloatMenu = true
    }

    state.openeds = []
    // 展开默认菜单
    const expandTree = (data) => {
      if (data && data.length > 0) {
        for (let inde = 0, len = data.length; inde < len; inde++) {
          const menutr = data[inde]
          if (menutr.children && menutr.children.length > 0) {
            expandTree(menutr.children)
            state.openeds.push(menutr.menuCode)
          }
        }
      }
    }
    expandTree(state.menudata)
  }

  const menuNodeClick = function (data) {
    state.curId = data.menuCode

    // conv2Panel()
    if (data.appView?.appViewUnits?.length > 0) {
      // 设置页签tab打开数量限制
      // if (ViewStore.GET_TAB_VIEWS().length > 15)
      //   return proxy.$message({ type: 'warning', message: '已超过默认打开页签输量，请关闭一些' })
      // GlobalStore.SET_GLOBAL_VAL('route', route)

      generateRoute(data.menuCode, {}, null, router)
    }
    if (!data.children) {
      state.FloatMenu = false
    }
  }

  const filterText = ref('')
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
    state.hoverApp = null
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    setDefault()
  }
  Initializer()
</script>
<style lang="scss" scoped>
  .v-menu-sidebar {
    height: 100%;
    transition: 0.3s;
    position: relative;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.12);
    background: #fff;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 8;
  }

  .v-menu-box {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .menu-contrl {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    border-bottom: solid 1px #e3e8f2;
  }

  .menu-scrollbars {
    text-align: center;
    flex: 1;
    height: 0;
  }

  .app-icon {
    width: 100%;
    width: 100%;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    padding: 6px;
    text-align: center;
    border-bottom: 1px solid #e3e8f2;
    .v-icon {
      color: var(--theme-color);
    }
    & > span {
      display: block;
      padding: 4px 0;
      color: #111c2c;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: bold;
    }
    &:hover {
      background: var(--theme-color);
      cursor: pointer;
      & > span {
        color: #fff;
      }
      .v-icon {
        color: #fff;
      }
    }
    &:first-child {
      border-top: solid 1px #e3e8f2;
    }
  }

  :deep(.app-icon .v-icon) {
    i {
      font-size: 1.6rem;
    }
    .el-image {
      width: 2rem;
    }
    padding: 6px 6px 4px;
    text-align: center;

    & > span {
      display: block;
      padding: 4px 0;
      color: var(--text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  :deep(.app-icon .v-icon) {
    i {
      font-size: 1.6rem;
    }
    .el-image {
      width: 2rem;
    }
  }

  .app-icon-active {
    background: var(--theme-color) !important;
    & > span {
      color: #fff !important;
    }
    .v-icon {
      color: #fff !important;
    }
  }

  .menu-query {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    /*border-bottom: 0.5px solid rgb(0, 228, 255);*/
    width: 100%;
    .search-icon {
      position: absolute;
      left: 25px;
      color: var(--theme-color);
      font-size: 16px;
    }
  }

  .menu-query input {
    width: 100%;
    padding: 12px 15px 12px 50px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(29, 42, 62, 0.2);
    border-radius: 8px;
    color: #333333;
    font-size: 14px;
    border: none;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    &::placeholder {
      color: #999;
    }
    //border: 0.5px solid;
  }

  .menu-query input:focus {
    outline: none;
    // background: rgba(255, 255, 255, 0.08);
    // box-shadow: 0 0 0 2px rgba(29, 42, 62,0.2);
  }

  .arrow-left-box {
    transition: all 0.5s;
    transform-origin: center center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    width: 34px;

    .el-icon {
      color: var(--theme-color);
      font-size: 18px;
    }
  }

  .arrow-left-active {
    transform: rotate(180deg);
  }

  .float-menu {
    position: absolute;
    background: #ffffff;
    left: calc(var(--side-collapse-width) + 8px);
    z-index: 99;
    width: calc(var(--lay-default) - 30px);
    box-shadow: 3px 0px 12px rgba(0, 0, 0, 0.12);
    border-radius: 4px;
    :deep(.v-menu-item) {
      border: none;
    }
  }
</style>
