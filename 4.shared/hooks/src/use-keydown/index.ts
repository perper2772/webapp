import { onActivated, onDeactivated, onMounted, onUnmounted } from 'vue'

// 自定义 hook，用于监听键盘按键并触发事件
export const useKeydown = (targetKey: string, callback: Function, ...args: any) => {
  const keys = targetKey.split('+')

  // 按键方法
  const handleKeyPress = (event: any) => {
    // 按下一个键时
    if (keys.length === 1 || targetKey === '+') {
      if (event.key === targetKey) {
        callback(...args)
      }
    }

    // 按下两个键时
    if (keys.length === 2) {
      // 检查是否按下了 Ctrl 键
      if (event.ctrlKey) {
        // Ctrl 键 和 'S' 键   event.key 是 点击按键
        if (keys[0].trim().toLowerCase() === 'ctrl' && event.key.toLowerCase() === keys[1].trim().toLowerCase()) {
          event.preventDefault() // 阻止默认的保存行为
          callback(...args)
        }
      }

      // 按下 Shift
      if (event.shiftKey) {
        if (keys[0].trim().toLowerCase() === 'shift' && event.key.toLowerCase() === keys[1].trim().toLowerCase()) {
          event.preventDefault() // 阻止默认的保存行为
          callback(...args)
        }
      }

      // 按下 Alt
      if (event.altKey) {
        if (keys[0].trim().toLowerCase() === 'alt' && event.key.toLowerCase() === keys[1].trim().toLowerCase()) {
          event.preventDefault() // 阻止默认的保存行为
          callback(...args)
        }
      }
    }
  }

  // 方法初始化
  onMounted(() => {
    window.addEventListener('keydown', handleKeyPress)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyPress)
  })

  // 方法初始化
  onActivated(() => {
    window.addEventListener('keydown', handleKeyPress)
  })

  onDeactivated(() => {
    window.removeEventListener('keydown', handleKeyPress)
  })
}
