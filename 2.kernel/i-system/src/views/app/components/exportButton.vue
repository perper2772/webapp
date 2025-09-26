<template>
  <!-- 导出 -->
  <el-button type="primary" @click="exportFun" :loading="state.loading" :disabled="!total > 0">{{ name }}</el-button>
</template>

<script setup>
  import { reactive, getCurrentInstance, ref } from 'vue'
  const { proxy } = getCurrentInstance()
  const props = defineProps({
    //导出参数
    params: {
      type: Object,
      default: () => {},
    },
    method: {
      type: String,
      default: 'get',
    },
    //导出接口
    url: {
      type: String,
    },
    name: {
      type: String,
      default: '导出',
    },
    total: {
      type: Number,
      default: 0,
    },
  })

  const state = reactive({
    loading: false,
  })
  function exportFun() {
    state.loading = true
    const url = props.url.startsWith('http') ? props.url : APP_GLOBAL.CONFIG.BASE_URL + props.url
    proxy.$http
      .requestJSON(props.method, url, props.params, { responseType: 'blob', autoResponse: (res) => {
         if (res) {
          const blobUrl = window.URL.createObjectURL(res.data)
          const domA = document.createElement('a')
          domA.style.display = 'none'
          domA.href = blobUrl
          const temp = res.headers['content-disposition'].split('filename=')[1]
          const fileName = decodeURIComponent(temp)
          domA.setAttribute('download', fileName)

          document.body.appendChild(domA)
          domA.click()
          document.body.removeChild(domA)
          window.URL.revokeObjectURL(blobUrl)
        }
      } })
      .finally(() => {
        state.loading = false
      })
  }
  defineExpose({
    exportFun,
  })
</script>

<style lang="scss" scoped></style>
