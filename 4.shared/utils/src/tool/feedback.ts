import { ElMessageBox, ElMessage, ElNotification } from 'element-plus'
import { VMessage } from '../../../modules/src/message'
import { VBox } from '../../../modules/src/v-box'
import { useGlobalStore } from '@e-hit/shared--stores'

export enum MessageType {
  success = 'success',
  warning = 'warning',
  info = 'info',
  error = 'error',
}

interface MessageParams {
  msg: any
  type?: MessageType
}

export const message = function (msg: String | Object, type: String = MessageType.success, errorInfo: any = {}) {
  // 成功时默认显示3秒，失败时手动关闭
  const duration = type === MessageType.success ? 3000 : 0

  if (typeof msg === 'object') {
    return ElMessage(msg)
  }

  if (type === MessageType.success || type === MessageType.info) {
    return ElMessage({
      type: type,
      dangerouslyUseHTMLString: true,
      message: `${msg}`,
    })
  } else {
    if (errorInfo === false) {
      return ElMessage({
        dangerouslyUseHTMLString: true,
        type: type,
        duration,
        icon: '',
        message: `${msg}`,
      })
    }

    const globStore = useGlobalStore()
    globStore.ADDMSGINFO({ msg: msg, info: errorInfo })

    return VMessage({
      showClose: true,
      dangerouslyUseHTMLString: true,
      type: type,
      duration,
      grouping: true, // 防止重复提示
      icon: '',
      message: `${msg}`,
      messageList: globStore.GETMSGINFO(),
      customClass: 'v-message-pop',
      onClearMsg: () => {
        globStore.CLEARMSGINFO() // 清空消息列表
      },
    })
  }
}

export const createBox = function (text: string) {
  return VBox({
    showClose: true,
    dangerouslyUseHTMLString: true,
    type: 'type',
    grouping: true, // 防止重复提示
    icon: '',
    message: `{msg}`,
    customClass: 'v-message-pop',
  })
}

export const confirm = function (text: string) {
  return ElMessageBox.confirm(text, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
}

export const notify = function (msg, type) {
  ElNotification({
    title: '提示',
    message: msg || '消息',
    type: type || 'success',
  })
}
