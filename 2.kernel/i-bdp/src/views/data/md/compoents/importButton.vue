<template>
  <!-- 导入 -->
  <el-upload
    ref="uploadRef"
    class="upload-demo"
    action
    :multiple="false"
    :disabled="disabled"
    v-model:file-list="state.fileList"
    :accept="accept"
    :show-file-list="false"
    :before-upload="beforeUpload"
    :http-request="httpRequest"
  >
    <el-button type="primary" :loading="state.loading" :link="link" :icon="icon" :title="title">{{ name }}</el-button>
  </el-upload>
</template>

<script setup>
  import { reactive, ref, getCurrentInstance, watch, computed } from 'vue'
  import { ElMessage } from 'element-plus'
  const { proxy } = getCurrentInstance()
  const emit = defineEmits()

  const props = defineProps({
    params: {
      type: Object,
      default: () => {},
    },
    url: {
      type: String,
    },
    //上传最大大小限制 MB
    maxSize: {
      type: Number,
      default: 2,
    },
    //是否禁用
    disabled: {
      type: Boolean,
      default: false,
    },
    //文件格式
    accept: {
      type: String,
      default: '.xls,.xlsx',
    },
    name: {
      type: String,
      default: '导入文件',
    },
    link: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: '',
    },
    icon: {
      type: String,
      default: '',
    },
  })

  const state = reactive({
    loading: false,
    fileList: [],
  })

  //上传文件之前
  function beforeUpload(file) {
    let isMaxSize = file.size / 1024 / 1024 < props.maxSize
    if (!isMaxSize) {
      ElMessage({ message: `文件大小限制为 ${props.maxSize} MB！`, type: 'error', duration: 5000 })
    }
    return isMaxSize
  }

  //文件上传请求
  function httpRequest(params) {
    state.loading = true
    let formData = new FormData()
    formData.append('file', params.file)
    for (let k in props.params) {
      formData.append(k, props.params[k])
    }
    const url = props.url.startsWith('http') ? props.url : APP_GLOBAL.CONFIG.BASE_URL + props.url
    proxy.$http
      .requestJSON('post', url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
      .then((res) => {
        let data = res.data
        if (data) {
          ElMessage({ message: '导入成功', type: 'success' })
          state.fileList = []
          emit('successCallBack')
        }
      })
      .finally(() => {
        state.loading = false
      })
  }
</script>

<style lang="scss" scoped></style>
