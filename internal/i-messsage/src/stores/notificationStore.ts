// src/stores/notificationStore.ts
import { defineStore } from 'pinia'

interface AddNotificationParams {
  title: string
  content: string
  messageType: 'BUSINESS' | 'NOTICE' | 'SYSTEM'
  tipTime?: number
  link?: string
  key?: string // 用于防止重复通知
}
const defaultDuration = 3000 // 默认 3 秒
interface NotificationItem extends AddNotificationParams {
  id: number
  timestamp: number
}

export const useNotificationStore = defineStore('notifications', {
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
        tipTime: notification.tipTime !== undefined ? notification.tipTime * 1000 : defaultDuration, // 如果没有传 tipTime
      })
    },
    removeNotification(id: number) {
      this.notifications = this.notifications.filter((n) => n.id !== id)
    },
    cleanupExpired() {
      const now = Date.now()
      this.notifications = this.notifications.filter((n) => !n.tipTime || now - n.timestamp < n.tipTime)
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
