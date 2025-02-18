/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-17 17:48:44
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\InsertNewData.ts
 * @Description: 插入新的元素
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { ElementType } from '../../dataset/enum/ElementType'
import { EventType } from '../../dataset/enum/EventType'
import { generateRandomString } from '../../utils/generateMixed'
import { excludeAttrFn } from '../../utils/index'
import { CONTROL_TYPE, CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { sideConfigFormUp } from '../../core/module/popup'
import { ElMessage } from 'element-plus'
export class InsertNewData {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   *  @param payload 传入进来的数据进行拆分处理成canvas画图结构的数据
   */
  public insertAfterData(payload: IElement[], evtType?: string) {
    console.log(payload, evtType)

    let editor: Editor = this.editor,
      editorZone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(),
      elementArr: IElement[] = elementList[editorZone].elementList!,
      cursorElement: IElement[] = editor.getCursorElement(),
      cursorIndex: number = 0,
      findBoundaryAttr: IElement | undefined = editor.getFindBoundaryAttr().findRangeStyle(elementArr)!,
      newElement: IElement[] = [],
      setCursor: boolean = false
    console.log(111111111111)

    // 找到光标之间前后存在id的元素
    // cursorIndex为0，表示在光标前元素的后面写入新的元素
    // cursorIndex为1，表示在光标后元素的前面写入新的元素
    for (let i: number = 0; i < cursorElement.length; i++) {
      if (!!cursorElement[i] && cursorElement[i].id) cursorIndex = i
    }
    // 插入输入新的元素
    if (!!evtType && evtType === EventType.INPUT) {
      if (!!payload && payload.length > 0 && !!findBoundaryAttr && typeof findBoundaryAttr === 'object') {
        newElement = []
        for (let item of payload) {
          newElement.push({
            ...item,
            ...findBoundaryAttr,
            id: generateRandomString(),
          })
        }
      } else {
        newElement = []
        for (let item of payload) {
          newElement.push({
            ...item,
            id: generateRandomString(),
          })
        }
      }
    }
    if (!!evtType && evtType === EventType.ENTER) {
      for (let item of payload) {
        newElement.push({
          ...item,
          id: generateRandomString(),
        })
      }
    }
    // 插入新的控件元素
    if (!!evtType && evtType === EventType.INSERT_ELMENT) {
      newElement = []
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
        newElement.push({ ...payloads, id: generateRandomString() })
      } else if (payloads.type == ElementType.PAGE_BREAK) {
        console.log(payload)
        newElement.push(payload)
      } else {
        setCursor = true
        if (cursorElement[cursorIndex].controlType == CONTROL_TYPE.TYPE1 && Object.keys(cursorElement[1]).length !== 0) {
          // 花括号不能插入
          ElMessage({
            message: '插入失败，此区域中不能插入！',
            type: 'warning',
          })
        } else {
          let controlType: number = payloads.controlType!,
            // values: string = !!payloads.defaultValue ? payloads.defaultValue! : payloads.placeholder!,
            values: any = payloads.value ? payloads.value : '',
            controlParentId: string =
              Object.keys(cursorElement[1]).length === 0
                ? ''
                : cursorElement[cursorIndex].controlId
                  ? (cursorElement[cursorIndex].controlId as string)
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
    } else {
      for (let item of newElement) {
        if (excludeAttrFn(item) && !item.id) item.id = generateRandomString()
      }
    }
    //   判断是否有新的元素需要写入
    if (newElement.length > 0) {
      // 测量插入新的元素
      newElement = this.editor.getComputeElment().render(newElement)!
      // 写入新的元素
      if (!!elementArr && elementArr.length > 0) {
        // 找到指定对象的索引
        let index = elementArr.findIndex((obj: IElement) => obj.id === cursorElement[cursorIndex].id)
        elementArr.splice(index + (cursorIndex == 1 ? 0 : 1), 0, ...newElement)
      } else {
        elementArr = [...newElement]
      }
      // 设置光标前后的元素
      if (setCursor) {
        editor.setCursorElement([newElement[newElement.length - 2], cursorElement[-1]])
      } else {
        editor.setCursorElement([newElement[newElement.length - 1], cursorElement[1]])
      }
      // 开始渲染
      editor.render({
        isSetCursor: true,
        isComputeElment: false,
        isComputeRowAndPage: true,
        evtType,
      })
    }
  }
}
