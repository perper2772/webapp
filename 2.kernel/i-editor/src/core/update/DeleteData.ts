/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-17 16:43:48
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\deleteData.ts
 * @Description: 删除旧的元素
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { EventType } from '../../dataset/enum/EventType'
import { CONTROL_SYMBOL } from '../../dataset/constant/Common'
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

    for (let i = elementArr.length - 1; i >= 0; i--) {
      if (elementArr[i].id === deleteElement.id) {
        if (evtType == EventType.BACK_SPACE) {
          editor.setCursorElement([elementArr[i - 1], cursorElement[1]])
        }
        if (evtType === EventType.DELETE) {
          editor.setCursorElement([cursorElement[0], elementArr[i + 1]])
        }
        elementArr.splice(i, 1) // 删除元素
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
  //数据块删除
  public blockDeletion(deleteElement: IElement, evtType: string) {
    let editor: Editor = this.editor, // 编辑器实例
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      elementArr: IElement[] = elementList[editorZone].elementList!, // 所有canvas画布元素列表
      cursorElement: IElement[] = editor.getCursorElement() // 存放光标位置前后元素

    for (let i = elementArr.length - 1; i >= 0; i--) {
      if (elementArr[i].id === deleteElement.id) {
        break
      }
    }
  }
  /**
   *  @param evtType 删除数据的操作事件类型
   */
  public deleteOldData(evtType: string) {
    let editor: Editor = this.editor,
      cursorElement: IElement[] = editor.getCursorElement()

    // 向前删除数据 或 向后删除数据
    if (evtType == EventType.BACK_SPACE || evtType === EventType.DELETE) {
      let index: number = evtType == EventType.BACK_SPACE ? 0 : 1
      if (!!cursorElement[index] && typeof cursorElement[index] == 'object' && Object.keys(cursorElement[index]).length > 0) {
        this.deleteElementArr(cursorElement[index], evtType)
        if (
          cursorElement[index].value === CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
          cursorElement[index].value === CONTROL_SYMBOL.CONTROL_TYPE_2[1]
        ) {
          //删除时 遇到 }] 时，需要删除对应的 {[
        } else if (
          cursorElement[index].value === CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
          cursorElement[index].value === CONTROL_SYMBOL.CONTROL_TYPE_2[0]
        ) {
          //删除时 遇到 {[ 时，需要删除对应的 ]}
        }
      } else {
        return
      }
    }
  }
}
