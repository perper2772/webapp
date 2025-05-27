<!--
 * @Author: fangxia
 * @Description: 右侧消息详情
-->
<template>
  <div class="left-container" v-if="props.selectedItem">
    <div class="msg-title">
      <div class="title"
        >消息标题：<span>{{ props.selectedItem.title }}</span></div
      >
      <div class="content">
        <span
          >发件人: <span>{{ props.selectedItem.sendByDeptName }}</span> <span>{{ props.selectedItem.sendByName }}</span></span
        >
        <span class="time">时间: {{ props.selectedItem.sendTime }}</span>
      </div>
    </div>
    <div class="msg-content"> {{ props.selectedItem.content }} </div>
  </div>
</template>
<script setup lang="ts">
  import { reactive, computed, Ref, ref, watch } from 'vue'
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
</script>
<style scoped lang="scss">
  .left-container {
    display: flex;
    flex-direction: column;
    flex: 1;
    height: 100%;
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
      flex: 1;
      overflow-y: auto;
      line-height: 1.5em;
      word-wrap: break-word;
      word-break: break-all;
      padding: 10px;
    }
  }
</style>
