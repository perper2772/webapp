<template>
  <div class="v-root flex-column">
    <LockWin />
    <v-split-pane
      style="height: 100%; width: 100%"
      horizontal
      :splitter-color="theme['border-color']"
      :active-color="theme['background-color']"
    >
      <v-pane size="44px" min-size="44px" max-size="44px">
        <v-split-pane :splitter-color="theme['border-color']" :active-color="theme['background-color']">
          <v-pane size="300px" min-size="300px" max-size="300px">
            <app-title></app-title>
          </v-pane>
          <v-pane>
            <navigation-bar></navigation-bar>
          </v-pane>
          <v-pane size="230px" min-size="230px">
            <tool-bar></tool-bar>
          </v-pane>
        </v-split-pane>
      </v-pane>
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
                  <template v-for="item in VWindowViews" :key="item.name">
                    <v-window
                      v-model="item.meta.visible"
                      modal
                      maxable
                      :init-height="state.VW_H"
                      :init-width="state.VW_W"
                      @close="CloseVWindow(item)"
                    >
                      <template #head>
                        <div>{{ item.meta.title }}</div>
                      </template>
                      <div class="flex-column" style="width: 100%; height: 100%">
                        <view-resolver v-model="item.meta.view"></view-resolver>
                      </div>
                    </v-window>
                  </template>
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
  import { ref, toRef, watch, reactive, onMounted, markRaw, computed } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { VSplitPane, VPane, VWindow } from '@e-hit/shared--modules'
  import { http, tool, func } from '@e-hit/shared--utils'
  import { APP_GLOBAL } from '@e-hit/shared--constants'
  import { useViewStore, useAppStore, useSessionStore } from '@e-hit/shared--stores'
  import LockWin from './components/lock-win.vue'
  import AppTitle from './components/app-title.vue'
  import NavigationBar from './components/navigation-bar.vue'
  import ToolBar from './components/tool-bar.vue'
  import SideBar from './components/side-bar.vue'
  import TabsBar from './components/tabs-bar.vue'
  import ViewResolver from '../display/view-resolver.vue'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  import { generateMenu, generateRoute } from './index'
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
      menuActiveText: '#ffd04b'
    },
    tree: [],
    openeds: [],
    curId: '',
    FloatMenu: false,
    hoverApp: null,
    VW_H: '400px',
    VW_W: '600px'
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
    return ViewStore.GET_WIN_VIEWS()
  })
  const CloseVWindow = function (view: any) {
    return ViewStore.DEL_WIN_VIEWS(view)
  }
  const GetAppConfig = () => {
    const LOGON = func.GET_LOGON()
    if (LOGON) {
      const config = func.GET_APP_CONFIG(state.LOGON['USER.ID'], state.LOGON['ROLE.ID'])
      func.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)
      /*
      const url = APP_GLOBAL.API['BASE']['app-config-query'];
      const params = { user_id: LOGON['USER.ID'], role_id: LOGON['ROLE.ID'] };
      http.request('post', url, params).then((response:any) => {
          if(response.success==true){
            const config = JSON.parse(response.data);
            func.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)
          }else{
            tool.message('获取用户设置失败,将使用默认设置.','info');
            const config = func.GET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID']);
            func.SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], config)
          }
      }).catch((err) => {
        tool.message('网络异常.','error');
     });
     */
    }
  }

  const LOGON = computed(() => {
    return SessionStore.GET_LOGON()
  })
  const initApp = (router: any) => {
    const LOGON: any = func.GET_LOGON()
    let home = ''
    if (LOGON) {
      home = LOGON['ROLE.HOME']
      GetAppConfig()

      if (APP_GLOBAL.WORK_FLOW && APP_GLOBAL.WORK_FLOW.length > 0) {
        //使用配置数据
        generateMenu(APP_GLOBAL.WORK_FLOW)
        return
      }

      const url = APP_GLOBAL.API['BASE']['app-role-menu-query']
      const params = { role_id: LOGON['ROLE.ID'], wf_id: LOGON['ROLE.WF'] }
      http
        .request('post', url, params)
        .then((response) => {
          //console.log(response)
          //获取菜单数据
          generateMenu(response)
          if (home) generateRoute(router, home, true)
        })
        .catch((err) => {
          console.log(err)
          tool.message('网络异常', 'error')
        })
    } else {
      router.push({ name: 'login' })
    }
  }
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
<style scoped src="../../styles/index.scss" lang="scss"></style>
<style lang="scss" scoped>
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
