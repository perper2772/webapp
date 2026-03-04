<!--
 * @Author: fangxia
 * @Description: 右侧消息详情
-->
<template>
  <div class="detail-container">
    <div class="msg-title">
      <div class="title">
        消息标题：<span>{{ detailData.title }}</span>
      </div>
      <div class="content">
        <span>
          发件人: <span>{{ detailData.sendByDeptName }}</span>
          <span>{{ detailData.sendByName }}</span>
        </span>
        <span class="time">时间: {{ detailData.sendTime }}</span>
      </div>
    </div>
    <div class="msg-content"> {{ detailData.content }} </div>
  </div>
</template>
<script setup lang="ts">
  interface DetailData {
    title: string
    sendByDeptName: string
    sendByName: string
    sendTime: string
    content: string
  }

  /**
   * 组件 props 类型标注
   */
  const props = defineProps<{
    detailData: DetailData
  }>()
</script>
<style scoped lang="scss">
  .detail-container {
    display: flex;
    flex-direction: column;
    flex: 1;
    height: 100%;
    border: solid 1px #ebeef5;
    .msg-title {
      border-bottom: 1px solid #ebeef5;
      height: 59px;
      padding: 0 10px;
      font-size: 14px;
      overflow: hidden;
      .title {
        color: gray;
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
      flex: 1;
      overflow-y: auto;
      line-height: 1.5em;
      word-wrap: break-word;
      word-break: break-all;
      padding: 10px;
      font-size: 14px;
      color: gray;
    }
  }
</style>
