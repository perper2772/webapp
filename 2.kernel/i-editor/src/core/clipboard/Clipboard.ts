import Editor from '../Editor'
import { ElMessage } from 'element-plus'

export class Clipboard {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 复制当前选中的文本
   */
  public copy() {
    // 兼容旧浏览器、不安全域名
    const textArea = document.createElement('textarea')
    textArea.value = this.editor.getSelectionELText()
    textArea.style.position = 'fixed'
    textArea.style.zIndex = '-1'
    document.body.appendChild(textArea)
    textArea.select()
    try {
      const success = document.execCommand('copy')
      if (success) {
        localStorage.setItem('copyData', JSON.stringify(textArea.value))
        ElMessage({ message: `复制成功`, type: 'success' })
      }
    } catch (err) {
      ElMessage({ message: `复制失败`, type: 'error' })
    }
    document.body.removeChild(textArea)
  }

  /**
   * 粘贴文本
   */
  public paste() {
    const text = localStorage.getItem('copyData')
    console.log(text)
  }
}
