<template>
  <div :class="['tabs-view-container', computedLayout, { 'menu-vertical': !menuVertical }]">
    <v-scroll-pane class="tabs-view-wrapper" ref="scrollPane">
      <template v-for="tab in Array.from(visitedViews)" :key="tab.name">
        <router-link
          ref="tabs"
          class="flex-row tabs-view-item"
          :class="isActive(tab) ? 'active' : ''"
          :to="{ name: tab.name, query: tab.meta.query }"
          @contextmenu.prevent="openMenu(tab, $event)"
          @mouseover="hovertab($event, tab)"
          @mouseleave="leavetab($event, tab)"
        >
          <!-- <span class="flex-row tabs-view-item-icon">
            <v-icon :value="tab.meta.icon" :color="calIconColor(tab)" />
          </span> -->
          <span class="flex-row tabs-view-item-label"> {{ tab.meta.title }} </span>
          <span class="tabs-view-item-action" v-if="tab.meta.canclose">
            <!-- v-if="tab.meta.canclose && state.Curtab && state.Curtab.path === tab.path" -->
            <v-icon
              value="main-iconfont#main-guanbi"
              size="12px"
              @click.prevent.stop="closeSelectedtab(tab)"
            />
          </span>
        </router-link>
      </template>
    </v-scroll-pane>

    <ul class="contextmenu" v-show="state.visible" :style="{ left: state.left + 'px', top: state.top + 'px' }">
      <li @click="closeSelectedtab(state.selectedtab)">关闭</li>
      <li @click="closeOtherstabs">关闭其它</li>
      <li @click="closeAlltabs">关闭所有</li>
    </ul>
  </div>
</template>

<script setup>
  import { ref, reactive, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { VScrollPane, VIcon } from '@e-hit/shared--modules'
  import { useViewStore, useAppStore } from '@e-hit/shared--stores'
  import { useTheme, useEventBus } from '@e-hit/shared--hooks'
  import { computedLayout } from '../../display/computedLayout.js'
  import microApp from '@micro-zoe/micro-app'
  const { $EventBus } = useEventBus()

  const { theme } = useTheme()
  const AppStore = useAppStore()
  const router = useRouter()

  const curRoute = useRoute()
  const state = reactive({
    visible: false,
    top: 0,
    left: 0,
    selectedtab: {},
    Curtab: null,
  })
  const visitedViews = computed(() => {
    const ViewStore = useViewStore()
    return ViewStore.GET_TAB_VIEWS()
  })

  const menuVertical = computed(() => AppStore.GET_CONFIG()?.layout.menuVertical)

  const scrollPane = ref(null)
  const tabs = ref([])
  let curHandleTabdData = ref({})

  const hovertab = function ($event, tab) {
    state.Curtab = tab
  }
  const leavetab = function ($event, tab) {
    // state.Curtab = null
  }
  const calStyle = (tab) => {
    let style = ''
    if (isActive(tab)) {
      style = 'color:#fff;background:' + theme.value.color + ';'
    } else {
      if (state.Curtab && tab.name == state.Curtab.name) {
        style = 'color:' + theme.value.color + ';border-color:' + theme.value.color + ';'
      }
    }
    return style
  }
  const calIconColor = (tab) => {
    let color = '#000'
    if (isActive(tab)) {
      color = '#fff'
    } else {
      if (state.Curtab && tab.name == state.Curtab.name) {
        color = theme.value.color
      }
    }
    return color
  }

  const generateRoute = function () {
    if (curRoute.name) {
      return curRoute
    }
    return false
  }
  const isActive = function (route) {
    return route.name === curRoute.name
  }
  const addViewtabs = function () {
    const route = generateRoute()
    if (!route || route.name == 'index' || route.name == 'login') {
      return false
    }
  }
  const moveToCurrenttab = function () {
    nextTick(() => {
      const tabAry = tabs.value
      for (const tab of tabAry) {
        if (tab.to.name === curRoute.name) {
          scrollPane.value.moveToTarget(tab.$el)
          break
        }
      }
    })
  }
  const closeSelectedtab = function (view, isCloseTab = true) {
    // 判断关闭tab 是否由 子应用决定 (isCloseTabBarFromSubApp 通过配置组件路由的时候进行配置)
    let isCloseTabBarRouteFromSubApp = JSON.parse(view?.meta?.view?.extensionFields)?.isCloseTabBarRouteFromSubApp || false

    if (isCloseTabBarRouteFromSubApp && !!isCloseTab) {
      console.log('-----关闭tab由子应用决定-----', JSON.parse(view?.meta?.view?.extensionFields))

      // 暂存一下当前tab的信息，等子应用通知是否关闭tab栏之后，再进行处理
      curHandleTabdData.value = {
        microAppId: view.meta.view.appView.microAppCode,
        routeData: view
      }
      // 判断当前关闭的tab 是否为 当前路由tab， 是直接通知子应用是否关闭， 不是则先加载当前tab路由页面，然后再通知子应用是否关闭tab栏
      if(curRoute.path === view.path){
        microApp.setData(curHandleTabdData.value.microAppId, { time: new Date().getTime() })
      }else {
        sessionStorage.closeTabBarRouteFromSubApp = 'true'
        router.push({name: view.name, query: view.meta.query })
      }

    } else {
      // 关闭tab
      const ViewStore = useViewStore()
      ViewStore.DEL_TAB_VIEWS(view).then((views) => {
        if (isActive(view)) {
          const latestView = views.slice(-1)[0]
          if (latestView) {
            let query = {}
            if (latestView.meta.query) {
              query = latestView.meta.query
            }
            router.push({
              name: latestView.name,
              query: query,
            })
          } else {
            router.push('/index')
          }
        }
      })
    }
  }
  const closeOtherstabs = function () {
    const ViewStore = useViewStore()
    router.push(state.selectedtab.name)
    ViewStore.DEL_OTHERS_VIEWS(state.selectedtab).then(() => {
      moveToCurrenttab()
    })
  }

  // 刷新当前tab页面
  const refresh = () => {
    ViewStore.REFRESH_SET(false)
    nextTick(() => {
      ViewStore.REFRESH_SET(true)
    })
  }

  const closeAlltabs = function () {
    const ViewStore = useViewStore()
    ViewStore.DEL_ALL_VIEWS()
    router.push('/index')
  }
  const openMenu = function (tab, e) {
    state.visible = true
    state.selectedtab = tab
    state.left = e.clientX
    state.top = e.clientY
  }
  const closeMenu = function () {
    state.visible = false
  }

  // 监听子应用my-app的数据变化
  $EventBus.on('changeTabsBarRoute', (val) => {
    if (!!val) {
      closeSelectedtab(curHandleTabdData.value.routeData, !val)
      curHandleTabdData.value = {}
    }
  })
  // 组件挂载时添加监听
  onMounted(() => {
    // 表示关闭tab时，当前路由页面为非打开页面，但是需要关闭tab栏得由子应用决定， 等待子应用加载完成之后，在通知子应用是否需要关闭当前tab栏
    $EventBus.on('closeCurTabsBarRoute', (data) => {
      // 子应用已加载完成，可以执行后续操作
      setTimeout(() => {
        microApp.setData(data.microAppId, { time: new Date().getTime() })
        sessionStorage.removeItem('closeTabBarRouteFromSubApp')
      }, 100)
    })
  })

  watch(
    () => router.currentRoute.value.path,
    (toPath) => {
      addViewtabs()
      moveToCurrenttab()
    }
  )

  watch(
    () => state.visible,
    (val, old) => {
      if (val) {
        document.body.addEventListener('click', closeMenu)
      } else {
        document.body.removeEventListener('click', closeMenu)
      }
    }
  )
  onUnmounted(() => {
    $EventBus.off('changeTabsBarRoute')
    $EventBus.off('closeCurTabsBarRoute')
  })
</script>
<style lang="scss" scoped>
  .tabs-view-container {
    display: flex;
    flex-wrap: nowrap;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    background: var(--theme-color);
    height: 100%;
    .tabs-view-wrapper {
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      align-items: center;
      height: 100%;
      .tabs-view-item {
        position: relative;
        display: flex;
        flex-wrap: nowrap;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        height: 85%;
        color: var(--theme-color);
        // background: var(--theme-color);
        color: #fff;
        padding: 0 12px;
        font-size: 14px;
        border-radius: 4px;
        .tabs-view-item-icon {
          display: inline-block;
          margin-right: 0.2rem;

          :deep(img) {
            width: 1.2rem;
          }
        }

        .tabs-view-item-label {
          display: inline-block;
          margin-left: 2px;
        }

        .tabs-view-item-action {
          margin-left: 0.25rem;
          min-width: 1.2rem;
          display: none;
          .v-icon {
            color: #ffffff;
            vertical-align: middle;
          }
        }
        &:hover {
          .tabs-view-item-action {
            display: inline-block;
          }
        }
        // &:hover .v-icon {
        // font-size: 1.4rem;
        // }
      }
      .active {
        color: var(--theme-color);
        background: #fff;
        .v-icon {
          color: var(--theme-color) !important;
        }
        .tabs-view-item-action {
          display: inline-block;
        }
      }
    }
    .contextmenu {
      margin: 0;
      background: #fff;
      z-index: 1000;
      position: absolute;
      list-style-type: none;
      padding: 5px 0;
      border-radius: 4px;
      font-weight: 400;
      color: #333;
      box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);
      li {
        margin: 0;
        padding: 7px 16px;
        cursor: pointer;
        &:hover {
          background: #eee;
        }
      }
    }
  }
  a:focus,
  a:active {
    outline: none;
  }

  a,
  a:focus,
  a:hover {
    cursor: pointer;
    color: inherit;
    text-decoration: none;
  }

  .menu-vertical {
    background: #fff;
    padding: 5px 10px;
    box-shadow:
      rgba(0, 0, 0, 0.04) 0px 0.8px 0.8px,
      rgba(0, 0, 0, 0.03) 0px 2.3px 2px;
    position: relative;
    .tabs-view-wrapper{
      .tabs-view-item {
        color: #000 !important;
        border-radius: 4px;
        .v-icon {
          color: #000 !important;
          vertical-align: middle;
        }
      }
      .active {
        color: #fff !important;
        background: var(--theme-color) !important;
        .v-icon {
          color: #fff !important;
        }
      }
    }
  }
</style>
