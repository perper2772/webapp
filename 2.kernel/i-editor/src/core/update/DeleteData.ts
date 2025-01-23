/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-23 09:35:22
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\deleteData.ts
 * @Description: 删除旧的元素
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { EventType } from '../../dataset/enum/EventType'
// import { generateRandomString } from '../../utils/generateMixed'
// import { excludeAttrFn } from '../../utils/index'
// import { fi } from 'element-plus/es/locale'

export class DeleteData {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 删除查找要删除的元素
   */
  public deleteElementArr(deleteElement: IElement, evtType: string) {
    let editor: Editor = this.editor,
      editorZone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(),
      elementArr: IElement[] = elementList[editorZone].elementList!,
      cursorElement: IElement[] = editor.getCursorElement()

    console.log(1111111, deleteElement)
    for (let i = elementArr.length - 1; i >= 0; i--) {
      if (elementArr[i].id === deleteElement.id) {
        if (evtType == EventType.BACK_SPACE) {
          editor.setCursorElement([elementArr[i - 1], cursorElement[1]])
        }
        if (evtType === EventType.DELETE) {
          editor.setCursorElement([cursorElement[0], elementArr[i + 1]])
        }
        elementArr.splice(i, 1)
        break
      }
    }

    // 开始渲染
    editor.render({
      isSetCursor: true,
      isComputeElment: false,
      isComputeRowAndPage: true,
      evtType,
    })
  }

  /**
   *  @param evtType 删除数据的操作事件类型
   */
  public deleteOldData(evtType: string) {
    let editor: Editor = this.editor,
      cursorElement: IElement[] = editor.getCursorElement()

    // 向前删除数据 或 向后删除数据
    console.log('向前删除数据 或 向后删除数据', cursorElement)
    if (evtType == EventType.BACK_SPACE || evtType === EventType.DELETE) {
      let index: number = evtType == EventType.BACK_SPACE ? 0 : 1
      if (!!cursorElement[index] && typeof cursorElement[index] == 'object' && Object.keys(cursorElement[index]).length > 0) {
        this.deleteElementArr(cursorElement[index], evtType)
      } else {
        return
      }
    }
  }
}
