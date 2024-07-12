<template>
  <div class="v-root flex-column">
    <LockWin />
    <v-split-pane
      style="height: 100%; width: 100%"
      horizontal
      :splitter-color="theme['border-color']"
      :active-color="theme['background-color']"
    >
      <v-pane size="44px" min-size="44px" max-size="44px"> <Header /> </v-pane>
      <v-pane>
        <v-split-pane :splitter-color="theme['border-color']" :active-color="theme['background-color']">
          <v-pane
            ref="SideBarPaneRef"
            @update="SideBarResized"
            :size="state.sideWidth"
            :min-size="state.sideMin"
            :max-size="state.sideMax"
          >
            <side-bar
              :is-collapse="state.isCollapse"
              :min-size="state.sideMin"
              :max-size="state.sideMax"
              @targetIcon="targetIcon"
            ></side-bar>
          </v-pane>
          <v-pane>
            <v-split-pane horizontal :splitter-color="theme['border-color']" :active-color="theme['background-color']">
              <v-pane size="36px" min-size="0px" max-size="36px">
                <tabs-bar></tabs-bar>
              </v-pane>
              <v-pane>
                <div class="main-container-views">
                  <router-view v-slot="{ Component, route }">
                    <template v-if="route.meta.openType == 'TAB'">
                      <keep-alive>
                        <view-resolver v-model="route.meta.view" :key="route.name" v-if="route.meta.keepAlive"></view-resolver>
                      </keep-alive>
                      <view-resolver v-model="route.meta.view" :key="route.name" v-if="!route.meta.keepAlive"></view-resolver>
                    </template>
                  </router-view>

                  <!-- <template v-for="item in VWindowViews" :key="item.name">
                    <v-window
                      v-model="item?.meta?.visible"
                      modal
                      maxable
                      :init-height="state.VW_H"
                      :init-width="state.VW_W"
                      @close="CloseVWindow(item)"
                      :title="item?.meta.title"
                    >
                      <div class="flex-column" style="width: 100%; height: 100%">
                        <view-resolver v-model="item.meta.view"></view-resolver>
                      </div>
                    </v-window>
                  </template> -->
                </div>
                <el-backtop target=".main-container-views" :bottom="100">
                  <div class="scrollTop">
                    <el-icon :style="{ color: theme.color, 'font-size': '30px' }">
                      <upload />
                    </el-icon>
                  </div>
                </el-backtop>
              </v-pane>
            </v-split-pane>
          </v-pane>
        </v-split-pane>
      </v-pane>
    </v-split-pane>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch, reactive, onMounted, computed } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { VSplitPane, VPane, VWindow } from '@e-hci/shared--modules'
  import { tool, func } from '@e-hci/shared--utils'
  import { useViewStore, useAppStore, useSessionStore } from '@e-hci/shared--stores'
  import LockWin from './components/lock-win.vue'
  import SideBar from './components/side-bar.vue'
  import TabsBar from './components/tabs-bar.vue'
  import ViewResolver from '../display/view-resolver.vue'
  import useTheme from '@e-hci/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  import { generateMenu, generateRoute, initApp } from './index.ts'
  import { baseHttp } from '@e-hci/shared--installs'
  import Header from './header/header.vue'

  let sideMin = '40px'
  let sideMax = '300px'
  let sideWidth = '300px'
  const SideBarPaneRef = ref(null)
  interface state<T = any> {
    [key: string]: T
  }
  const state: state = reactive({
    sideMin: sideMin,
    sideMax: sideMax,
    sideWidth: sideWidth,
    isCollapse: false,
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
    VW_H: '400px',
    VW_W: '600px',
  })
  const router = useRouter()
  const ViewStore = useViewStore()
  const AppStore = useAppStore()
  const SessionStore = useSessionStore()
  const AppConfig = computed(() => {
    return AppStore.GET_CONFIG()
  })

  watch(
    AppConfig,
    (newValue, oldValue) => {
      //直接监听
      if (newValue && newValue.layout) {
        state.isCollapse = !newValue.layout.menuActive
        newValue.layout.menuActive ? (state.sideWidth = sideMax) : (state.sideWidth = sideMin)
      }
    },
    { deep: true }
  )

  const targetIcon = function (boole: boolean) {
    state.isCollapse = !boole
    let _new = { ...AppStore.GET_CONFIG() }
    _new.layout.menuActive = !boole
    func.SET_APP_CONFIG(state.LOGON['USER.ID'], state.LOGON['ROLE.ID'], _new)
    if (_new.layout.menuActive) {
      state.sideWidth = sideMax
    } else {
      state.sideWidth = sideMin
    }
  }
  const SideBarResized = (props: any) => {
    let _new = { ...AppStore.GET_CONFIG() }
    if (props.width && props.width == '40px') {
      state.isCollapse = true
    } else {
      state.isCollapse = false
    }
    _new.layout.menuActive = !state.isCollapse
    func.SET_APP_CONFIG(state.LOGON['USER.ID'], state.LOGON['ROLE.ID'], _new)
    if (_new.layout.menuActive) {
      state.sideWidth = sideMax
    } else {
      state.sideWidth = sideMin
    }
  }

  //窗口页面
  const VWindowViews = computed(() => {
    console.log(`ViewStore.GET_WIN_VIEWS()->`, ViewStore)
    return ViewStore.GET_VW_VIEWS()
  })
  const CloseVWindow = function (view: any) {
    return ViewStore.GET_VW_VIEWS(view)
  }

  const LOGON = computed(() => {
    return SessionStore.GET_LOGON()
  })

  watch(
    LOGON,
    (newValue, oldValue) => {
      //直接监听
      let LOGON: any = newValue
      if (LOGON && LOGON['ROLE.ID']) {
        initApp(router)
      }
    },
    { deep: true }
  )
  onMounted(() => {
    initApp(router)
  })
</script>
<style lang="scss" scoped>
  @import '../../styles/index.scss';

  .v-root {
    border: 0px solid #dcdfe6;
    height: 100%;
    width: 100%;
  }

  .v-split-pane__pane {
    //box-shadow: 0 0 1px rgba(0, 0, 0, .2) inset;
    justify-content: flex-start;
    align-items: flex-start;
    display: flex;
    position: relative;
    overflow: auto;
  }
  .main-container-views {
    width: 100%;
    height: 100%;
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
</style>
