/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-15 16:36:10
 * @FilePath: \webapp\2.kernel\i-editor\src\core\range\findBoundaryAttr.ts
 * @Description: 查找鼠标定位边界元素的属性
 */
import Editor from '../Editor'
import { IElement } from '../../interface/IElementList'
import { EXTENTS_ATTR } from '../../dataset/constant/Attr'

export class FindBoundaryAttr {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 查找样式属性
   */
  public getStyle(payload: IElement): IElement | Boolean {
    let attr: IElement = {}
    for (let key in payload) {
      if (!!EXTENTS_ATTR.includes(key)) {
        attr[key] = payload[key]
      }
    }
    return Object.keys(attr).length > 0 ? attr : false
  }

  /**
   *  @param payload 传入进来节点的数据
   */
  public findRangeStyle(payload: IElement[]): IElement | boolean | undefined {
    let editor: Editor = this.editor,
      cursorElement: IElement[] = editor.getCursorElement()

    if (!!cursorElement[0] && Object.keys(cursorElement[0]).length > 0) {
      // 向左查找到第一个Value, 并返回当前元素的样式属性
      // 如果当存在value，直接返回当前的样式属性
      if (!!cursorElement[0].value) {
        return this.getStyle(cursorElement[0])
      } else {
        let index: number = payload.indexOf(cursorElement[0])
        if (index === -1) {
          return false
        }
        while (index > 0) {
          const preElement = payload[index]
          if (!!preElement.value) {
            return this.getStyle(preElement)
          }
          index--
        }
      }
    } else {
      return false
    }
  }
}
