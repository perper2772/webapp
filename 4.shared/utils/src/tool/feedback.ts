import { ElMessageBox, ElMessage, ElNotification } from 'element-plus'

export const message = function (msg: any, type?: any) {
  ElMessage({
    showClose: true,
    message: msg || '消息',
    type: type || 'success',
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
