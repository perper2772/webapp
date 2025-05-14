// src/stores/notificationStore.ts
import { defineStore } from 'pinia'

interface AddNotificationParams {
  title: string
  content: string
  messageType: 'BUSINESS' | 'NOTICE' | 'SYSTEM'
  duration?: number
  link?: string
  key?: string // 用于防止重复通知
}

interface NotificationItem extends AddNotificationParams {
  id: number
  timestamp: number
}

export default defineStore('notifications', {
  state: () => ({
    notifications: [] as NotificationItem[],
    nextId: 1,
    autoCleanupInterval: null as number | null,
  }),
  actions: {
    addNotification(notification: AddNotificationParams) {
      if (notification.key && this.notifications.some((n) => n.key === notification.key)) {
        return
      }
      const now = Date.now()
      this.notifications.push({
        ...notification,
        id: this.nextId++,
        timestamp: now,
      })
    },
    removeNotification(id: number) {
      this.notifications = this.notifications.filter((n) => n.id !== id)
    },
    cleanupExpired() {
      const now = Date.now()
      this.notifications = this.notifications.filter((n) => !n.duration || now - n.timestamp < n.duration)
    },
    clearAll() {
      this.notifications = []
    },
    // notificationStore.ts
    startAutoCleanup(interval = 1000) {
      if (this.autoCleanupInterval) return
      this.autoCleanupInterval = window.setInterval(() => {
        this.cleanupExpired()
      }, interval)
    },
    stopAutoCleanup() {
      if (this.autoCleanupInterval) {
        clearInterval(this.autoCleanupInterval)
        this.autoCleanupInterval = null
      }
    },
  },
})
