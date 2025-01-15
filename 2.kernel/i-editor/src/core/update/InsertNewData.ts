/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-15 18:19:10
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\InsertNewData.ts
 * @Description: 插入新的元素
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { EventType } from '../../dataset/enum/EventType'
import { generateRandomString } from '../../utils/generateMixed'
import { excludeAttrFn } from '../../utils/index'

export class InsertNewData {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   *  @param payload 传入进来的数据进行拆分处理成canvas画图结构的数据
   */
  public insertAfterData(payload: IElement[], editType?: string) {
    let editor: Editor = this.editor,
      editorZone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(),
      elementArr: IElement[] = elementList[editorZone].elementList!,
      cursorElement: IElement[] = editor.getCursorElement(),
      cursorIndex: number = 0,
      findBoundaryAttr: IElement | boolean | undefined = editor.getFindBoundaryAttr().findRangeStyle(elementArr)!,
      newElement: IElement[] = payload

    if (!!editType && editType === EventType.INPUT) {
      if (
        !!payload &&
        payload.length > 0 &&
        !!findBoundaryAttr &&
        typeof findBoundaryAttr === 'object' &&
        Object.keys(findBoundaryAttr).length > 0
      ) {
        newElement = []
        for (let item of payload) {
          newElement.push({
            ...item,
            ...findBoundaryAttr,
            id: generateRandomString(),
          })
        }
      }
    } else {
      for (let item of newElement) {
        if (excludeAttrFn(item) && !item.id) item.id = generateRandomString()
      }
    }

    // 找到光标之间前后存在id的元素
    // cursorIndex为0，表示在光标前元素的后面写入新的元素
    // cursorIndex为1，表示在光标后元素的前面写入新的元素
    for (let i: number = 0; i < cursorElement.length; i++) {
      if (!!cursorElement[i] && cursorElement[i].id) cursorIndex = i
    }

    // 写入新的元素
    if (!!elementArr && elementArr.length > 0) {
      // 找到指定对象的索引
      let index = elementArr.findIndex((obj: IElement) => obj.id === cursorElement[cursorIndex].id)
      elementArr.splice(index + (cursorIndex == 1 ? 0 : 1), 0, ...newElement)
    } else {
      elementArr = [...newElement]
    }

    // 设置光标前后的元素
    editor.setCursorElement([newElement[newElement.length - 1], cursorElement[1]])

    // 开始渲染
    editor.render({
      isSetCursor: true,
      isCompute: true,
    })
  }
}
