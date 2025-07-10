/*
 * @Author: actor
 * @Date: 2025-05-08 17:07:09
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-09 16:10:42
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\clipboard\Clipboard.ts
 * @Description:
 */
import Editor from '../Editor'
import { InsertNewData } from '../update/InsertNewData'
import { EventType, EditType } from '../../dataset/enum/EventType'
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
    // 获取选中的文本内容
    const selectionText = this.editor.getSelectionELText()
    // 如果选中内容为空，直接返回
    if (!selectionText) return
    // 创建一个隐藏的文本区域用于复制
    const textArea: HTMLTextAreaElement = document.createElement('textarea')
    textArea.value = selectionText
    textArea.style.position = 'fixed'
    textArea.style.zIndex = '-1'
    document.body.appendChild(textArea)
    // 选中文本区域的内容
    textArea.select()
    try {
      // 执行复制命令
      const success: boolean = document.execCommand('copy')
      if (success) {
        // 将复制的内容存储到 localStorage
        localStorage.setItem('copyData', textArea.value)
      }
    } finally {
      // 移除文本区域
      document.body.removeChild(textArea)
    }
  }

  /**
   * 粘贴文本
   */
  public paste() {
    // 从 localStorage 获取复制的文本内容
    const text: string | null = localStorage.getItem('copyData')
    if (text) {
      // 将文本拆分为字符数组，并映射为对象数组
      // const textList = text.split('').map((i: string) => ({ value: i }))
      // 调用插入方法，将文本插入到光标位置
      // this.insertNewData.insertAfterData(textList, EventType.INPUT)
      this.insertNewData.insertAfterData({ value: text }, EventType.INPUT)
    }
  }

  /**
   * 剪切文本
   */
  public shear() {
    this.copy()
    // 删除选中的文本
    this.editor.getDeleteData().deleteElementArr()
  }

  /**
   * 全选文本
   */
  public selectAll() {
    //设置全选类型
    this.editor.setSelectionELidArr(EditType.SELECT_ALL)
    this.editor.setPageNo(0)
    //重新渲染编辑器
    this.editor.render()
  }
}
