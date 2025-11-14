<template>
  <div class="content flex-row">
    <!-- logo -->
    <div class="logo—wrapper flex-row">
      <!-- <el-image class="logo" :src="state.logo"></el-image> -->
      <div class="title flex-column">
        <span style="display: inline-block">{{ state.vname }}</span>
        <span style="display: inline-block; font-size: 17px; margin-top: 5px">{{ state.vname_sub }}</span>
      </div>
    </div>
    <!-- 轮播背景 -->
    <el-carousel
      :height="state.wh"
      :interval="5000"
      arrow="never"
      :indicator-position="state.bgAry.length == 1 ? 'none' : ''"
      :initial-index="state.initialIndex"
      class="carousel"
    >
      <el-carousel-item v-for="(carousel, index) in state.bgAry" :key="index">
        <div class="carousel-bg" :style="{ backgroundImage: 'url(' + carousel.url + ')' }"></div>
      </el-carousel-item>
    </el-carousel>

    <!-- 登录表单 @keyup.enter.prevent="handlePsw(2)" -->
    <div class="login-wrapper">
      <div class="login flex-column">
        <div class="login-title flex-row" :style="{ backgroundImage: 'url(' + state.fromLogo + ')' }"> </div>
        <el-input
          class="login_input account-user"
          type="text"
          v-model="state.form.USER_CODE"
          placeholder="账号"
          @change="getName"
          @keyup.enter.prevent="getName"
          v-focus="state.foucs === 1"
        >
          <template #append>
            <!-- color: red; -->
            <span style="font-weight: 600">{{ state.USER_Name }}</span>
          </template>
        </el-input>
        <!-- @keyup.enter.prevent="handlePsw(3)" -->
        <el-input
          class="login_input password"
          type="text"
          v-model="state.form.USER_PWD"
          clearable
          placeholder="密码"
          @change="handlePsw"
          @keyup.enter.prevent="handlePsw"
          v-focus="state.foucs === 2"
        />
        <v-combogrid
          v-model="state.accId"
          @keyup.enter.prevent="enterEvent"
          v-focus="state.foucs === 3"
          v-model:inputlabel="state.filterText"
          v-loading="state.listloading"
          :focusQuery="false"
          placeholder="机构-角色"
          input-size="default"
          :fields="['accId', 'roleName']"
          :row-key="'accId'"
          :data="state.UA_Ary"
          :height="250"
          :width="500"
          class="logon-roles"
          autoSelect
          :columns="[
            { prop: 'orgName', title: '平台', width: '120' },
            { prop: 'deptName', title: '机构', width: '100' },
            { prop: 'roleName', title: '角色', width: '100' },
            { prop: 'empName', title: '姓名', width: '100' },
          ]"
          pagination
          :request-event="['change', 'enter']"
          @row-dblclick="SelectDept"
          @next="nextAndPrvData"
          @prev="nextAndPrvData"
        />
        <div
          class="flex-row"
          style="margin-top: 20px; justify-content: flex-start; align-content: center; align-items: center; width: 100%"
        >
          <el-button size="default" type="primary" style="width: 100%" @click="login" :loading="state.loading">登录 </el-button>
        </div>
        <hr class="hr20" />
        <div style="width: 100%">
          <div style="width: 100%">
            <!-- <el-checkbox v-model="state.cookieUser" class="remember">记住用户</el-checkbox> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
  import { reactive, onMounted, getCurrentInstance, nextTick } from 'vue'
  import { SET_TOKEN, SET_LOGON } from '@e-hit/shared--utils'
  import { setCookie, getCookie, EncryptB64 } from '@e-hit/shared--utils'
  import { UA_VERIFY, UA_FORMAT } from './login'
  import { useRouter } from 'vue-router'
  import { vFocus } from '@e-hit/shared--directives'
  import { debounce } from 'lodash-es' //防抖
  import { ElMessage, ElNotification } from 'element-plus'
  const router = useRouter()

  const { VITE_APP_NAME, VITE_APP_NAME_EN } = import.meta.env

  const state = reactive({
    // vname: VITE_APP_NAME,
    // vname_sub: VITE_APP_NAME_EN,
    vname: APP_GLOBAL.CONFIG.APP_NAME,
    vname_sub: APP_GLOBAL.CONFIG.APP_NAME_EN,
    wh: '400px',
    initialIndex: 0,
    foucs: null,
    bgAry: APP_GLOBAL.CAROUSEL,
    formIcon: APP_GLOBAL.APP_LOGIN_ICON,
    fromLogo: APP_GLOBAL.CONFIG.APP_NAME_ICON,
    cookieUser: false,
    loading: false,
    TOKEN: '',
    USER: null,
    ACCESS: [],
    LOGON: null,
    loginFlag: false,
    form: {
      USER_CODE: '',
      USER_PWD: '',
      ROLE_ID: '',
      UA_ID: '',
      accId: '',
    },
    filterText: '',
    UA_Ary: [],
    UA_Ary_Row: {},
    listloading: false,
    accId: '',
    roleName: '',
    loading: false,
  })
  const { proxy } = getCurrentInstance()
  const _this = proxy

  const SESSION = {
    TOKEN: 'admin',
    LOGON: {},
  }

  function nextAndPrvData(row) {
    state.accId = row.accId
    state.filterText = row.roleName
    state.UA_Ary_Row = row
  }

  async function enterEvent() {
    if (!state.form.USER_CODE) {
      state.foucs = 1
    } else if (!state.form.USER_PWD) {
      state.foucs = 2
    }

    // await getRoleList()

    nextTick(() => {
      if (state.loginFlag) {
        SelectDept(state.UA_Ary_Row)
      }
      state.foucs = null
    })
  }
  const getName = () => {
    //查询用户名称
    const url = APP_GLOBAL.API['BASIS']['before-login-getName']
    if (state.form.USER_CODE) {
      const params = {
        loginName: state.form.USER_CODE,
        // orgCode: APP_GLOBAL.CONFIG.PRODUCTORG, // 产品CODE
      }
      _this.$http.requestJSON('post', url, params, { noPrompt: true }).then((response) => {
        if (response.code === 200) {
          state.USER_Name = response.data
        }
      })
      handlePsw('name')
    } else {
      state.USER_Name = ''
      clearLoginRule()
    }
  }
  const handlePsw = (type) => {
    if (!state.form.USER_CODE) {
      state.foucs = 1
    } else if (!state.form.USER_PWD) {
      state.foucs = 2
    }
    // 当输入账号时聚焦，输入密码时查询列表
    if (type == 'name' && state.form.USER_CODE) {
      state.foucs = 2
    } else {
      getRoleList()
    }
    nextTick(() => {
      state.foucs = null
    })
  }
  const getRoleList = async function () {
    const url = APP_GLOBAL.API['BASIS']['before-role-list-query']
    if (state.form.USER_PWD && state.form.USER_CODE) {
      const params = {
        loginName: state.form.USER_CODE,
        loginPassword: EncryptB64(state.form.USER_PWD),
        // loginPassword: state.form.USER_PWD,
        // orgCode: APP_GLOBAL.CONFIG.PRODUCTORG, // 产品CODE
      }
      state.listloading = true
      await _this.$http
        .requestJSON('post', url, params)
        .then((response) => {
          state.foucs = 3
          if (response.code === 200) {
            state.UA_Ary = response.data
            state.accId = state.UA_Ary[0].accId
            state.filterText = state.UA_Ary[0].roleName
            state.UA_Ary_Row = state.UA_Ary[0]
            verify()
            state.foucs = 3
            state.loginFlag = true
            nextTick(() => {
              state.foucs = null
            })
          } else {
            ElMessage.error(response.message)
            clearLoginRule()
            state.loginFlag = false
            state.foucs = null
          }
        })
        .finally(() => {
          state.listloading = false
        })
    } else {
      clearLoginRule()
    }
  }
  const clearLoginRule = () => {
    // 清空已选择登录信息
    state.UA_Ary = []
    state.accId = ''
    state.filterText = null
    state.UA_Ary_Row = null
  }
  const SelectDept = (row) => {
    state.accId = row.accId
    state.roleName = row.roleName
    verify().then((res) => {
      const timer = setTimeout(() => {
        login()
        clearTimeout(timer)
      }, 50)
    })
  }

  const verify = () => {
    state.loading = true

    return UA_VERIFY(state.form.USER_CODE, state.form.USER_PWD, state.accId)
      .then((data) => {
        return new Promise((resolve, reject) => {
          state.TOKEN = data.userToken
          state.USER = data
          // state.ACCESS = data.ACCESS
          // const DefAccess = GET_DEFAULT_UA(state.ACCESS)

          state.LOGON = UA_FORMAT({ ...state.USER, accId: state.accId }, true)

          state.filterText = state.LOGON['DEP.NAME']
          state.loading = false
          resolve(state.LOGON)
        })
      })
      .finally(() => {
        state.loading = false
      })
  }

  const Initializer = function () {
    window.addEventListener('resize', function () {
      resize()
    })
    resize()
  }

  const login = debounce(() => {
    if (!state.form.USER_CODE) {
      _this.$util.message('请输入账号', 'error')
      return
    }
    if (!state.form.USER_PWD) {
      _this.$util.message('请输入密码', 'error')
      return
    }
    if (!state.filterText) {
      _this.$util.message('请选择登录权限', 'error')
      return
    }
    if (!state.filterText) {
      _this.$util.message('请选择登录权限', 'error')
      return
    }

    if (state.TOKEN && state.LOGON) {
      SET_TOKEN(state.TOKEN)
      if (state.cookieUser == true) {
        setCookie('User.UserCode', state.form.USER_CODE, 7)
      }
      state.LOGON.business = {
        orgName: state.LOGON.deptName,
        orgCode: state.LOGON.deptCode,
        orgId: state.LOGON.deptId,
        emplCode: state.LOGON.empCode,
        emplName: state.LOGON.empName,
        emplId: state.LOGON.empId,
        //平台名称
        platformName: state.LOGON.orgName,
        //平台编码
        platformCode: state.LOGON.orgCode,
        //平台id
        platformId: state.LOGON.orgId,
      }
      SET_LOGON(state.LOGON)
      router.push({ name: 'index' })

      // MscUserInfo()
    }
  }, 500)
  const MscUserInfo = () => {
    let url = APP_GLOBAL.CONFIG.MsC_URL + '/orgEmployee/getOrgEmployeeByParam'
    let params = {
      emplCode: state.LOGON['EMP.EMPCODE'],
      orgCode: state.LOGON['DEP.CODE'],
    }
    _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        if (response.code === 200) {
          try {
            state.LOGON.business = {
              orgName: response.data.orgMaster.orgName,
              orgCode: response.data.orgMaster.orgCode,
              orgId: response.data.orgMaster.id,
              authorDepCode: response.data.orgDepartment.authorDepCode,
              authorDepName: response.data.orgDepartment.authorDepName,
              authorDepId: response.data.orgDepartment.id,
              emplCode: response.data.emplCode,
              emplName: response.data.emplName,
              emplId: response.data.id,
            }
          } catch (error) {
            console.error(`getOrgEmployeeByParam 返回数据 错误>`, error)
          }
          SET_LOGON(state.LOGON)
          router.push({ name: 'index' })
        } else {
          _this.$util.message(response.message, 'error')
        }
      })
      .catch((error) => {})
  }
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
      state.UA_Ary = _this.$tool.filterTree({ value: state.filterText, data: treeArr, prop: 'deptName', filter: true })
      state.loading = false
    }
  }

  const rowDblclick = function (row) {
    state.LOGON = UA_FORMAT(state.USER, row)
    state.filterText = row['deptName']
  }

  const resize = function () {
    state.wh = window.innerHeight + 'px'
  }

  onMounted(() => {
    const UserCode = getCookie('User.UserCode')
    if (UserCode) state.form.USER_CODE = UserCode

    state.foucs = 1

    nextTick(() => {
      state.foucs = null
    })
  })
  Initializer()
</script>
<style lang="scss" scoped>
  body,
  html {
    height: 100%;
    width: 100%;
    overflow: hidden;
  }

  .flex-row {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
  }

  .flex-column {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: column;
  }

  .content {
    height: 100%;
    width: 100%;
    overflow: hidden;
    z-index: 99;
    position: relative;
    background-color: #eaedf4;
  }

  .logo—wrapper {
    position: absolute;
    top: 60px;
    left: 60px;
    z-index: 100;
  }

  .logo {
    width: auto;
    height: 40px;
    max-width: 468px;
  }

  .title {
    z-index: 101;
    padding: 0 8px;
    color: #3761f5;
    font-size: 28px;
  }

  .carousel {
    flex: 1;
  }

  .carousel-bg {
    width: 100%;
    height: 100%;
    background-repeat: no-repeat;
    background-position: center center;
    background-size: cover;
  }

  .login-wrapper {
    width: 43%;
    max-width: 840px;
    min-width: 440px;
    height: 100%;
    box-sizing: border-box;
    background: #fff;
    position: relative;
  }

  .login {
    height: auto;
    width: 60%;
    min-width: 285px;
    max-width: 350px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .login-title {
    width: 260px;
    height: 40px;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    background-position: 0 center;
    margin-bottom: 30px;
  }

  .login_input {
    background-repeat: no-repeat;
    background-size: 12px;
    background-position: 10px center;
    background-color: #f5f7fa;
    margin-bottom: 20px;
    border-radius: 4px;
    padding: 4px;

    :deep(.el-input-group__append) {
      box-shadow: none;
    }
  }

  .account-user {
    background-image: url('../../assets/icon/user.png');
  }

  .password {
    -webkit-text-security: disc;
    background-image: url('../../assets/icon/pwd.png');
  }

  :deep(.logon-roles) {
    background-image: url('../../assets/icon/pwd.png');
    background-repeat: no-repeat;
    background-size: 12px;
    background-position: 10px center;
    background-color: #f5f7fa;
    border-radius: 4px;
    padding: 2px;
  }

  :deep(.el-input__wrapper) {
    background-color: transparent;
    border: none !important;
    box-shadow: none !important;
    padding: 8px 7px 0 26px !important;
    font-size: 14px;
    margin-bottom: 8px;
  }

  :deep(.el-button) {
    padding: 21px !important;
    margin-top: 20px;
    background: #3761f5 !important;
    border: none;
  }

  :deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
    color: #3761f5 !important;
  }

  :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
    color: #3761f5 !important;
  }
</style>
