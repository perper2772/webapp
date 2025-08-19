// src/utils/WebSocketClient.ts
import { func } from '@e-hit/shared--utils'
import { APP_GLOBAL } from '@e-hit/shared--constants'
import { useWebSocketStore } from '../stores/webSocketStore'

type NotificationCallback = (
  title: string,
  content: string,
  tipTime?: number,
  link?: string,
  messageType?: 'BUSINESS' | 'NOTICE' | 'SYSTEM', // 消息类型
  businessType?: '' // 业务类型
) => void
class WebSocketClient {
  private url: string
  private socket: WebSocket | null = null
  private reconnectAttempts = 0 // 重连尝试次数
  private maxReconnectAttempts = 5 // 最大重连尝试次数
  private reconnectInterval = 3000 // ms,  重连间隔
  private heartbeatInterval: number | null = null // 心跳间隔
  private heartbeatTimeout: number | null = null // 心跳超时时间
  private heartbeatDelay = 30000 // ms,默认30秒发一次心跳

  private parseUrl(url?: string): string {
    const rawBase = url || APP_GLOBAL.CONFIG.WEB_SOCKET_URL
    if (!rawBase) return ``
    const parsed = new URL(rawBase)
    const empId = func.GET_LOGON()?.['EMP.ID'] || 'unknown_user'
    const orgId = func.GET_LOGON()?.['ORG.ID'] || 'unknown_org'
    const protocol = parsed.protocol === 'https:' ? 'wss://' : 'ws://'
    return `${protocol}${parsed.host}${parsed.pathname}?userId=${empId}&orgId=${orgId}`
  }

  constructor(url?: string) {
    this.url = this.parseUrl(url)
  }
  private notificationCallback: NotificationCallback | null = null

  public setNotificationHandler(callback: NotificationCallback) {
    this.notificationCallback = callback
  }

  private handleWebSocketMessage(data: any) {
    if (data.messageType && ['BUSINESS', 'NOTICE', 'SYSTEM'].includes(data.messageType)) {
      this.notificationCallback?.(
        data.title || '新消息',
        data.content || '您有一条新通知',
        data.tipTime || 3000,
        data.link || undefined,
        data.messageType
      )
      useWebSocketStore().updateMessageNum()
    } else {
      console.log('Received unknown WebSocket message:', data)
    }
  }

  public connect(): void {
    if (this.socket && this.socket.readyState !== WebSocket.CLOSED) {
      console.warn('WebSocket is already connected.')
      return
    }
    this.socket = new WebSocket(this.url)
    this.socket.onopen = () => {
      console.log('WebSocket connected')
      this.reconnectAttempts = 0 // 重置重连次数
      this.startHeartbeat()
    }
    this.socket.onmessage = (event: MessageEvent) => {
      try {
        console.log(JSON.parse(event.data))
        const data: NotificationCallback = JSON.parse(event.data)
        // 右下角提示框
        this.handleWebSocketMessage(data)
      } catch (err) {
        console.error('WebSocket message parse error:', err)
      }
    }

    this.socket.onclose = (event) => {
      console.log(`WebSocket closed: ${event.reason}`)
      this.stopHeartbeat()
      this.handleReconnect()
    }

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error)
      this.socket?.close() // 主动关闭连接以触发 onclose 和重连
    }
  }

  public sendMessage(message: any): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message))
    } else {
      console.warn('WebSocket not open. Message not sent:', message)
    }
  }

  public disconnect(): void {
    this.stopHeartbeat()
    if (this.socket) {
      this.socket.close()
      this.socket = null
    }
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      setTimeout(() => {
        console.log(`Reconnecting... Attempt ${this.reconnectAttempts + 1}`)
        this.reconnectAttempts++
        this.connect()
      }, this.reconnectInterval)
    } else {
      console.warn('Maximum reconnect attempts reached.')
    }
  }

  private startHeartbeat(): void {
    this.stopHeartbeat()
    // 不再主动发送 ping 消息
    this.heartbeatInterval = window.setInterval(() => {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        // 只打印日志，不发送 ping，依赖原生 WebSocket 的 ping/pong
        console.log('Heartbeat tick...')
        // 只有当前连接有效才启动 timeout
        this.clearHeartbeatTimeout()
        this.startHeartbeatTimeout()
      }
    }, this.heartbeatDelay)
  }

  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval)
      this.heartbeatInterval = null
    }
    this.clearHeartbeatTimeout()
  }

  private heartbeatFailCount = 0 // 心跳失败次数
  private maxHeartbeatFails = 3 // 最大心跳失败次数

  private startHeartbeatTimeout(): void {
    this.clearHeartbeatTimeout()
    this.heartbeatTimeout = window.setTimeout(() => {
      this.heartbeatFailCount++
      if (this.heartbeatFailCount >= this.maxHeartbeatFails) {
        console.warn('Too many heartbeat failures, reconnecting...')
        this.heartbeatFailCount = 0
        this.socket?.close()
      } else {
        console.warn(`Heartbeat failed #${this.heartbeatFailCount}, retrying...`)
      }
    }, this.heartbeatDelay * 2)
  }

  private clearHeartbeatTimeout(): void {
    if (this.heartbeatTimeout !== null) {
      clearTimeout(this.heartbeatTimeout)
      this.heartbeatTimeout = null
    }
  }
}

export default WebSocketClient
