<!--
 * @Author: fangxia
 * @Description: 右侧消息详情
-->
<template>
  <div class="left-container">
    <div class="msg-adm">
      <div class="msg-adm-content">
        <PatientInfo :patientInfo="patientInfo" />
      </div>
    </div>
    <div class="msg-title">
      <div class="title"
        >消息标题：<span>{{ '消息' }}</span></div
      >
      <div class="content">
        <span
          >发件人: <span>{{ '病理科' }}</span> <span>{{ '宫瑞红' }}</span></span
        >
        <span class="time">时间: {{ '2024年03月22日 08:50' }}</span>
      </div>
    </div>
    <div class="msg-content"> 13 滕海云 内分泌科护理单元 恶性病变 </div>
    <div class="msg-footer">
      <el-button type="primary" @click="toRead">已阅读</el-button>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { reactive, computed, Ref, ref, watch } from 'vue'
  import PatientInfo from './PatientInfo.vue'
  const props: any = defineProps({
    selectedItem: null,
  })
  const patientInfo: any = ref(null)
  watch(
    () => props.selectedItem,
    (newVal) => {
      if (newVal) {
        console.log('接收到新数据:', newVal)
        // 执行初始化逻辑
      }
    },
    { deep: true, immediate: true }
  )

  // 已阅读
  const toRead = (): void => {}
</script>
<style scoped lang="scss">
  .left-container {
    display: flex;
    flex-direction: column;
    flex: 1;
    .msg-adm {
      width: 100%;
      height: 69px;
      border-bottom: 1px solid #ddd;
      background-color: #f7f7f7;
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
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
      border-bottom: 1px solid #ddd;
      height: 59px;
      padding: 0 10px;
      .title {
        line-height: 30px;
        padding-top: 5px;
        span {
          font-size: 16px;
          font-weight: bold;
        }
      }
      .content {
        color: gray;
        line-height: 24px;
        .time {
          margin-left: 20px;
        }
      }
    }
    .msg-content {
      height: 386px;
      overflow-y: auto;
      border-bottom: 1px solid #ddd;
      line-height: 1.5em;
      word-wrap: break-word;
      word-break: break-all;
      padding: 10px;
    }
    .msg-footer {
      display: flex;
      margin-top: 15px;
      align-items: flex-end;
      flex-direction: column;
    }
  }
</style>
