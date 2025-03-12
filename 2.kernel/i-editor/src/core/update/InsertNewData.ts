/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-11 15:52:25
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
import { log } from 'node:util'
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
      tableInsertion: number = 0,
      newElement: IElement[] = []
    if (cursorElement.tableId) {
      tableInsertion = elementArr.findIndex((item: any) => item.id === cursorElement.tableId)
      point = this.coordinateFiltrate(
        elementArr[tableInsertion].trArr[Number(cursorElement.rowIndex)][Number(cursorElement.colIndex)].elementList!,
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
    if (!!evtType && evtType === EventType.ENTER) {
      for (let item of payload) {
        item = { ...point.inheritedStyle, ...item }
        item = this.editor.getComputeElment().render(item)
        newElement.push({
          ...item,
          id: generateRandomString(),
        })
      }
    }
    // 插入新的控件元素
    if (!!evtType && evtType === EventType.INSERT_ELMENT) {
      newElement = []
      newElement = this.newControlElement(newElement, payload, cursorElement, point.inheritedStyle) // 处理控件元素
      for (let item of newElement) {
        item = this.editor.getComputeElment().render(item)
        console.log(222222222, item)
      }
    }
    //   判断是否有新的元素需要写入
    if (newElement.length > 0) {
      // 测量插入新的元素
      // newElement = this.editor.getComputeElment().render(newElement)!
      // 写入新的元素
      if (!!elementArr && elementArr.length > 0) {
        // 找到指定对象的索引
        if (cursorElement.tableId) {
          elementArr[tableInsertion].trArr[Number(cursorElement.rowIndex)][Number(cursorElement.colIndex)].elementList!.splice(
            point.insertion,
            0,
            ...newElement
          )
        } else {
          elementArr.splice(point.insertion, 0, ...newElement)
        }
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

  /**
   * 新增控制元素
   * 该方法根据不同的元素类型，将新元素插入到指定位置或展示提示信息
   * 主要处理了图片、条形码、二维码、签名等特殊元素的插入逻辑，并考虑了控件类型的包装
   *
   * @param newElement 新的元素数组，用于存储插入的元素
   * @param payload 要插入的元素数组，包含元素的类型和其他属性
   * @param cursorElement 当前光标所在的元素数组，用于确定插入位置
   * @param cursorIndex 光标在cursorElement数组中的索引，用于精确定位插入位置
   * @param findBoundaryAttr 可选的元素属性，用于新插入元素继承属性
   * @returns 返回更新后的newElement数组
   */
  public newControlElement(
    newElement: IElement[],
    payload: IElement[],
    cursorElement: ICursorRecordData,
    findBoundaryAttr: IElement | undefined
  ) {
    // 插入新元素
    let payloads = payload as IElement
    // 获取默认值和占位符的值
    //处理图片、条形码、二维码、签名
    if (
      payloads.type == ElementType.IMAGE ||
      payloads.type == ElementType.BAR_CODE ||
      payloads.type == ElementType.QR_CODE ||
      payloads.type == ElementType.SIGNATURE
    ) {
      // 处理图片、条形码、二维码、签名
      newElement.push({ ...payloads, id: generateRandomString() })
    } else if (payloads.type == ElementType.PAGE_BREAK || payloads.type == ElementType.SEPARATOR) {
      // 处理分页符和分隔线
      newElement.push({
        ...payload,
        width: innerWidth,
        controlId: 'control_' + generateRandomString(),
        id: generateRandomString(),
      })
    } else if (payloads.type == ElementType.CHECKBOX || payloads.type == ElementType.RADIO) {
      // 处理复选框和单选框
      let values = payloads.option.split('\n'), // 获取选项值
        controlParentId: string = !cursorElement.nxetElId!
          ? ''
          : findBoundaryAttr!.controlId
            ? (findBoundaryAttr!.controlId as string)
            : '', // 获取控件父级控件ID
        controlId: string = 'control_' + generateRandomString() // 生成控件ID
      //values 最前面添加CONTROL_SYMBOL.CONTROL_TYPE_1[0] ，末尾添加CONTROL_SYMBOL.CONTROL_TYPE_1[1]
      values.unshift(CONTROL_SYMBOL.CONTROL_TYPE_1[0]) // 在数组开头添加{
      values.push(CONTROL_SYMBOL.CONTROL_TYPE_1[1]) // 在数组末尾添加}
      // 循环默认值
      for (let index = 0; index < values.length; index++) {
        // 循环插入多个元素
        newElement.push({
          ...findBoundaryAttr, // 插入的元素继承属性
          ...payloads, // 插入的元素属性
          controlId, // 控件ID
          controlParentId, // 控件父级控件ID
          value: values[index], // 插入的值
          id: generateRandomString(), // 元素ID
        })
      }
      // 展示侧边框
      sideConfigFormUp({
        modelValue: true,
        data: { ...newElement[1] },
      })
    } else {
      if (findBoundaryAttr!.controlType == CONTROL_TYPE.TYPE1 && cursorElement.nxetElId!) {
        // 花括号不能插入
        ElMessage({
          message: '插入失败，此区域中不能插入！',
          type: 'warning',
        })
      } else {
        let controlType: number = payloads.controlType!,
          // values: string = !!payloads.defaultValue ? payloads.defaultValue! : payloads.placeholder!,
          values: any = payloads.value ? payloads.value : '',
          controlParentId: string = !cursorElement.nxetElId!
            ? ''
            : findBoundaryAttr!.controlId
              ? (findBoundaryAttr!.controlId as string)
              : '',
          controlId: string = 'control_' + generateRandomString()
        if (!!controlType) {
          if (controlType === CONTROL_TYPE.TYPE1) {
            values = CONTROL_SYMBOL.CONTROL_TYPE_1[0] + values + CONTROL_SYMBOL.CONTROL_TYPE_1[1]
          }
          if (controlType === CONTROL_TYPE.TYPE2) {
            values = CONTROL_SYMBOL.CONTROL_TYPE_2[0] + values + CONTROL_SYMBOL.CONTROL_TYPE_2[1]
          }
        }
        if (values) {
          // 循环默认值
          for (let index = 0; index < values.length; index++) {
            // 循环插入多个元素
            newElement.push({
              ...findBoundaryAttr, // 插入的元素继承属性
              ...payloads, // 插入的元素属性
              controlId, // 控件ID
              controlParentId, // 控件父级控件ID
              value: values[index], // 插入的值
              id: generateRandomString(), // 元素ID
            })
          }
          // 展示侧边框
          sideConfigFormUp({
            modelValue: true,
            data: { ...newElement[1] },
          })
        }
      }
    }
    return newElement
  }
}
