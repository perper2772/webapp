<template>
  <h3>默认样式 </h3>
  <el-button type="success" @click="success">Success</el-button>
  <el-button type="info" @click="Info">Info</el-button>
  <el-button type="warning" @click="Warning">Warning</el-button>
  <el-button type="danger" @click="error">error</el-button>

  <h3>自定错误消息 HTML</h3>
  <el-button type="danger" @click="mannuError">自定错误消息</el-button>
</template>

<script lang="ts" setup>
  import { message } from '@e-hit/shared--utils'

  const success = () => {
    message('success')
  }

  const Info = () => {
    message('info', 'info')
  }

  const Warning = () => {
    message('warning', 'warning')
  }

  const error = () => {
    message('error', 'error')
  }

  const mannuError = () => {
    message('<div style="width: 600px; height: 60px;"> <p>1.空指针</p><p>2.当前错误原因</p></div> failture!!!', 'error')
  }
</script>
