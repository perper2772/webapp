/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-11 10:26:05
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\InsertNewData.ts
 * @Description: 插入新的元素
 */
import { ICursorRecordData } from '../../interface/IEditor'
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { ElementType } from '../../dataset/enum/ElementType'
import { EventType } from '../../dataset/enum/EventType'
import { generateRandomString } from '../../utils/generateMixed'
import { excludeAttrFn } from '../../utils/index'
import { CONTROL_TYPE, CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { sideConfigFormUp } from '../../core/module/popup'
import { ElMessage } from 'element-plus'
import { Size } from '../frame/Size'
export class InsertNewData {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }
  public insertAfterData(payload: IElement[], evtType?: string) {
    let editor: Editor = this.editor, // 编辑器实例
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList!, // 页眉、正文、页尾区域数据
      cursorElement: ICursorRecordData = editor.getcursorRecordData(), // 获取光标记录数据
      point: any = null, //insertion 插入点位，inheritedStyle需要继承的样式
      newElement: IElement[] = []
    if (cursorElement.tableId) {
      let asc = elementArr.findIndex((item: any) => item.id === cursorElement.tableId)
      point = this.coordinateFiltrate(
        elementArr[asc].trArr[Number(cursorElement.rowIndex)][Number(cursorElement.colIndex)].elementList!,
        cursorElement
      )
    } else {
      point = this.coordinateFiltrate(elementArr, cursorElement)
    }
    if (!!evtType && evtType === EventType.INPUT) {
      for (let item of payload) {
        item = { ...point.inheritedStyle, ...item }
        item = this.editor.getComputeElment().render(item)
        newElement.push({
          ...item,
          id: generateRandomString(),
        })
      }
    }
    //   判断是否有新的元素需要写入
    if (newElement.length > 0) {
      // 测量插入新的元素
      // newElement = this.editor.getComputeElment().render(newElement)!
      // 写入新的元素
      if (!!elementArr && elementArr.length > 0) {
        // 找到指定对象的索引
        elementArr.splice(point.insertion, 0, ...newElement)
      } else {
        elementArr = [...newElement]
      }
      cursorElement.prevElId = newElement[newElement.length - 1].id
      editor.setcursorRecordData(cursorElement)
      // 开始渲染
      editor.render({
        isSetCursor: true,
        isComputeElment: false,
        isComputeRowAndPage: true,
        evtType,
      })
    }
  }
  //返回鼠标位置的数据，样式属性
  public coordinateFiltrate(elementArr: any, cursorElement: ICursorRecordData) {
    let elementId: string = '',
      frontBack: string = '',
      inheritedStyle: any = {}
    if (cursorElement.prevElId) {
      elementId = cursorElement.prevElId
      frontBack = 'prev'
    } else {
      elementId = cursorElement.nxetElId!
      frontBack = 'nxet'
    }
    let insertion = elementArr.findIndex((item: any) => item.id === elementId)
    if (elementArr[insertion].value == '\n' && frontBack == 'prev') {
      if (elementArr[insertion + 1]) {
        inheritedStyle = elementArr[insertion + 1]
      }
    } else {
      inheritedStyle = elementArr[insertion]
    }
    if (frontBack == 'prev') {
      insertion++
    }
    return { insertion, inheritedStyle }
  }
}
