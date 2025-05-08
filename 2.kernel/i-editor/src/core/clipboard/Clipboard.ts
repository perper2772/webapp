import Editor from '../Editor'
import { InsertNewData } from '../update/InsertNewData'
import { EventType } from '../../dataset/enum/EventType'

export class Clipboard {
  private editor: Editor
  private insertNewData: InsertNewData
  constructor(editor: Editor) {
    this.editor = editor
    this.insertNewData = new InsertNewData(this.editor)
  }

  /**
   * 复制当前选中的文本
   */
  public copy() {
    // 选中内容为空，直接返回
    const selectionText = this.editor.getSelectionELText()
    if (!selectionText) return

    const textArea = document.createElement('textarea')
    textArea.value = selectionText
    textArea.style.position = 'fixed'
    textArea.style.zIndex = '-1'
    document.body.appendChild(textArea)
    textArea.select()
    try {
      const success = document.execCommand('copy')
      if (success) {
        localStorage.setItem('copyData', textArea.value)
      }
    } finally {
      document.body.removeChild(textArea)
    }
  }

  /**
   * 粘贴文本
   */
  public paste() {
    const text = localStorage.getItem('copyData')
    if (text) {
      const textList = text.split('').map((i: string) => ({ value: i }))
      this.insertNewData.insertAfterData(textList, EventType.INPUT)
    }
  }
  /**
   * 剪切文本
   */
  public shear() {
    this.copy()
    this.editor.getDeleteData().deleteElementArr()
  }
}
