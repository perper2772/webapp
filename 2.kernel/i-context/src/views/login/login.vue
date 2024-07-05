<template>
  <div class="content flex-column">
    <el-carousel
      :height="state.wh"
      :autoplay="true"
      :interval="8000"
      arrow="never"
      :loop="true"
      :indicator-position="state.bgAry.length == 1 ? 'none' : ''"
      :initial-index="state.initialIndex"
    >
      <el-carousel-item v-for="(carousel, index) in state.bgAry" :key="index">
        <el-image style="width: 100%; height: 100%" :src="carousel.url" :fit="carousel.fit" />
      </el-carousel-item>
    </el-carousel>
    <div class="wrapper">
      <div class="top-wrapper flex-row">
        <div class="org-logo flex-column">
          <el-image style="width: 48px; height: 48px" :src="state.logo.url" :fit="state.logo.fit" />
        </div>
        <div class="app-title flex-column">
          <span style="display: inline-block; font-size: 18px">{{ state.app_name }}</span>
          <span style="display: inline-block; font-size: 12px; margin-top: 6px">{{ state.app_name_sub }}</span>
        </div>
      </div>
      <div class="login-wrapper">
        <div class="login flex-column">
          <div class="login-title flex-row">
            <span style="display: inline-block">用户登录</span>
          </div>
          <el-input
            style="margin-top: 20px"
            type="text"
            size="default"
            v-model="state.form.USER_CODE"
            placeholder="账号"
            @keyup.enter="verify"
            readonly
            onfocus="this.removeAttribute('readonly');"
            onblur="this.setAttribute('readonly',true);"
          >
            <template #prefix>
              <v-icon value="el#Avatar" :size="'14px'" :color="theme['color']" />
            </template>
          </el-input>
          <el-input
            style="margin-top: 20px"
            type="password"
            size="default"
            v-model="state.form.USER_PWD"
            clearable
            placeholder="密码"
            autocomplete="new-password"
            show-password
            @keyup.enter="verify"
            readonly
            onfocus="this.removeAttribute('readonly');"
            onblur="this.setAttribute('readonly',true);"
          >
            <template #prefix>
              <v-icon value="el#Lock" :size="'14px'" :color="theme['color']" />
            </template>
          </el-input>

          <v-combo-grid
            v-model="state.form.UA_ID"
            v-model:inputText="state.filterText"
            text-field="DEP_NAME"
            value-field="UA_ID"
            placeholder="科室-角色"
            input-size="default"
            :grid-data="state.UA_Ary"
            :grid-height="'250'"
            :grid-width="'400'"
            :loading="state.loading"
            :grid-column="[
              { field: 'DEP_NAME', title: '科室', width: '150' },
              { field: 'ROLE_NAME', title: '角色', width: '100' },
              { field: 'ORG_NAME', title: '组织' }
            ]"
            pagination
            :request-event="['change', 'enter']"
            :data-filter="filterUA"
            :row-dblclick="rowDblclick"
            style="margin-top: 20px"
          >
            <template #prefix>
              <v-icon value="el#Menu" :size="'14px'" :color="theme['color']" />
            </template>
          </v-combo-grid>

          <div
            class="flex-row"
            style="margin-top: 20px; justify-content: flex-start; align-content: center; align-items: center; width: 100%"
          >
            <el-button size="default" type="primary" style="width: 100%" @click="login" :loading="state.loading">登录</el-button>
          </div>
          <hr class="hr20" />
          <div style="width: 100%">
            <el-checkbox v-model="state.cookieUser" class="remember">记住用户</el-checkbox>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
  import { inject, toRefs, reactive, onMounted, ref, nextTick, watch, getCurrentInstance } from 'vue'

  import { tool, func } from '@e-hci/shared--utils'
  import { useRouter } from 'vue-router'
  import { VComboGrid, VIcon } from '@e-hci/shared--modules'
  import { UA_VERIFY, UA_FORMAT, GET_DEFAULT_UA } from './login.ts'
  //import AppTitle from '../index/components/app-title.vue'
  import useTheme from '@e-hci/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  const router = useRouter()
  const state = reactive({
    logo: { url: APP_GLOBAL.CONFIG.APP_LOGO, fit: 'fill' },
    //org_name:APP_GLOBAL.CONFIG.ORG_NAME,
    app_name: APP_GLOBAL.CONFIG.APP_NAME,
    app_name_sub: APP_GLOBAL.CONFIG.APP_NAME_EN,
    wh: '400px',
    initialIndex: 0,
    bgAry: APP_GLOBAL.CAROUSEL,
    cookieUser: true,
    loading: false,
    TOKEN: '',
    USER: null,
    ACCESS: [],
    LOGON: null,
    form: {
      USER_CODE: '',
      USER_PWD: '',
      UA_ID: ''
    },
    filterText: '',
    UA_Ary: []
  })

  const { proxy } = getCurrentInstance()
  const _this = proxy

  const verify = () => {
    state.loading = true
    return UA_VERIFY(state.form.USER_CODE, state.form.USER_PWD, state.form.UA_ID)
      .then((data) => {
        return new Promise((resolve, reject) => {
          state.TOKEN = data.TOKEN
          state.USER = data.USER
          state.ACCESS = data.ACCESS
          const DefAccess = GET_DEFAULT_UA(state.ACCESS)
          state.LOGON = UA_FORMAT(state.USER, DefAccess)
          state.form.UA_ID = DefAccess['UA_ID']
          state.filterText = DefAccess['DEP_NAME']
          state.loading = false
          resolve()
        })
      })
      .catch((msg) => {
        tool.message(msg, 'error')
      })
  }
  const login = () => {
    if (!state.form.USER_CODE) {
      tool.message('请输入账号', 'error')
      return
    }
    if (!state.form.USER_PWD) {
      tool.message('请输入密码', 'error')
      return
    }
    if (!state.filterText) {
      tool.message('请选择登录权限', 'error')
      return
    }
    if (!state.filterText) {
      tool.message('请选择登录权限', 'error')
      return
    }
    if (state.TOKEN && state.LOGON) {
      if (state.cookieUser == true) {
        tool.setCookie('User.UserCode', state.form.USER_CODE, 7)
      }
      func.SET_TOKEN(state.TOKEN)
      func.SET_LOGON(state.LOGON)
      router.replace({ name: 'index' })
    }
  }
  /*
watch(state.ACCESS, (value, oldValue) => {
  state.UA_Ary=JSON.parse(JSON.stringify(state.ACCESS));
},{deep:true})
*/
  const filterUA = function () {
    //如果没有验证用户,尝试查询一次
    state.loading = true
    if (!state.TOKEN) {
      verify().then(() => {
        state.UA_Ary = JSON.parse(JSON.stringify(state.ACCESS))
        state.loading = false
      })
    } else {
      let treeArr = JSON.parse(JSON.stringify(state.ACCESS))
      state.UA_Ary = tool.filterTree({
        value: state.filterText,
        data: treeArr,
        prop: 'DEP_NAME',
        filter: true
      })
      state.loading = false
    }
  }
  const rowDblclick = function (row) {
    state.LOGON = UA_FORMAT(state.USER, row)
  }

  const resize = function () {
    state.wh = window.innerHeight + 'px'
  }
  const Initializer = function () {
    window.addEventListener('resize', function () {
      resize()
    })
    nextTick(function () {
      resize()
    })
  }
  onMounted(() => {
    const UserCode = tool.getCookie('User.UserCode')
    if (UserCode) state.form.USER_CODE = UserCode
    Initializer()
  })
</script>
<style lang="scss" scoped>
  body,
  html {
    height: 100%;
    width: 100%;
    overflow: hidden;
  }

  .content {
    height: 100%;
    width: 100%;
    overflow: hidden;
    z-index: 99;
  }

  .wrapper {
    width: 100%;
    height: 100%;
    position: absolute;
    z-index: 100;
    top: 0px;
    left: 0px;
  }

  .top-wrapper {
    position: absolute;
    width: 100%;
    height: 64px;
    top: 0;
    left: 0;
    justify-content: flex-start;
    align-items: center;
    padding-top: 0px;
    background: transparent;
    background: rgba(0, 0, 0, 0.2);
  }

  .org-logo {
    z-index: 101;
    width: 64px;
    height: 64px;
    justify-content: center;
    align-items: center;
  }

  .app-title {
    z-index: 101;
    height: 64px;
    justify-content: center;
    align-items: flex-start;
    padding-left: 4px;
    color: #fff;
  }
  .login-wrapper {
    position: absolute;
    z-index: 101;
    top: calc(50% - 150px);
    right: 80px;
    width: 320px;
    height: 300px;
    padding: 40px;
    padding-top: 30px;
    border-radius: 4px;
    box-sizing: border-box;
    //border: 1px solid rgb(162, 187, 255);
    background: transparent;
    //background-color: rgb(162, 187, 255);
    //opacity: 0.5;
    background: rgba(0, 0, 0, 0.5);
  }

  .login {
    position: relative;
    z-index: 102;
    height: 100%;
    width: 100%;
    justify-content: flex-start;
    align-items: center;
    background: transparent;
  }

  .login-title {
    position: relative;
    z-index: 102;
    width: 100%;
    height: 22px;
    //background: url(/image/title_bg01.png);
    background-repeat: no-repeat;
    background-position: center center;
    background-size: cover;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 14px;
  }
</style>
