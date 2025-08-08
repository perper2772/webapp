<template>
  <div style="width: 100%; height: 100%" v-loading="state.loading" element-loading-text="加载中"> </div>
</template>
<script lang="ts" setup>
  import { useRoute, useRouter } from 'vue-router'
  import { http, message, SET_LOGON, SET_TOKEN } from '@e-hit/shared--utils'
  import { UA_FORMAT } from '../../views/login/login'
  import { initApp } from '../../views/index'
  import { generateRoute } from '../generate'
  import { reactive } from 'vue'

  const router = useRouter()
  const route = useRoute()

  const state = reactive({
    loading: true,
  })

  const getInfoByToken = (token: string) => {
    // 获取查询参数对象

    SET_TOKEN(token)
    const url = window.APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/getLoginUserInfo'
    http
      .requestJSON('post', url, {})
      .then((response) => {
        if (response.data) {
          SET_TOKEN(response.data.userToken)
          SET_LOGON(UA_FORMAT(response.data, true))
          initApp().then((res) => {
            jumpPage()
          })
        } else {
          message(response.message, 'error')
        }
      })
      .finally(() => {
        state.loading = false
      })
  }

  if (route.query.token) {
    getInfoByToken(route.query.token as string)

    // 是否只展示内容区域
    if (route.query.system) {
      window.sessionStorage.setItem('isSystem', 'true')
    }
  }

  function jumpPage() {
    const query = { ...route.query }
    delete query.token
    delete query.system
    delete query.menuCode

    generateRoute(route.query.menuCode, query, true, router)
  }
</script>
