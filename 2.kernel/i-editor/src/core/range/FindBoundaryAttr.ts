/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-11 09:51:02
 * @FilePath: \webapp\2.kernel\i-editor\src\core\range\FindBoundaryAttr.ts
 * @Description: 查找鼠标定位边界元素的属性
 */
import Editor from '../Editor'
import { IElement } from '../../interface/IElementList'
import { CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { json } from 'stream/consumers'
// import { EXTENTS_ATTR } from '../../dataset/constant/Attr'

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
      // if (!!EXTENTS_ATTR.includes(key)) {}
      if (key != 'value') attr[key] = payload[key]
    }
    return attr
  }
  /**
   * 获取在指定索引之前最近一个具有不同controlId的元素样式
   * 该函数用于在一系列元素中找到指定元素之前最近的一个样式不同的元素
   * 这对于动态表单或列表中，需要根据不同的控件ID来应用样式的情况非常有用
   *
   * @param payload 包含多个元素的数组，每个元素都有一个controlId属性
   * @param i 指定元素在数组中的索引，函数将从此索引向前搜索
   * @returns 返回找到的具有不同controlId的元素，如果没有找到，则返回空对象
   */
  public getNoControlStyle(payload: IElement, i: number): IElement | Boolean {
    let attr: IElement = {}
    for (let index = i; index > 0; index--) {
      // 如果找到了具有不同controlId的元素，且该元素不是花括号或中括号，则返回该元素
      if (
        payload[index].controlId !== payload[i].controlId &&
        payload[index].controlParentId !== payload[i].controlId &&
        payload[index].value !== CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
        payload[index].value !== CONTROL_SYMBOL.CONTROL_TYPE_2[1]
      ) {
        //attr = JSON.parse(JSON.stringify(payload[index])) //深拷贝，不影响继承样式的属性
        attr = { ...payload[index] } // 浅拷贝，继承样式的属性
        delete attr.value // 删除value属性，避免继承值
        break
      }
    }
    return attr
  }
  /**
   *  @param payload 传入进来节点的数据
   */
  public findRangeStyle(payload: IElement[]): IElement | undefined {
    let editor: Editor = this.editor,
      cursorElement: IElement[] = editor.getCursorElement()
    if (!!cursorElement[0] && Object.keys(cursorElement[0]).length > 0) {
      // 向左查找到第一个Value, 并返回当前元素的样式属性
      // 如果当存在value，直接返回当前的样式属性
      if (!!cursorElement[0].value) {
        if (
          cursorElement[0].value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
          cursorElement[0].value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]
        ) {
          // 如果当前元素是花括号或中括号，则返回前一个元素的样式属性
          let index: number = payload.indexOf(cursorElement[0])
          console.log(index)
          return this.getNoControlStyle(payload, index)
        } else {
          return this.getStyle(cursorElement[0])
        }
      } else {
        let index: number = payload.indexOf(cursorElement[0])
        if (index === -1) {
          return {}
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
      return {}
    }
  }
}
