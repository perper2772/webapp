import { func } from '@e-hit/shared--utils'
import { APP_GLOBAL } from '@e-hit/shared--constants'
import { useWebSocketStore } from '../stores/webSocketStore'

/**
 * 通知回调类型
 */
type NotificationCallback = (
  title: string,
  content: string,
  tipTime?: number,
  link?: string,
  messageType?: 'BUSINESS' | 'NOTICE' | 'SYSTEM', // 消息类型
  businessType?: string // 业务类型
) => void

/**
 * WebSocket 客户端封装
 */
class WebSocketClient {
  private url: string
  private socket: WebSocket | null = null
  private reconnectAttempts = 0 // 当前重连次数
  private maxReconnectAttempts = 5 // 最大重连次数
  private reconnectInterval = 3000 // 重连间隔(ms)
  private heartbeatInterval: number | null = null // 心跳定时器ID
  private heartbeatTimeout: number | null = null // 心跳超时定时器ID
  private heartbeatDelay = 30000 // 心跳间隔(ms)
  private notificationCallback: NotificationCallback | null = null // 通知回调

  private heartbeatFailCount = 0 // 心跳失败次数
  private maxHeartbeatFails = 3 // 最大心跳失败次数

  /**
   * 解析 WebSocket URL，拼接用户和组织参数
   * @param url 可选自定义URL
   * @returns 完整的 WebSocket 连接地址
   */
  private parseUrl(url?: string): string {
    const rawBase = url || APP_GLOBAL.CONFIG.WEB_SOCKET_URL
    if (!rawBase) return ''
    const parsed = new URL(rawBase)
    const empId = func.GET_LOGON()?.['EMP.ID'] || 'unknown_user'
    const orgId = func.GET_LOGON()?.['ORG.ID'] || 'unknown_org'
    const protocol = parsed.protocol === 'https:' ? 'wss://' : 'ws://'
    return `${protocol}${parsed.host}${parsed.pathname}?userId=${empId}&orgId=${orgId}`
  }

  /**
   * 构造函数
   * @param url 可选自定义URL
   */
  constructor(url?: string) {
    this.url = this.parseUrl(url)
  }

  /**
   * 设置通知处理回调
   * @param callback 通知回调函数
   */
  public setNotificationHandler(callback: NotificationCallback): void {
    this.notificationCallback = callback
  }

  /**
   * 处理 WebSocket 消息
   * @param data 消息体
   */
  private handleWebSocketMessage(data: any): void {
    if (data.messageType && ['BUSINESS', 'NOTICE', 'SYSTEM'].includes(data.messageType)) {
      this.notificationCallback?.(
        data.title || '新消息',
        data.content || '您有一条新通知',
        data.tipTime || 3000,
        data.link || undefined,
        data.messageType
      )
      // 更新业务消息数量
      useWebSocketStore().updateMessageNum()
    } else {
      console.log('收到未知类型 WebSocket 消息:', data)
    }
  }

  /**
   * 建立 WebSocket 连接
   */
  public connect(): void {
    if (this.socket && this.socket.readyState !== WebSocket.CLOSED) {
      return
    }
    this.socket = new WebSocket(this.url)
    this.socket.onopen = (): void => {
      this.clearHeartbeatTimeout()
      this.startHeartbeat()
      this.reconnectAttempts = 0 // 重置重连次数
    }
    this.socket.onmessage = (event: MessageEvent): void => {
      try {
        const data = JSON.parse(event.data)
        this.handleWebSocketMessage(data)
      } catch (err) {
        console.error('WebSocket 消息解析错误:', err)
      }
    }
    this.socket.onclose = (event: CloseEvent): void => {
      this.handleReconnect()
    }
    this.socket.onerror = (error: Event): void => {
      this.startHeartbeatTimeout()
    }
  }

  /**
   * 发送消息
   * @param message 消息体
   */
  public sendMessage(message: unknown): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message))
    } else {
      console.warn('WebSocket 未连接，消息未发送:', message)
    }
  }

  /**
   * 主动断开连接
   */
  public disconnect(): void {
    this.stopHeartbeat()
    this.clearHeartbeatTimeout()
    if (this.socket) {
      this.socket.close()
      this.socket = null
    }
  }

  /**
   * 处理重连逻辑
   */
  private handleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      setTimeout(() => {
        console.log(`正在重连... 尝试次数 ${this.reconnectAttempts + 1}`)
        this.reconnectAttempts++
        this.connect()
      }, this.reconnectInterval)
    } else {
      console.warn('已达到最大重连次数。')
    }
  }

  /**
   * 启动心跳
   */
  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send('heartBeat')
      }
    }, this.heartbeatDelay)
  }

  /**
   * 停止心跳
   */
  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval)
      this.heartbeatInterval = null
    }
    this.clearHeartbeatTimeout()
  }

  /**
   * 启动心跳超时检测
   */
  private startHeartbeatTimeout(): void {
    this.stopHeartbeat()
    this.heartbeatTimeout = setTimeout(() => {
      this.heartbeatFailCount++
      if (this.heartbeatFailCount >= this.maxHeartbeatFails) {
        console.warn('心跳失败次数过多，停止重连')
        this.heartbeatFailCount = 0
        this.clearHeartbeatTimeout()
      } else {
        console.warn(`心跳失败 #${this.heartbeatFailCount}，重试中...`)
      }
    }, this.heartbeatDelay * 2)
  }

  /**
   * 清除心跳超时定时器
   */
  private clearHeartbeatTimeout(): void {
    if (this.heartbeatTimeout !== null) {
      clearTimeout(this.heartbeatTimeout)
      this.heartbeatTimeout = null
    }
  }
}

export default WebSocketClient
