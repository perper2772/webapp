<template>
  <div v-if="state.visible" class="lockwin flex-column">
    <div class="login">
      <div class="message">用户已锁定</div>
      <div id="darkbannerwrap"></div>
      <el-input
        type="password"
        size="large"
        autocomplete="new-password"
        show-password
        v-model="state.form.USER_PWD"
        clearable
        placeholder="请输入密码解锁"
        @keyup.enter="valid"
        readonly
        onfocus="this.removeAttribute('readonly');"
        onblur="this.setAttribute('readonly',true);"
      ></el-input>
      <hr class="hr20" />
      <div class="flex-row" style="justify-content: space-between; align-content: center; align-items: center">
        <el-button type="success" size="large" icon="SwitchButton" style="width: 47%" @click="logout">重新登录</el-button>
        <el-button type="primary" size="large" icon="Unlock" style="width: 47%" @click="valid" :loading="state.loading"
          >解锁用户</el-button
        >
      </div>
    </div>
  </div>
</template>

<script setup>
  import { inject, toRefs, reactive, onMounted, ref, nextTick, watch, computed, getCurrentInstance } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { http, tool, func, message } from '@e-hci/shared--utils'
  import { useViewStore, useSessionStore } from '@e-hci/shared--stores'
  import { VWindow, VIcon, VTitle } from '@e-hci/shared--modules'
  import useTheme from '@e-hci/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  const SessionStore = useSessionStore()
  const ViewStore = useViewStore()
  const router = useRouter()
  import { UA_VERIFY, GET_DEFAULT_UA, UA_FORMAT } from '../../login/login.ts'

  const state = reactive({
    visible: false,
    USER_ID: '',
    form: {
      USER_CODE: '',
      USER_PWD: '',
      accId: '',
    },
    loading: false,
  })
  const islock = computed(() => {
    return SessionStore.GET_LOCK()
  })
  watch(
    () => islock,
    (newVal, oldVal) => {
      state.visible = newVal.value
    },
    { deep: true }
  )

  const valid = () => {
    state.loading = true
    //验证
    UA_VERIFY(state.form.USER_CODE, state.form.USER_PWD, state.form.accId).then((data) => {
      state.loading = false
      if (data) {
        // const DefAccess = GET_DEFAULT_UA(data.ACCESS)
        func.SET_TOKEN(data.userToken)
        func.SET_LOGON(UA_FORMAT(data, true))
        //解锁
        func.SET_LOCK(data.userId, false)
        state.form.USER_PWD = ''
        //解锁
        func.SET_LOCK(data.USER_ID, false)
        state.loading = false
        tool.message('验证成功', 'success')
      }
    })
  }

  const logout = () => {
    tool
      .confirm('确认登出?')
      .then(() => {
        func.REMOVE_TOKEN()
        func.SET_LOCK(state.USER_ID, false)
        ViewStore.CLEAR_VIEWS().then(() => {
          tool.message('登出成功!', 'success')
          //跳转到登录
          router.replace({ name: 'login' })
        })
      })
      .catch(() => {
        tool.message('已取消!', 'info')
      })
  }
  onMounted(() => {
    let LOGON = func.GET_LOGON()
    if (LOGON && LOGON['USER.ID']) {
      state.form.userId = LOGON['USER.ID']
      state.form.USER_CODE = LOGON['USER.NAME']
      state.form.USER_PWD = ''
      state.form.accId = LOGON['ACC.ID']
      const islock = func.GET_LOCK(state.form.userId)

      console.log(`output->state.form.userId`, state.form.userId)

      SessionStore.SET_LOCK(JSON.parse(islock) || '')
    } else {
      state.form.USER_CODE = ''
      state.form.USER_PWD = ''
      state.form.accId = ''

      message({
        showClose: true,
        message: '用户信息已失效,请重新登录',
        type: 'error',
        duration: 5000,
      })
    }
  })
</script>

<style lang="scss" scoped>
  * {
    padding: 0;
    margin: 0;
  }

  .flex-row {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
  }

  .flex-column {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: column;
  }

  .lockwin {
    width: 100%;
    height: 100%;
    position: absolute;
    z-index: 1024;
    top: 0px;
    left: 0px;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.4);
  }

  .login {
    width: 420px;
    padding: 40px;
    padding-top: 20px;
    border-radius: 4px;
    box-sizing: border-box;
    background: transparent;
    background-color: rgba(0, 0, 0, 0.3);
  }

  a.logo {
    display: block;
    height: 58px;
    width: 167px;
    margin: 0 auto 30px auto;
    background-size: 167px 42px;
  }

  .message {
    margin: 10px 0 0 -58px;
    padding: 12px 10px 12px 60px;
    background: #27a9e3;
    position: relative;
    color: #fff;
    font-size: 16px;
  }

  #darkbannerwrap {
    background: url(/public/image/system/aiwrap.png);
    width: 18px;
    height: 10px;
    margin: 0 0 20px -58px;
    position: relative;
  }

  hr.hr15 {
    height: 15px;
    border: none;
    margin: 0px;
    padding: 0px;
    width: 100%;
  }

  hr.hr20 {
    height: 20px;
    border: none;
    margin: 0px;
    padding: 0px;
    width: 100%;
  }
</style>
