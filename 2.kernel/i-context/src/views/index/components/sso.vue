<template>
  <div class="w-h-p100">
    <div class="be-logging" v-loading="state.logging" :element-loading-text="state.loggingText"> 正在登录中... </div>
  </div>
</template>

<!-- <template>
  <div class="w-h-p100">
    <div v-loading="state.loading" element-loading-text="正在登录中..." class="w-h-p100">
      <span v-if="!state.isNotToken">正在登录中...</span>
      <div v-if="state.isNotToken">
        <el-empty description="登录失败" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue'
  import { getUrlParam, storage } from '@e-hit/shared--utils'
  import httpSSO from '@/utils/network/v_httpSSO'
  // import http from '@/utils/network/v_http.js'
  import { basehttp } from '@e-hit/shared--utils'
  import type { FormInstance, FormRules } from 'element-plus'
  import { UA_FORMAT, UA_VERIFY } from '@/Initializer.js'
  import { useRouter } from 'vue-router'
  import axios from 'axios'
  const router = useRouter()

  const state = reactive({
    isNotToken: false,
    loading: false,
    formvisible: false,
    urluser: {
      loginName: decodeURI(getUrlParam('userName')),
      roleName: decodeURI(getUrlParam('roleName')),
    },
  })
  const axiosGet = (method, url, params) => {
    return new Promise((resolve, reject) => {
      axios({
        method,
        url,
        params,
      }).then((res) => {
        resolve(res.data)
      })
    })
  }
  const axiosPost = (url, data) => {
    return new Promise((resolve, reject) => {
      axios
        .post(url, data, {
          headers: {
            Authorization: data.Authorization,
            Secret: data.Secret,
            'Content-Type': 'application/json',
          },
        })
        .then((res) => {
          resolve(res.data)
        })
    })
  }
  const getUrlForeign = () => {
    // const redirectPortal = getUrlParam()?.redirectPortal || ''
    // let href = window.location.href
    // let i = href.indexOf('redirectPortal')
    // if (i < 0) return null
    // let str = href.slice(i)
    // if (!str) {
    //   state.isNotToken = true
    //   state.loading = false
    //   return
    // }
    // let arr = str.split('=')
    // const foreignUrl = !arr.length ? arr[1] : 'http://192.168.10.82:50000/#/login'
    // const foreignToken = getUrlParam('tokenId')
    // const ourUrl = window.location.href //当前页面地址
    // const res = foreignUrl + '?client=' + foreignToken + '&redirectUrl=' + ourUrl
    return httpSSO.URLSSO + '#/login'
  }

  const getUserRights = () => {
    state.loading = true
    const foreignToken = getUrlParam('tokenId')
    if (!foreignToken) {
      //获取第三方传的token失败
      state.isNotToken = true
      state.loading = false
      redirectPortalFn()
      return
    }
    const url = httpSSO.URLSSOAPI + 'portal/sso/getClientTick?tokenId=' + foreignToken
    axiosGet('get', url).then((res) => {
      if (res.code == 200) {
        const urlName = `${httpSSO.URLSSOAPI}portal/portal/esb/syncGetUser`
        axiosPost(urlName, {
          Authorization: res.data,
          Secret: 'JYJ5Qv2WF4lA6jPl5GKuAG21',
        }).then((result) => {
          if (result.code == '200') {
            storage.SET_TOKEN(res.data)
            verify(res.data, result.data || {})
            storage.SET_ForeignLOGON({
              foreignToken,
              foreignUrl: getUrlForeign(),
            })
            // console.log(storage.GET_ForeignLOGON(), 'mmmammaam')
          } else {
            redirectPortalFn()
          }
        })
      }
    })
  }
  // 获取登录信息
  const getInfo = () => {
    return
    const url = APP_GLOBAL.API['BASE']['before-role-list-query']
    const params = {}
    http.requestJSON('get', url, params).then((res: any) => {
      if (res.code === 'KZ0000') {
      }
    })
  }

  // 查询失败，回跳三方系统
  const redirectPortalFn = () => {
    ElMessageBox.confirm('跳转异常，是否返回门户', '提示', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action == 'confirm') {
          if (getUrlForeign()) window.location.href = getUrlForeign()
          storage.SET_ForeignLOGON({}) //置空
        } else {
          state.isNotToken = true
          state.loading = false
        }
      },
    })
  }
  getUserRights()

  const verify = (Authorization: any, res) => {
    UA_VERIFY(null, null, null, {
      roleCode: res.systemKey,
      empCode: res.clientUserName,
    })
      .then((data: any) => {
        if (!data) {
          redirectPortalFn()
          return
        }
        storage.SET_TOKEN(data.userToken)
        storage.SET_LOGON(UA_FORMAT(data, true))
        router.push({ name: 'index' }) // 直接登录跳转
      })
      .catch((resCode) => {
        state.isNotToken = true
        state.loading = false
      })
      .finally(() => {
        state.isNotToken = true
        state.loading = false
      })
  }
</script>-->
<script setup>
import { reactive, onMounted, ref, getCurrentInstance } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { SET_TOKEN, SET_LOGON } from '@e-hit/shared--utils'
import { UA_VERIFY, UA_FORMAT } from '../../login/login'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()
const instance = getCurrentInstance()
const _this = instance?.proxy
const state = reactive({
  LOGON: {},
  logging: false,
  loggingText: '登录中...',
})
const ssoLogin = (ticket) => {
  state.logging = true
  state.loggingText = '登录中...'
  const url = APP_GLOBAL.API['BASIS']['login']
  let params = {
    type: 2,
    ticket: ticket
  }
  _this.$http.requestJSON('post', url, params).then((response) => {
    if (response.code === 'KZ0000') {
      state.loggingText == '登录成功，正在跳转...'
      SET_TOKEN(response.data.userToken)
      state.LOGON = UA_FORMAT({ ...response.data, accId: state.accId }, true)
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
      sessionStorage.setItem('SSO_URL', route.query.ssoUrl)
      router.push({ name: 'index' })
    } else {
      ElMessageBox.alert(`登录失败,${response.message}`, '提示', {
        confirmButtonText: 'OK',
        callback: () => {
          window.location.href = route.query.ssoUrl
        },
      })
    }
    _this.$http.requestJSON('post', url, params).then((response) => {
      if (response.code === 'KZ0000') {
        state.loggingText == '登录成功，正在跳转...'
        SET_TOKEN(response.data.userToken)
        state.LOGON = UA_FORMAT({ ...response.data, accId: state.accId }, true)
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
        APP_GLOBAL.CONFIG.SSO = true
        SET_LOGON(state.LOGON)
        router.push({ name: 'index' })
      } else {
        ElMessageBox.alert(`登录失败,${response.message}`, '提示', {
          confirmButtonText: 'OK',
          callback: () => {
            window.location.href = APP_GLOBAL.CONFIG.SSO_URL
          },
        })
      }
    })
  })
}
onMounted(() => {
  // 获取  路由参数 //voucher
  const ticket = route.query.voucher
  ssoLogin(ticket)
})
</script>
<style lang="scss" scoped>
.w-h-p100 {
  width: 100%;
  height: 100%;

  .be-logging {
    font-size: 20px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    width: 130px;
    height: 50px;
    line-height: 50px;
  }
}
</style>
