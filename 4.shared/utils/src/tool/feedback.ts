import { ElMessageBox, ElMessage, ElNotification } from 'element-plus'

export const message = function (msg: any, type?: any = 'success') {
  // 成功时默认显示3秒，失败时手动关闭
  const duration = type === 'success' ? 3000 : 0
  ElMessage({
    showClose: true,
    message: msg || '消息',
    type: type,
    duration,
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
