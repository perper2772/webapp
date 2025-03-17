/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-17 17:17:16
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeMouseSelection.ts
 * @Description: 计算鼠标选区的内容
 */
import Editor from '../Editor'

export class ComputeMouseSelection {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 计算鼠标移动选区的元素
   */
  public render(): any {
    // console.log('计算选区的元素内容')
  }
}
