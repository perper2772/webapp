<template>
  <v-split-pane>
    <v-pane size="300px" min-size="300px" max-size="300px">
      <app-title></app-title>
    </v-pane>
    <v-pane>
      <navigation-bar></navigation-bar>
    </v-pane>
    <tool-bar></tool-bar>

    <div class="headers-right-box">
      <el-popover placement="bottom-end" :width="600" trigger="hover">
        <template #reference>
          <div class="headers-avatar" :style="{ backgroundImage: 'url(' + state.avatar + ')' }"></div>
        </template>
        <div>
          <LogonCard />
        </div>
      </el-popover>
    </div>
    <div class="headers-avatar-info">
      <p>
        <span>{{ LOGON['DEP.NAME'] }}</span>
        <span>{{ !!LOGON['EMP.EMPCODE'] ? LOGON['EMP.EMPCODE'] : LOGON['EMP.CODE'] }}</span>
      </p>
      <p>
        <span>{{ LOGON['EMP.NAME'] }}</span>
      </p>
    </div>
    <!-- 下拉按钮 -->
    <div
      class="headers-dropDown-icon"
      @mouseenter="
        () => {
          state.isHeadDropDown = true
        }
      "
    >
      <el-button
        :style="{
          padding: '3px 3px',
          borderRadius: '50%',
          background: '#F5F5F5',
          borderColor: '#F5F5F5',
          height: 'auto',
          marginRight: '10px',
        }"
      >
        <UnivIcon value="el#arrow-down" :size="'12px'" color="#606266" />
      </el-button>
    </div>

    <div
      class="headers-right headers-dropDown"
      :class="state.isHeadDropDown ? 'active' : ''"
      @mouseleave="
        () => {
          state.isHeadDropDown = false
        }
      "
    >
      <!-- 切换角色 -->
      <!-- <div class="headers-right-box">
        <el-popover placement="left-start" :width="600" trigger="hover">
          <template #reference>
            <el-button text :style="{ color: theme.color, padding: '0' }">
              <UnivIcon value="el#UserFilled" :size="'18px'" :color="theme.color" />
              <span class="headers-right-box-msg">切换角色</span>
            </el-button>
          </template>
          <div>
            <LogonCard />
          </div>
        </el-popover>
      </div> -->
      <div class="headers-right-box">
        <el-tooltip content="切换角色" placement="left-start">
          <el-button text @click="initUA" :style="{ color: theme.color, padding: '0' }">
            <UnivIcon value="el#UserFilled" :size="'18px'" :color="theme.color" />
            <span class="headers-right-box-msg">切换角色</span>
          </el-button>
        </el-tooltip>
      </div>
      <!-- 应用设置 -->
      <div class="headers-right-box">
        <el-tooltip content="应用设置" placement="left-start">
          <el-button text @click="state.drawer_change_theme = true" :style="{ color: theme.color, padding: '0' }">
            <UnivIcon value="el#Setting" :size="'18px'" :color="theme.color" />
            <span class="headers-right-box-msg">应用设置</span>
          </el-button>
        </el-tooltip>
      </div>
      <!-- 用户锁屏 -->
      <div class="headers-right-box">
        <el-tooltip content="用户锁屏" placement="left-start">
          <el-button text v-if="state.isLock == false" @click="lockwindow" :style="{ color: theme.color, padding: '0' }">
            <UnivIcon value="el#Unlock" :size="'18px'" :color="theme.color" />
            <span class="headers-right-box-msg">用户锁屏</span>
          </el-button>
          <el-button text v-if="state.isLock == true" @click="lockwindow" :style="{ color: theme.color, padding: '0' }">
            <UnivIcon value="el#Lock" :size="'18px'" :color="theme.color" />
            <span class="headers-right-box-msg">用户解屏</span>
          </el-button>
        </el-tooltip>
      </div>

      <!-- 修改密码 -->
      <div class="headers-right-box">
        <el-tooltip content="修改密码" placement="left-start">
          <el-button text @click="state.isChangePassword = true" :style="{ color: theme.color, padding: '0' }">
            <UnivIcon value="el#Lock" :size="'18px'" :color="theme.color" />
            <span class="headers-right-box-msg">修改密码</span>
          </el-button>
        </el-tooltip>
      </div>
      <!-- 计算器 -->
      <div class="headers-right-box">
        <el-tooltip content="计算器" placement="left-start">
          <el-button text @click="state.calcVisible = true" :style="{ color: theme.color, padding: '0' }">
            <UnivIcon value="el#Tickets" :size="'18px'" :color="theme.color" />
            <span class="headers-right-box-msg" style="padding-right: 13px">计算器</span>
          </el-button>
        </el-tooltip>
      </div>

      <!-- 退出系统 -->
      <div class="headers-right-box">
        <el-tooltip content="退出系统" placement="left-start">
          <el-button text @click="logout" :style="{ color: theme.color, padding: '0' }">
            <UnivIcon value="el#SwitchButton" :size="'18px'" :color="theme.color" />
            <span class="headers-right-box-msg">退出系统</span>
          </el-button>
        </el-tooltip>
      </div>
    </div>

    <!-- 应用设置窗口 -->
    <el-drawer :with-header="false" v-model="state.drawer_change_theme" direction="rtl" size="400px">
      <AppSetting></AppSetting>
    </el-drawer>

    <!-- 切换角色窗口 -->
    <VWindow v-if="state.UaVisible" v-model="state.UaVisible" title="角色切换" width="45vw">
      <RolesCard @reset="state.UaVisible = false" />
    </VWindow>

    <!--  修改密码窗口  -->
    <VWindow v-if="state.isChangePassword" v-model="state.isChangePassword" title="修改密码">
      <ChangePassword @hideChangePassword="state.isChangePassword = false"></ChangePassword>
    </VWindow>
    <!-- 计算器 -->
    <v-calc
      :visible="state.calcVisible"
      @closeCalculator="
        (flag) => {
          state.calcVisible = flag
        }
      "
    />
  </v-split-pane>
</template>

<script setup>
  import { VSplitPane, VPane, VWindow } from '@e-hci/shared--modules'
  import AppTitle from '../components/app-title.vue'
  import NavigationBar from '../components/navigation-bar.vue'
  import ToolBar from '../components/tool-bar.vue'

  import { ref, computed, reactive, getCurrentInstance, onMounted, nextTick } from 'vue'
  import { useRouter } from 'vue-router'
  import screenfull from 'screenfull'
  import AppSetting from '../components/AppSetting.vue'
  // import MsgCard from '../../portal/components/MsgCard.vue'
  import RolesCard from '../components/role-card.vue'
  import ChangePassword from './ChangePassword.vue'
  import storage from '@/utils/public/v_storage.js'
  import { useAppStore } from '@/store/AppStore'
  import { useSessionStore } from '@/store/SessionStore'
  import { useViewStore } from '@/store/ViewStore'
  import httpSSO from '@/utils/network/v_httpSSO.js'
  // import Avatar from '@/assets/layout/kzdz.png'
  const props = defineProps({
    asideShow: {
      type: Boolean,
      default: true,
    },
  })
  const emit = defineEmits(['update'])

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const AppStore = useAppStore()
  const SessionStore = useSessionStore()
  const ViewStore = useViewStore()
  const targetIcon = function () {
    emit('targetIcon', !props.asideShow)
  }
  const router = useRouter()
  const theme = computed(() => AppStore.GET_THEME())

  const LOGON = computed(() => SessionStore.GET_LOGON())

  //使用 reactive 时要记得使用 toRefs 保证 reactive  对象属性保持响应性。
  const state = reactive({
    logo: { url: APP_GLOBAL.CONFIG.APP_LOGO, fit: 'fill' },
    orgName: LOGON.value['ORG.NAME'] || APP_GLOBAL.CONFIG.APP_NAME, // LOGON.orgName ||
    orgMedCode: LOGON.value['orgMedCode'] || '',
    drawer_change_group: false,
    drawer_change_theme: false,
    UaVisible: false,
    isChangePassword: false,
    isFullscreen: false,
    isLock: false,
    avatar: APP_GLOBAL.CONFIG.AVATAR,
    isHeadDropDown: false,
    calcVisible: false,
  })

  function enterFullscreen() {
    var docElm = document.documentElement
    //W3C
    if (docElm.requestFullscreen) {
      docElm.requestFullscreen()
    }
    //FireFox
    else if (docElm.mozRequestFullScreen) {
      docElm.mozRequestFullScreen()
    }
    //Chrome等
    else if (docElm.webkitRequestFullScreen) {
      docElm.webkitRequestFullScreen()
    }
    //IE11
    else if (docElm.msRequestFullscreen) {
      docElm.msRequestFullscreen()
    }
  }
  function exitFullscreen() {
    //W3C
    if (document.exitFullscreen) {
      document.exitFullscreen()
    }
    //FireFox
    else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen()
    }
    //Chrome等
    else if (document.webkitCancelFullScreen) {
      document.webkitCancelFullScreen()
    }
    //IE11
    else if (document.msExitFullscreen) {
      document.msExitFullscreen()
    }
  }

  //锁屏
  const lockwindow = function () {
    storage.SET_LOCK(LOGON.value['USER.ID'], true)
    SessionStore.SET_LOCK(true)
  }

  // 全屏
  const buttoncli = function () {
    screenfull.toggle()
    checkFull()
  }

  // 监控屏幕变化
  const checkFull = function () {
    var isFull = document.fullscreenEnabled
    // to fix : false || undefined == undefined
    // 是否全屏判断
    state.isFullscreen = !state.isFullscreen
    if (state.isFullscreen) {
      _this.$util.message('全屏啦', 'success')
    } else {
      //exitFullscreen()
      _this.$util.message('取消全屏', 'warning')
    }
    if (isFull === undefined) {
      isFull = false
    }
    return isFull
  }

  const initUA = function () {
    state.UaVisible = true
  }

  //const router = useRouter();
  const logout = function () {
    _this.$util
      .confirm('确认登出?')
      .then(() => {
        storage.REMOVE_TOKEN()
        ViewStore.CLEAR_VIEWS().then(() => {
          _this.$util.message('登出成功!', 'success')
          // 回到第三方
          const { foreignToken } = storage.GET_ForeignLOGON()
          if (foreignToken) {
            window.location.href = httpSSO.URLSSO + '#/home'
            storage.SET_ForeignLOGON({}) //置空
          }
          //跳转到登录
          _this.$router.push({ name: 'login' })
        })
      })
      .catch(() => {
        _this.$util.message('已取消!', 'info')
      })
  }
</script>

<style lang="scss" scoped></style>
