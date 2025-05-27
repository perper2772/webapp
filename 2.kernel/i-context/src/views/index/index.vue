<template>
  <div class="app-wrapper" v-if="!isSystem">
    <LockWin />
    <!--<NoteBar />-->
    <div class="app-box">
      <Header :asideShow="AppConfig.layout?.asideShow" v-if="!hiddenHeader"></Header>
      <!-- <NoteBar /> -->
      <div class="main">
        <div
          v-if="menuVertical"
          :class="['main-aside', AppConfig.layout?.asideShow ? 'lay-sider-expansion' : 'lay-sider-colapse']"
        >
          <side-bar :isCollapse="AppConfig.layout?.asideShow" @targetIcon="targetIcon"></side-bar>
        </div>
        <div
          :class="[
            'main-container',
            menuVertical ? (AppConfig.layout?.asideShow ? 'lay-expansion-container' : 'lay-colapse-container') : '',
          ]"
        >
          <tabs-bar></tabs-bar>
          <!-- component 页面 -->
          <div class="main-container-views">
            <router-view v-slot="{ Component, route }">
              <view-resolver v-model="route.meta.view" :key="route.name"></view-resolver>
            </router-view>
          </div>
          <!-- 内部弹窗 -->
          <template v-for="item in VWindowViews" :key="item.name">
            <VWindow
              v-model="item.meta.visible"
              :title="item.meta.title"
              :height="state.VW_H"
              :width="state.VW_W"
              @close="CloseVWindow(item)"
            >
              <div class="flex-column" style="width: 100%; height: 100%">
                <view-resolver v-model="item.meta.view"></view-resolver>
              </div>
            </VWindow>
          </template>
        </div>
      </div>
    </div>
    <el-backtop target=".main-container-views" :bottom="100">
      <div class="scrollTop">
        <el-icon :style="{ color: theme.color, 'font-size': '30px' }">
          <upload />
        </el-icon>
      </div>
    </el-backtop>
  </div>
  <router-view v-slot="{ Component, route }" v-else>
    <template v-if="route.meta.openType == 'VF'">
      <keep-alive v-if="route.meta.keepAlive">
        <view-resolver v-model="route.meta.view" :key="route.name"></view-resolver>
      </keep-alive>
      <view-resolver v-else v-model="route.meta.view" :key="route.name"></view-resolver>
    </template>
  </router-view>
  <!-- 引入右下角消息提示框 -->
  <NotificationQueue />
</template>

<script setup lang="ts">
  import { ref, watch, reactive, onMounted, computed } from 'vue'
  import { useRouter } from 'vue-router'
  import { tool, func, getUrlParam } from '@e-hit/shared--utils'
  import { APP_GLOBAL } from '@e-hit/shared--constants'
  import { useViewStore, useAppStore, useSessionStore } from '@e-hit/shared--stores'
  import LockWin from './components/lock-win.vue'
  import SideBar from './components/side-bar.vue'
  import TabsBar from './components/tabs-bar.vue'
  import ViewResolver from '../display/view-resolver.vue'
  import { initApp } from './index.ts'
  import Header from './header/header.vue'
  import { NotificationQueue, useWebSocketStore } from '@e-hit/internal--i-messsage'
  //const route=useRoute();
  const AppStore = useAppStore()
  const ViewStore = useViewStore()
  const SessionStore = useSessionStore()
  const router = useRouter()

  const isSystem = getUrlParam('system')

  // tab 选项刷新
  // const refresh = computed(() => ViewStore?.REFRESH_STATUE())

  const hiddenHeader = computed(() => sessionStorage.getItem('hiddenHeader'))
  const menuVertical = computed(() => AppStore.GET_CONFIG()?.layout.menuVertical)
  // reactive 创建响应式对象
  //使用 reactive 时要记得使用 toRefs 保证 reactive  对象属性保持响应性。
  const state = reactive({
    LOGON: func.GET_LOGON(),
    calcVW: 'calc(100% - 280px)',
    VW_H: '400px',
    VW_W: '600px',
    bodyHeight: 0,
    layoutwidth: '280px',
    cacheRouters: [],
  })
  const theme = computed(() => AppStore.GET_THEME())
  const AppConfig = computed(() => AppStore.GET_CONFIG())
  const zoom = computed(() => AppStore.zoom)

  // 组件名字重复的重新赋值生成新的唯一组件名
  const formatterName = (list) => {
    const keys = new Set()
    const generateName = (rout) => {
      const route = rout.default
      if (route.name) {
        route.name = !keys.has(route.name) ? route.name : `${route.__hmrId}${route.name}`
      } else {
        route.name = !keys.has(route.__name) ? route.__name : `${route.__hmrId}${route.__name}`
      }
      keys.add(route.name)
      return route.name
    }
    return list.map((i) => generateName(i))
  }

  watch(
    () => useViewStore().TagViews,
    (val) => {
      // let list = val.filter((i) => i.meta.keepAlive).map((i) => i.component())
      // Promise.all(list).then((res) => {
      //   // 组件名字重复的重新赋值
      //   state.cacheRouters = formatterName(res)
      // })
    },
    {
      deep: true,
      immediate: true,
    }
  )

  watch(
    AppConfig,
    (newValue, oldValue) => {
      //直接监听
      if (newValue && newValue.layout) {
        newValue.layout.asideShow ? (state.calcVW = 'calc(100% - 280px)') : (state.calcVW = 'calc(100% - 34px)')
      } else {
        state.calcVW = 'calc(100% - 34px)'
      }
      state.layoutwidth = newValue.layout?.asideShow ? '280px' : '34px'
    },
    { deep: true, immediate: true }
  )

  const targetIcon = function (boole) {
    let _new = { ...AppStore.GET_CONFIG() }
    _new.layout.asideShow = boole
    func.SET_APP_CONFIG(state.LOGON['USER.ID'], state.LOGON['ROLE.ID'], _new)
  }
  //窗口页面
  const VWindowViews = computed(() => ViewStore.GET_VW_VIEWS())

  const CloseVWindow = function (view) {
    return ViewStore.DEL_VW_VIEWS(view)
  }

  const LOGON = computed(() => SessionStore.GET_LOGON())

  const scaleHeight = computed(() => {
    let VW_H = window.innerHeight
    return (VW_H / zoom.value / VW_H) * 100 + '%'
  })

  const scaleWidth = computed(() => {
    let VW_W = window.innerWidth
    return (VW_W / zoom.value / VW_W) * 100 + '%'
  })

  watch(LOGON, (newValue, oldValue) => {
    //直接监听
    let LOGON = newValue
    if (LOGON && LOGON['ROLE.ID']) {
      initApp()
    }
  })
  //初始化全局配置
  const Initializer = function () {
    initApp()
  }

  const wsStore = useWebSocketStore()
  onMounted(() => {
    //初始化全局配置
    Initializer()
    // 初始化websocket
    wsStore.connect()
  })

  import microApp from '@micro-zoe/micro-app'

  window.microApp?.addDataListener((a) => {
    console.log('3234fdsfdataListener', a)
  }, true)
  microApp.addGlobalDataListener((a) => {
    console.log('addGlobalDataListener', a)
  })
</script>

<style lang="scss" scoped>
  .app-wrapper {
    width: 100%;
    height: 100%;
    overflow: hidden;
    transform-origin: top left;
    transform: scale(v-bind('zoom'));
    height: v-bind('scaleHeight');
    width: v-bind('scaleWidth');
    position: relative;
  }

  .app-box {
    width: 100%;
    height: 100%;
    overflow: hidden;
    transition: all 2s;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-content: flex-start;
  }

  .main {
    width: 100%;
    height: calc(100% - 40px);
    overflow: hidden;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    flex-direction: row;
    justify-content: flex-start;
    align-content: flex-start;
  }

  .main-aside {
    height: 100%;
    /* background: #001529; */
    /* background-image: linear-gradient(#3DBCFD, #97DBFE,#30D791); */
    /* background-image: linear-gradient(#1AB8B8, #6F36B4);*/
    /* background-image: linear-gradient(#1AB8B8,#FF9500,#E5038F, #7234B2, #ED1E23); */
    transition: all 0.2s;
    border-right: 0.5px solid var(--theme-color);
    position: absolute;
    top: 40px;
    left: 0;
    z-index: 100;
  }

  .main-container {
    width: 100%;
    padding: 0 !important;
    height: 100%;
  }

  .main-container-views {
    width: 100%;
    height: calc(100% - 34px);
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-content: flex-start;
    overflow-x: hidden;
    overflow-y: auto;
    -ms-overflow-style: none;
    overflow: '-moz-scrollbars-none';
    scrollbar-width: none;
  }

  .main-container-views::-webkit-scrollbar {
    display: none;
    /*  Chrome  */
    width: 0 !important;
    /*  Chrome  */
  }

  .scrollTop {
    height: 100%;
    width: 100%;
    background-color: #f2f5f6;
    box-shadow: 0 0 6px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-content: center;
    align-items: center;
    color: #1989fa;
    font-size: 30px;
    font-weight: bolder;
  }

  /* 可以设置不同的进入和离开动画 */
  /* 设置持续时间和动画函数 */
  .slide-fade-enter-active {
    transition: all 0.3s ease;
  }

  .slide-fade-leave-active {
    transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
  }

  .slide-fade-enter,
  .slide-fade-leave-to
  
  /* .slide-fade-leave-active for below version 2.1.8 */ {
    transform: translateX(20px);
    opacity: 0;
  }
</style>
