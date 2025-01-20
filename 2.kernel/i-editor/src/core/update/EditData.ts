/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-20 14:11:26
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\InsertNewData.ts
 * @Description: 插入新的元素
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { ElementType } from '../../dataset/enum/ElementType'
import { EventType } from '../../dataset/enum/EventType'
import { generateRandomString } from '../../utils/generateMixed'
import { excludeAttrFn } from '../../utils/index'

export class EditData {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }
  /**
   *  @param payload 查询elementArr数组中controlId与payload相同的元素，有相同数据，则替换，没有相同数据，则插入
   */
  public editElementArr(payload: IElement[]) {
    let editor: Editor = this.editor,
      editorZone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(),
      elementArr: IElement[] = elementList[editorZone].elementList!,
      cursorElement: IElement[] = editor.getCursorElement()
  }
}
