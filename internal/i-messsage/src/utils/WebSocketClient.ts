// src/utils/WebSocketClient.ts

type MessageCallback = (data: any) => void

class WebSocketClient {
  private url: string
  private protocols: string | string[] | undefined
  private socket: WebSocket | null = null
  private messageCallbacks: MessageCallback[] = []
  private reconnectAttempts = 0 // 重连尝试次数
  private maxReconnectAttempts = 5 // 最大重连尝试次数
  private reconnectInterval = 3000 // ms,  重连间隔
  private heartbeatInterval: number | null = null // 心跳间隔
  private heartbeatTimeout: number | null = null // 心跳超时时间
  private heartbeatDelay = 30000 // ms,默认30秒发一次心跳

  constructor(url: string, protocols?: string | string[]) {
    const wsServer = url.split('//')[1]
    const wsProtocol = url.split('//')[0] === 'https:' ? 'wss://' : 'ws://'
    this.url = `${wsProtocol}${wsServer}`
    this.protocols = protocols
  }

  public connect(): void {
    if (this.socket && this.socket.readyState !== WebSocket.CLOSED) {
      console.warn('WebSocket is already connected.')
      return
    }

    this.socket = new WebSocket(this.url, this.protocols)

    this.socket.onopen = () => {
      console.log('WebSocket connected')
      this.reconnectAttempts = 0 // 重置重连次数
      this.startHeartbeat()
    }

    this.socket.onmessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data)
        this.messageCallbacks.forEach((cb) => cb(data))

        // 如果是服务端返回的 pong 消息，清除超时计时器
        if (data.type === 'pong') {
          this.clearHeartbeatTimeout()
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error)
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

  public onMessage(callback: MessageCallback): void {
    this.messageCallbacks.push(callback)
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
    this.stopHeartbeat() // 避免重复启动

    this.heartbeatInterval = window.setInterval(() => {
      this.sendMessage({ type: 'ping' })
      // 设置超时检查 pong 是否回来
      this.startHeartbeatTimeout()
    }, this.heartbeatDelay)
  }

  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval)
      this.heartbeatInterval = null
    }
    this.clearHeartbeatTimeout()
  }

  private startHeartbeatTimeout(): void {
    this.clearHeartbeatTimeout()
    this.heartbeatTimeout = window.setTimeout(() => {
      console.warn('Heartbeat timeout, reconnecting...')
      this.socket?.close() // 触发重连
    }, this.heartbeatDelay * 2) // 等待两倍时间仍未收到 pong 就断开
  }

  private clearHeartbeatTimeout(): void {
    if (this.heartbeatTimeout) {
      clearTimeout(this.heartbeatTimeout)
      this.heartbeatTimeout = null
    }
  }
}

export default WebSocketClient
