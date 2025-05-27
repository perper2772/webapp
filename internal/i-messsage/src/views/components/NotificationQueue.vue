<template>
  <div class="notification-container">
    <transition-group name="slide" tag="div">
      <div
        v-for="item in notifications"
        :key="item.id"
        class="notification"
        :class="`type-${item.messageType}`"
        @click="handleClick(item)"
      >
        <strong>{{ item.title }}</strong>
        <p>{{ item.content }}</p>
      </div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, computed } from 'vue'
  import useNotificationStore from '../../stores/notificationStore'
  const store = useNotificationStore()
  const notifications = computed(() => store.notifications)
  console.log(notifications.value)
  const handleClick = (item: any) => {
    // if (item.link) {
    //   router.push(item.link)
    // }
    store.removeNotification(item.id)
  }

  onMounted(() => {
    store.startAutoCleanup()
  })

  onUnmounted(() => {
    store.stopAutoCleanup()
  })
</script>

<style scoped>
  .notification-container {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 9999;
    max-width: 300px;
  }

  .notification {
    background-color: #fff;
    border-left: 5px solid #42b883;
    padding: 15px 20px;
    margin-bottom: 10px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    opacity: 0.95;
    transition: transform 0.3s ease;
  }

  .notification:hover {
    transform: translateX(-5px);
  }

  .notification.type-BUSINESS {
    border-color: #e74c3c;
  }
  .notification.type-NOTICE {
    border-color: #f39c12;
  }
  .notification.type-SYSTEM {
    border-color: #3498db;
  }

  .slide-enter-active,
  .slide-leave-active {
    transition: all 0.3s ease;
  }
  .slide-enter-from,
  .slide-leave-to {
    transform: translateY(20px);
    opacity: 0;
  }
</style>
