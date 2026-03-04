<!--
 * @Author: fangxia
 * @Description: 右侧消息详情
-->
<template>
  <div class="detail-container">
    <div class="msg-adm">
      <div class="msg-adm-content">
        <PatientInfo :detailData="detailData" />
      </div>
    </div>
    <div class="msg-title">
      <div class="title">
        消息标题：<span>{{ detailData.messageTitle }}</span>
      </div>
      <div class="content">
        <span>
          发件人: <span>{{ detailData.sendDeptName }}</span>
          <span>{{ detailData.sendUserName }}</span>
        </span>
        <span class="time">时间: {{ detailData.createTime }}</span>
      </div>
    </div>
    <div class="msg-content"> {{ detailData.messageContent }}</div>
    <div class="msg-footer" v-if="!detailData.readStatus && detailData.linkAddress">
      <el-button type="primary" v-if="!detailData.readStatus" @click="onRead(true)">已阅读</el-button>
      <el-button type="primary" v-if="detailData.linkAddress" @click="toDeal">去处理</el-button>
    </div>
  </div>
</template>
<script setup lang="ts">
  import PatientInfo from './PatientInfo.vue'
  import { updateBatchReadStatus } from '../../../api/inManage'
  import { routeJump } from '@e-hit/kernel--i-context'
  import { ElMessage } from 'element-plus'

  interface DetailData {
    id: string | number
    messageTitle?: string
    sendDeptName?: string
    sendUserName?: string
    createTime?: string
    messageContent?: string
    readStatus?: boolean
    linkAddress?: string
    patientName?: string
  }

  /**
   * 组件 props 类型标注
   */
  const props = defineProps<{
    detailData: DetailData
  }>()

  // 提取地址和跳转参数
  function parseString(input: any) {
    const [pathPart, queryPart] = input.split('/')
    const query: any = {}
    if (queryPart) {
      for (const param of new URLSearchParams(queryPart)) {
        const [key, value] = param
        query[key] = value
      }
    }
    return {
      path: pathPart,
      query,
    }
  }
  // 阅读
  const onRead = (flag?: Boolean) => {
    updateBatchReadStatus({
      ids: [props.detailData.id],
    }).then((res: any): void => {
      let data = res.data
      if (data) {
        if (flag) {
          ElMessage({ message: `操作成功`, type: 'success' })
        }
      }
    })
  }
  // 去处理
  const toDeal = (): void => {
    //  阅读
    onRead(false)
    const result = parseString(props.detailData.linkAddress)
    console.log(result)
    routeJump(result.path, {
      pathId: props.detailData.id,
      titleName: props.detailData.patientName,
      query: result.query,
    })
  }
</script>
<style scoped lang="scss">
  .detail-container {
    display: flex;
    flex-direction: column;
    border: solid 1px #ebeef5;
    height: 100%;
    .msg-adm {
      width: 100%;
      border-bottom: 1px solid #ddd;
      background-color: #f7f7f7;
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 10px;
      .msg-adm-head {
        width: 50px;
        height: 50px;
        border-radius: 25px;
      }
      .msg-adm-content {
        flex: 1;
        height: 100%;
      }
    }
    .msg-title {
      border-bottom: 1px solid #ebeef5;
      height: 59px;
      padding: 0 10px;
      font-size: 14px;
      .title {
        line-height: 30px;
        padding-top: 5px;
        span {
          font-weight: bold;
        }
      }
      .content {
        color: gray;
        line-height: 24px;
        font-size: 13px;
        .time {
          margin-left: 20px;
        }
      }
    }
    .msg-content {
      overflow-y: auto;
      border-bottom: 1px solid #ebeef5;
      line-height: 1.5em;
      word-wrap: break-word;
      word-break: break-all;
      padding: 10px;
      font-size: 14px;
      flex: 1;
      height: 0;
      color: gray;
    }
    .msg-footer {
      display: flex;
      margin: 10px;
      justify-content: end;
    }
  }
</style>
