/*
 * @Author: actor
 * @Date: 2025-04-27 17:03:31
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-10-30 15:17:18
 * @FilePath: \wos-web\2.kernel\i-context\src\utils\eventBus.ts
 * @Description: 事件总线； 用于在应用程序中进行事件的发布和订阅
 */
class EventBus {
  private events: Record<string, Array<(...args: any[]) => void>> = {}

  // 监听事件
  on(eventName: string, callback: (...args: any[]) => void) {
    if (!this.events[eventName]) {
      this.events[eventName] = []
    }
    this.events[eventName].push(callback)
  }

  // 触发事件
  emit(eventName: string, ...args: any[]) {
    if (this.events[eventName]) {
      this.events[eventName].forEach(callback => callback(...args))
    }
  }

  // 移除事件监听
  off(eventName: string, callback?: (...args: any[]) => void) {
    if (this.events[eventName]) {
      if (callback) {
        // 移除特定的回调
        this.events[eventName] = this.events[eventName].filter(cb => cb !== callback)
      } else {
        // 移除所有回调
        delete this.events[eventName]
      }
    }
  }
}

export default new EventBus()