// stores/webSocketStore.ts
import { defineStore } from 'pinia'
import WebSocketClient from '../utils/WebSocketClient'
import { useNotificationStore } from '../stores/notificationStore'
import { queryNoReadCount } from '../api/inManage'
import { GET_LOGON } from '@e-hit/shared--utils'

export const useWebSocketStore = defineStore('websocket', {
  state: () => ({
    client: null as WebSocketClient | null,
    businessNum: 0,
  }),
  actions: {
    /**
     * 建立 WebSocket 连接，并设置消息回调
     * @param url WebSocket 服务地址
     */
    connect(url?: string) {
      this.$reset()
      this.updateMessageNum()
      this.client = new WebSocketClient(url)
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
    /**
     * 断开 WebSocket 连接并重置状态
     */
    disconnect() {
      if (this.client) {
        this.client?.disconnect()
        this.$reset()
      }
    },
    /**
     * 更新未读业务消息数量
     */
    updateMessageNum() {
      queryNoReadCount({ receiveUserId: GET_LOGON()['EMP.ID'] }).then((res: any) => {
        this.businessNum = res.data || 0
      })
    },
  },
  // 添加持久化配置
  persist: {
    enabled: true,
    strategies: [
      {
        storage: sessionStorage,
      },
    ],
  },
})
