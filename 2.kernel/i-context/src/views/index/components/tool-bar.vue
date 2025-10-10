<template>
  <div class="tool-bar flex-row">
    <div class="tool-bar-box">
      <MessageRecord />
    </div>
    <div class="tool-bar-box">
      <el-popover placement="bottom-end" :width="380" trigger="hover" :popper-style="{ padding: 0 }">
        <template #reference>
          <img src="../../../assets/image/Avatar.jpg" class="avatar" />
        </template>
        <div>
          <LogonCard />
        </div>
      </el-popover>
    </div>

    <div class="headers-avatar-info">
      <p>
        <span>{{ LOGON['DEP.NAME'] }}</span>
        <span>{{ LOGON['EMP.EMPCODE'] ? LOGON['EMP.EMPCODE'] : LOGON['EMP.CODE'] }}</span>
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
        <v-icon value="el#arrow-down" color="#606266" />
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
      <div class="headers-right-box">
        <el-tooltip content="切换角色" placement="left-start">
          <el-button text @click="initUA" :style="{ padding: '0' }">
            <span class="iconfont icon-qiehuanjiaose"/>
            <span class="headers-right-box-msg">切换角色</span>
          </el-button>
        </el-tooltip>
      </div>
      <!-- 应用设置 -->
      <div class="headers-right-box">
        <el-tooltip content="应用设置" placement="left-start">
          <el-button text @click="state.drawer_change_theme = true" :style="{ padding: '0' }">
            <span class="iconfont icon-yingyongshezhi"/>
            <span class="headers-right-box-msg">应用设置</span>
          </el-button>
        </el-tooltip>
      </div>
      <!-- 自定义远程服务设置 -->
      <div class="headers-right-box">
        <el-tooltip content="自定义服务设置" placement="left-start">
          <el-button text @click="state.drawer_server = true" :style="{ padding: '0' }">
            <span class="iconfont icon-zidingyifuwu"/>
            <span class="headers-right-box-msg">自定义服务</span>
          </el-button>
        </el-tooltip>
      </div>
      <!-- 用户锁屏 -->
      <div class="headers-right-box">
        <el-tooltip content="用户锁屏" placement="left-start">
          <el-button text v-if="state.isLock == false" @click="lockwindow" :style="{ padding: '0' }">
            <span class="iconfont icon-yonghusuoping"/>
            <span class="headers-right-box-msg">用户锁屏</span>
          </el-button>
          <el-button text v-if="state.isLock == true" @click="lockwindow" :style="{ padding: '0' }">
            <span class="iconfont icon-yonghusuoping"/>
            <span class="headers-right-box-msg">用户解屏</span>
          </el-button>
        </el-tooltip>
      </div>

      <!-- 修改密码 -->
      <div class="headers-right-box">
        <el-tooltip content="修改密码" placement="left-start">
          <el-button text @click="state.isChangePassword = true" :style="{ padding: '0' }">
            <span class="iconfont icon-xiugaimima"/>
            <span class="headers-right-box-msg">修改密码</span>
          </el-button>
        </el-tooltip>
      </div>
      <!-- 计算器 -->
      <div class="headers-right-box">
        <el-tooltip content="计算器" placement="left-start">
          <el-button text @click="state.calcVisible = true" :style="{ padding: '0' }">
            <span class="iconfont icon-jisuanqi"/>
            <span class="headers-right-box-msg" style="padding-right: 13px">计算器</span>
          </el-button>
        </el-tooltip>
      </div>

      <!-- 退出系统 -->
      <div class="headers-right-box">
        <el-tooltip content="退出系统" placement="left-start">
          <el-button text @click="logout" :style="{ padding: '0' }">
            <span class="iconfont icon-tuichuxitong"/>
            <span class="headers-right-box-msg">退出系统</span>
          </el-button>
        </el-tooltip>
      </div>
    </div>

    <!-- 应用设置窗口 -->
    <el-drawer :with-header="false" v-model="state.drawer_change_theme" direction="rtl" size="400px">
      <AppSetting :height="state.vh" v-if="state.drawer_change_theme"></AppSetting>
    </el-drawer>

    <!-- 自定义服务设置 -->
    <AutoServer v-model="state.drawer_server" />

    <!-- 切换角色窗口 -->
    <v-window v-if="state.UaVisible" v-model="state.UaVisible" width="900px" title="角色切换">
      <div class="flex-column" style="width: 100%; height: 100%">
        <RoleCard />
      </div>
    </v-window>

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
  </div>
</template>

<script setup>
  import { reactive, onMounted, nextTick, computed, getCurrentInstance } from 'vue'
  import { useViewStore, useSessionStore } from '@e-hit/shared--stores'
  import { VIcon, VWindow } from '@e-hit/shared--modules'
  import { http, tool, func } from '@e-hit/shared--utils'
  import { useTheme } from '@e-hit/shared--hooks'
  const { theme } = useTheme()
  import { useRouter, useRoute } from 'vue-router'
  import AppSetting from './AppSetting.vue'
  import LogonCard from './logon-card.vue'
  import MessageRecord from './messageRecord.vue'
  import MsgCard from './msg-card.vue'
  import RoleCard from './role-card.vue'
  import ChangePassword from './ChangePassword.vue'
  import AutoServer from './autoServer.vue'

  const instance = getCurrentInstance()
  const _this = instance?.proxy

  const router = useRouter()
  const curRoute = useRoute()
  const ViewStore = useViewStore()
  const SessionStore = useSessionStore()

  const state = reactive({
    drawer_change_theme: false,
    drawer_server: false,
    UaVisible: false,
    isFullscreen: false,
    isLock: false,
    vh: '100%',
    isChangePassword: false,
    isHeadDropDown: false,
    isLock: false,
    avatar: APP_GLOBAL.CONFIG.AVATAR,
    isHeadDropDown: false,
    calcVisible: false,
  })

  const LOGON = computed(() => func.GET_LOGON())

  const initUA = function () {
    state.UaVisible = true
  }

  //锁屏
  const lockwindow = function () {
    func.SET_LOCK(LOGON.value['USER.ID'], true)
    SessionStore.SET_LOCK(true)
  }

  const logout = function () {
    tool.confirm('确认登出?').then(() => {
      let loginOut = APP_GLOBAL.CONFIG.BASE_URL + '/system/sysUser/loginOut'
      _this.$http.requestJSON('post', loginOut, {}).then((response) => {
        func.REMOVE_TOKEN()
        ViewStore.CLEAR_VIEWS().then(() => {
          tool.message('登出成功!', 'success')
          //跳转到登录
          let SSO_URL = sessionStorage.getItem('SSO_URL')
          if (SSO_URL) {
            window.location.href = SSO_URL
          } else {
            router.replace({ name: 'login' })
          }
        })
      })
    })
  }
</script>
<style lang="scss" scoped>
  .tool-bar {
    width: 100%;
    height: 100%;
    justify-content: flex-end;
    align-items: center;
  }

  .tool-bar-box {
    transition: all 0.5s;
    transform-origin: center center;
    margin-right: 5px;
    margin-left: 5px;
  }
  .avatar {
    width: 35px;
    height: 35px;
    border-radius: 50%;
    object-fit: cover;
  }

  .el-drawer__body {
    height: 100vh !important;
    overflow: hidden;
  }

  .headers-avatar {
    width: 32px;
    height: 32px;
    background-position: center -8px;
    background-repeat: no-repeat;
    background-size: 100px;
    border: 1px solid rgba(0, 0, 0, 0.18);
    border-radius: 4px;
    margin-left: 10px;
  }

  .headers-avatar-info {
    font-size: var(--theme-font-size);
    display: flex;
    justify-content: center;
    align-items: center;

    p {
      margin: 0;
      padding: 0 10px;
      line-height: 1.4em;

      span {
        &:nth-of-type(2) {
          display: block;
        }
      }

      &:nth-of-type(2) {
        border-left: 1px solid #d8d8d8;
        font-weight: bold;
        line-height: 30px;
        font-size: 1.4rem;
      }
    }
  }

  .headers-dropDown {
    position: fixed;
    top: 48px;
    right: 5px;
    height: 0;
    overflow: hidden;
    box-shadow: 0px 0px 6px rgb(0 0 0 / 30%);
    z-index: 999;
    background: #fff;
    border-radius: 2px;
    width: 95px;
    flex-direction: column;
    transition: all 0.2s;

    &::before {
      content: '';
      display: block;
      width: 10px;
      height: 10px;
      position: absolute;
      right: 10px;
      top: -5px;
      z-index: -13;
      background: #fff;
      transform: rotate(45deg);
      box-shadow: -2px -2px 2px hsl(0deg 0% 0% / 10%);
    }

    &::after {
      content: '';
      display: block;
      width: 60px;
      height: 50px;
      position: absolute;
      left: 0;
      top: -48px;
      z-index: -13;
      background: transparent;
    }

    &.active {
      height: auto;
      overflow: initial;
      padding: 5px;
    }
  }

  .headers-dropDown {
    position: fixed;
    top: 48px;
    right: 5px;
    height: 0;
    overflow: hidden;
    box-shadow: 0px 0px 6px rgb(0 0 0 / 30%);
    z-index: 999;
    background: #fff;
    border-radius: 2px;
    width: 95px;
    flex-direction: column;
    transition: all 0.2s;

    &::before {
      content: '';
      display: block;
      width: 10px;
      height: 10px;
      position: absolute;
      right: 10px;
      top: -5px;
      z-index: -13;
      background: #fff;
      transform: rotate(45deg);
      box-shadow: -2px -2px 2px hsl(0deg 0% 0% / 10%);
    }

    &::after {
      content: '';
      display: block;
      width: 60px;
      height: 50px;
      position: absolute;
      left: 0;
      top: -48px;
      z-index: -13;
      background: transparent;
    }

    &.active {
      height: auto;
      overflow: initial;
      padding: 5px;
    }
  }

  .headers-right-box {
    transition: all 0.5s;
    transform-origin: center center;
    margin: 5px;
  }

  .headers-right-box-msg {
    color: #333 !important;
    padding-left: 5px;
  }
  .iconfont {
    color: #0064ff;
    font-size: 14px;
  }
</style>
