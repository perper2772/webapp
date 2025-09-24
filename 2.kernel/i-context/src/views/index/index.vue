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
              <keep-alive :include="cachedComponents">
                <component :is="Component" :key="route.name"></component>
              </keep-alive>
            </router-view>
          </div>
          <!-- 内部弹窗 -->
          <template v-for="item in VWindowViews" :key="item.name">
            <VWindow v-model="item.meta.visible" :title="item.meta.title" width="65vw" height="68vh" @close="CloseVWindow(item)">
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
    <component :is="Component" :key="route.name"></component>
  </router-view>
  <!-- 引入右下角消息提示框 -->
  <NotificationQueue />
</template>

<script setup lang="ts">
  import { ref, watch, reactive, onMounted, computed, onUnmounted } from 'vue'
  import { GET_LOGON, SET_APP_CONFIG } from '@e-hit/shared--utils'
  import { useViewStore, useAppStore, useSessionStore } from '@e-hit/shared--stores'
  import LockWin from './components/lock-win.vue'
  import SideBar from './components/side-bar.vue'
  import TabsBar from './components/tabs-bar.vue'
  import ViewResolver from '../display/view-resolver.vue'
  import { cachedComponents, initApp } from './index'
  import Header from './header/header.vue'
  import { NotificationQueue, useWebSocketStore } from '@e-hit/internal--i-messsage'

  const AppStore = useAppStore()
  const ViewStore = useViewStore()
  const SessionStore = useSessionStore()

  const isSystem = window.sessionStorage.getItem('isSystem') === 'true'

  // tab 选项刷新
  // const refresh = computed(() => ViewStore?.REFRESH_STATUE())

  const hiddenHeader = computed(() => sessionStorage.getItem('hiddenHeader'))
  const menuVertical = computed(() => AppStore.GET_CONFIG()?.layout.menuVertical)
  // reactive 创建响应式对象
  //使用 reactive 时要记得使用 toRefs 保证 reactive  对象属性保持响应性。
  const state = reactive({
    LOGON: GET_LOGON(),
    calcVW: 'calc(100% - 280px)',
    layoutwidth: '280px',
  })

  const theme = computed(() => AppStore.GET_THEME())
  const AppConfig = computed(() => AppStore.GET_CONFIG())
  const zoom = computed(() => AppStore.zoom)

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
    SET_APP_CONFIG(state.LOGON['USER.ID'], state.LOGON['ROLE.ID'], _new)
  }
  //窗口页面
  const VWindowViews = computed(() => ViewStore.GET_VW_VIEWS())

  const CloseVWindow = function (view) {
    return ViewStore.DEL_VW_VIEWS(view)
  }

  const LOGON = computed(() => SessionStore.GET_LOGON())

  watch(LOGON, (newValue, oldValue) => {
    //直接监听
    let LOGON = newValue
    if (LOGON && LOGON['ROLE.ID']) {
      initApp()
    }
  })
  const wsStore = useWebSocketStore()

  //初始化全局配置
  const Initializer = function () {
    initApp()

    // 初始化websocket 消息通知
    if (APP_GLOBAL.CONFIG.WEB_SOCKET_URL) {
      wsStore.connect()
    }
  }

  onMounted(() => {
  })

  onUnmounted(() => {
    if (APP_GLOBAL.CONFIG.WEB_SOCKET_URL) {
      wsStore.disconnect()
    }
  })
  Initializer()
</script>

<style lang="scss" scoped>
  .app-wrapper {
    width: 100%;
    height: 100%;
    overflow: hidden;
    transform-origin: top left;
    transform: scale(v-bind('zoom'));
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
    height: calc(100% - var(--header-height));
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
    top: var(--header-height);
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
