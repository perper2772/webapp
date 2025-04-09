/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-04-09 11:20:59
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-09 11:29:59
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\rightClickOperation.ts
 * @Description: 右键操作
 */
import Editor from '../Editor'

export class RightOperation {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }
  public rightMenuOperation(item: MouseEvent) {
    console.log('右键菜单操作', item)
  }
}
