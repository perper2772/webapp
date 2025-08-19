// stores/webSocketStore.ts
import { defineStore } from 'pinia'
import WebSocketClient from '../utils/WebSocketClient'
import useNotificationStore from '../stores/notificationStore'
export default defineStore('websocket', {
  state: () => ({
    client: null as WebSocketClient | null,
    isConnected: false,
    businessNum: 0,
  }),
  actions: {
    connect(url?: string) {
      // 防止重复连接
      if (this.client) {
        console.warn('WebSocket already connected.')
        return
      }
      this.disconnect() // 先断开旧连接
      this.client = new WebSocketClient(url)
      this.isConnected = true
      // 设置消息回调
      this.client.setNotificationHandler((title, content, tipTime, link, messageType) => {
        useNotificationStore().addNotification({
          title,
          content,
          tipTime,
          link,
          messageType: messageType || 'SYSTEM',
          key: `${messageType}-${content}`,
        })
      })
      this.client.connect()
    },
    disconnect() {
      if (this.client) {
        this.client?.disconnect()
        this.client = null
        this.isConnected = false
      }
    },
    // 更新业务消息数量
    updateMessageNum(num: number) {
      this.businessNum = num
    },
  }
})
