<template>
  <div class="message-record">
    <!-- 系统消息徽章，点击弹出系统消息弹窗 -->
    <el-tooltip content="系统消息" :hide-after="0">
      <v-icon value="main-iconfont#icon-gonggao" size="18px" @click="isSystemVisible = true" class="system" color="#fff" />
    </el-tooltip>
    <!-- 业务消息徽章，点击弹出业务消息弹窗 -->
    <el-tooltip content="业务消息" :hide-after="0">
      <el-badge :value="businessMessageNum" class="business" @click="isBusinessVisible = true">
        <v-icon value="main-iconfont#icon-xiaoxi" size="18px" color="#fff" />
      </el-badge>
    </el-tooltip>
    <!-- 业务消息弹窗组件 -->
    <BusinessMessage v-model="isBusinessVisible" v-if="isBusinessVisible" />
    <!-- 系统消息弹窗组件 -->
    <NotificationMessage v-model="isSystemVisible" v-if="isSystemVisible" />
  </div>
</template>

<script setup lang="ts">
  import { ref, computed, onMounted, onUnmounted } from 'vue'
  import { BusinessMessage, NotificationMessage } from '@e-hit/internal--i-messsage'
  import { useWebSocketStore } from '@e-hit/internal--i-messsage'

  const webSocketStore = useWebSocketStore()

  // 系统消息弹窗显示
  const isSystemVisible = ref<boolean>(false)
  // 业务消息弹窗显示
  const isBusinessVisible = ref<boolean>(false)
  // 业务消息数量
  const businessMessageNum = computed<number>(() => webSocketStore.businessNum)

  onMounted(() => {})

  //组件销毁移除
  onUnmounted(() => {})
</script>

<style lang="scss" scoped>
  .message-record {
    display: flex;
    align-items: center;
    .v-icon {
      cursor: pointer;
      vertical-align: bottom;
    }
    .system {
      margin-right: 15px;
    }
    .business {
      margin-right: 10px;
    }
  }
  :deep {
    .el-form-item {
      width: initial;
    }
    .el-badge__content {
      font-size: 10px;
      height: 16px;
      padding: 0 4px;
    }
  }
</style>
