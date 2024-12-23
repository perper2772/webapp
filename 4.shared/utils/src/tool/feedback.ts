import { ElMessageBox, ElMessage, ElNotification } from 'element-plus'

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

export const message = function (msg: String, type: String = MessageType.success) {
  // 成功时默认显示3秒，失败时手动关闭
  const duration = type === MessageType.success ? 3000 : 0

  if (type === MessageType.success || type === MessageType.info) {
    ElMessage({
      type: type,
      dangerouslyUseHTMLString: true,
      customClass: 'tip-message-box',
      message: `${msg}`,
    })
  } else {
    ElMessage({
      showClose: true,
      dangerouslyUseHTMLString: true,
      type: type,
      duration,
      customClass: 'tip-message-box',
      grouping: true, // 防止重复提示
      message: `<div>
                  <div class="err-msg-header">提示</div>
                  <div>${msg}</div>
                </div>`,
    })
  }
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
