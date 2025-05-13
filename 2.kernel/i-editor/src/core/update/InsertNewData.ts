/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-13 17:19:47
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\update\InsertNewData.ts
 * @Description: 插入新的元素
 */
import { ICursorRecordData } from '../../interface/IEditor'
import Editor from '../Editor'
import { IElement, IElementList, ICursorElement } from '../../interface/IElementList'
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

  public insertAfterData(payload: IElement | IElement, evtType?: string) {
    let editor: Editor = this.editor, // 编辑器实例
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList!, // 页眉、正文、页尾区域数据
      cursorRecordData: ICursorRecordData = editor.getCursorRecordData(), // 获取光标记录数据
      cursorElement: ICursorElement = editor.getCursorElement(),
      tableInsertion: number = 0,
      newElement: IElement[] = [],
      { defaultFontlineHeight } = this.editor.getSize().getScaleEditorOption()
    if (!!evtType && evtType === EventType.INPUT) {
      for (let item of payload as IElement[]) {
        item = { ...cursorElement.inheritedStyle, ...item }
        item = this.editor.getComputeElment().render(item)
        newElement.push({
          ...item,
          id: generateRandomString(),
        })
      }
    }
    if (!!evtType && evtType === EventType.ENTER) {
      for (let item of payload as IElement[]) {
        item = { ...cursorElement.inheritedStyle, ...item }
        item = this.editor.getComputeElment().render(item)
        newElement.push({
          ...item,
          id: generateRandomString(),
        })
      }
    }
    // 插入新的控件元素
    if (!!evtType && evtType === EventType.INSERT_ELMENT) {
      newElement.length = 0
      let payloads = payload as IElement
      if (cursorElement.optionsType == CONTROL_TYPE.TYPE2) {
        if (
          payloads.type == ElementType.INPUT ||
          payloads.type == ElementType.DROP_DOWN_BOX ||
          payloads.type == ElementType.DATE ||
          payloads.type == ElementType.CHECKBOX ||
          payloads.type == ElementType.RADIO
        ) {
          newElement = this.newControlElement(newElement, payloads, cursorRecordData, cursorElement) // 处理控件元素
        } else {
          ElMessage({
            message: '插入失败，此区域不能插入控件',
            type: 'warning',
          })
        }
      } else if (cursorElement.optionsType == CONTROL_TYPE.TYPE1) {
        // 花括号不能插入
        ElMessage({
          message: '插入失败，此区域中不能插入！',
          type: 'warning',
        })
      } else {
        newElement = this.newControlElement(newElement, payloads, cursorRecordData, cursorElement) // 处理控件元素
      }
      for (let item of newElement) {
        item = this.editor.getComputeElment().render(item)
        if (item.type == ElementType.CHECKBOX || item.type == ElementType.RADIO) {
          if (!CONTROL_SYMBOL.CONTROL_TYPE_1.includes(item.value as string)) {
            item.metrics!.width = item.metrics!.width! + defaultFontlineHeight!
          }
        } else {
          item.metrics!.defaultWidth = item.metrics!.width
        }
      }
    }

    //   判断是否有新的元素需要写入
    if (newElement.length > 0) {
      // 测量插入新的元素
      // newElement = this.editor.getComputeElment().render(newElement)!
      // 写入新的元素
      if (!!elementArr && elementArr.length > 0) {
        // 找到指定对象的索引
        if (cursorRecordData.tableId) {
          tableInsertion = elementArr.findIndex((item) => item.id === cursorRecordData.tableId)
          elementArr[tableInsertion].trArr[Number(cursorRecordData.rowIndex)][
            Number(cursorRecordData.colIndex)
          ].elementList!.splice(cursorElement.elementIndex, 0, ...newElement)
        } else {
          elementArr.splice(cursorElement.elementIndex!, 0, ...newElement)
        }
      } else {
        elementArr = [...newElement]
      }
      if (payload.type == ElementType.INPUT) {
        cursorRecordData.prevEl = newElement[0]
        cursorRecordData.nxetEl = newElement[newElement.length - 1]
      } else {
        cursorRecordData.prevEl = newElement[newElement.length - 1]
      }
      editor.setcursorRecordData(cursorRecordData)
      // 开始渲染
      editor.render({
        isSetCursor: true,
        isComputeElment: false,
        isComputeRowAndPage: true,
        evtType,
      })
    }
  }

  public replaceElement(payload: any) {
    let { code, text, temlIndex, elementArr } = payload,
      temlIndexNo: number | null = null,
      addElLen: number = !!text ? text.length : 0,
      inheritAttr: IElement = {}

    for (let i = 0; i < elementArr.elementList.length; i++) {
      let item: IElement = elementArr.elementList[i]

      // 遇到表格元素，递归循环处理表格的元素
      if (item.type === ElementType.TABLE) {
        for (let tr of item.trArr) {
          for (let td of tr) {
            this.replaceElement({ code, text, temlIndex, elementArr: td })
          }
        }
      } else if (
        // 处理替换满足条件的控件
        ((temlIndexNo != null && temlIndexNo == temlIndex && item.code === code) ||
          (temlIndexNo == null && item.code === code)) &&
        item.value != CONTROL_SYMBOL.CONTROL_TYPE_1[0] &&
        item.value != CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
        item.value != CONTROL_SYMBOL.CONTROL_TYPE_2[0] &&
        item.value != CONTROL_SYMBOL.CONTROL_TYPE_2[1]
      ) {
        //满足删除条件的， 到了最后一个元素的时候，保留一份，因为替换的内容需要继承相关属性
        if (
          item.code === code &&
          (elementArr.elementList[i + 1].value === CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
            elementArr.elementList[i + 1].value === CONTROL_SYMBOL.CONTROL_TYPE_2[1])
        ) {
          inheritAttr = JSON.parse(JSON.stringify(item))
        }

        // 满足条件的先删除
        elementArr.elementList.splice(i, 1)
        i--

        // 删除之后，在删除的地方添加新的内容
        if (Object.keys(inheritAttr).length > 0) {
          for (let j: number = 0; j < addElLen; j++) {
            i++
            inheritAttr.value = text[j]

            let newElement: IElement = JSON.parse(JSON.stringify(inheritAttr))
            newElement.value = text[j]

            elementArr.elementList.splice(i, 0, {
              ...this.editor.getComputeElment().render(newElement),
              id: generateRandomString(),
            })
            if (j == addElLen - 1) inheritAttr = {}
          }
        }
      }
    }
  }

  /**
   * 替换EL数据
   * @param text 替换的文本
   * @param controlId 控件ID
   */
  public replaceELData(code: string, text: string) {
    const cursorRecordData = this.editor.getCursorRecordData()

    let temlIndex: number | null = cursorRecordData.hasOwnProperty('temlIndex') ? Number(cursorRecordData.temlIndex) : null
    let elementList: IElementList = this.editor.getElementList()

    for (let key in elementList) {
      let elementArr: IElement[] = elementList[key]
      console.log(44444444444, code, text, temlIndex, elementArr)
      this.replaceElement({ code, text, temlIndex, elementArr })
    }
    // for (let structure in elementList) {
    //   let currentElList = JSON.parse(JSON.stringify(elementList[structure].elementList))
    //   if (temlIndex != null) {
    //     let teidIndices: number[] = []
    //     currentElList.forEach((i: IElement, idx: number) => {
    //       if (i.hasOwnProperty('tempIndex')) teidIndices.push(idx)
    //     })
    //     // 计算起始和结束索引
    //     const startIndex = teidIndices[temlIndex]
    //     const endIndex = temlIndex === teidIndices.length - 1 ? currentElList.length - 1 : teidIndices[temlIndex + 1]
    //     currentElList = currentElList.slice(startIndex, endIndex)
    //   }

    //   const codeList = currentElList.filter((i: IElement) => i.code === code)

    //   if (codeList.length === 0) continue

    //   let codeGroup: Record<string, IElement[]> = {}
    //   codeList.forEach((i: IElement) => {
    //     if (i.controlId) {
    //       codeGroup[i.controlId] = codeGroup[i.controlId] || []
    //       codeGroup[i.controlId].push(i)
    //     }
    //   })

    //   // 遍历每个 controlId 分组进行替换
    //   for (let controlId in codeGroup) {
    //     let indices: number[] = []
    //     codeGroup[controlId].forEach((i: IElement) => {
    //       elementList[structure].elementList.forEach((j: IElement, idx: number) => {
    //         if (j.controlId === controlId && JSON.stringify(i) === JSON.stringify(j)) indices.push(idx)
    //       })
    //     })

    //     if (indices.length > 0) {
    //       const firstIndex = indices[1] // 获取插入索引（跳过第一个花括号）
    //       indices.shift() // 移除前花括号的索引
    //       indices.pop() // 移除后花括号的索引

    //       // 复制第一个元素作为模板
    //       const templateEl = JSON.parse(JSON.stringify(elementList[structure].elementList[firstIndex]))

    //       // 删除原有的中间元素
    //       elementList[structure].elementList = elementList[structure].elementList.filter((_: IElement, idx: number) => {
    //         return !indices.includes(idx)
    //       })

    //       // 根据文本内容生成新元素
    //       const newItems = text.split('').map((val) => ({ ...templateEl, value: val }))

    //       // 插入新元素
    //       elementList[structure].elementList.splice(firstIndex, 0, ...newItems)

    //       // 更新元素列表
    //       this.editor.setElementList(elementList)
    //     }
    //   }

    //   // 重新渲染
    //   this.editor.render({ isComputeRowAndPage: true })
    // }

    // 设置从第一页渲染
    this.editor.setPageNo(0)

    // 重新渲染
    this.editor.render({ isComputeRowAndPage: true })
  }

  /**
   * 新增控制元素
   * 该方法根据不同的元素类型，将新元素插入到指定位置或展示提示信息
   * 主要处理了图片、条形码、二维码、签名等特殊元素的插入逻辑，并考虑了控件类型的包装
   *
   * @param newElement 新的元素数组，用于存储插入的元素
   * @param payload 要插入的元素数组，包含元素的类型和其他属性
   * @param cursorRecordData 当前光标所在的元素数组，用于确定插入位置
   * @param cursorIndex 光标在cursorElement数组中的索引，用于精确定位插入位置
   * @param findBoundaryAttr 可选的元素属性，用于新插入元素继承属性
   * @returns 返回更新后的newElement数组
   */
  public newControlElement(
    newElement: IElement[],
    payload: IElement,
    cursorRecordData: ICursorRecordData,
    cursorElement: ICursorElement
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
      if (!cursorRecordData.tableId) {
        // 处理分页符和分隔线
        newElement.push({
          ...payload,
          controlId: 'control_' + generateRandomString(),
          id: generateRandomString(),
        })
      }
    } else if (payloads.type == ElementType.CHECKBOX || payloads.type == ElementType.RADIO) {
      // 处理复选框和单选框
      let values = payloads.option.split('\n'), // 获取选项值
        controlParentId: string = !cursorRecordData.nxetEl!.id!
          ? ''
          : cursorElement.inheritedStyle!.controlId
            ? (cursorElement.inheritedStyle!.controlId as string)
            : '', // 获取控件父级控件ID
        controlId: string = 'control_' + generateRandomString() // 生成控件ID
      //values 最前面添加CONTROL_SYMBOL.CONTROL_TYPE_1[0] ，末尾添加CONTROL_SYMBOL.CONTROL_TYPE_1[1]
      values.unshift(CONTROL_SYMBOL.CONTROL_TYPE_1[0]) // 在数组开头添加{
      values.push(CONTROL_SYMBOL.CONTROL_TYPE_1[1]) // 在数组末尾添加}
      // 循环默认值
      for (let index = 0; index < values.length; index++) {
        // 循环插入多个元素
        newElement.push({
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
    } else if (payloads.type == ElementType.TABLE) {
      newElement = []
      newElement.push({ ...payload, id: generateRandomString() })
      //表格数据
    } else {
      if (cursorElement.inComponent && cursorElement.optionsType != CONTROL_TYPE.TYPE2) {
        // 花括号不能插入
        ElMessage({
          message: '插入失败，此区域中不能插入！',
          type: 'warning',
        })
      } else {
        let controlType: number = payloads.controlType!,
          // values: string = !!payloads.defaultValue ? payloads.defaultValue! : payloads.placeholder!,
          values: any = payloads.value ? payloads.value : '',
          controlParentId: string = !cursorRecordData.nxetEl!.id!
            ? ''
            : cursorElement.inheritedStyle!!.controlId
              ? (cursorElement.inheritedStyle!!.controlId as string)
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
              ...payloads, // 插入的元素属性
              ...cursorElement.inheritedStyle!, // 插入的元素继承属性
              controlType: payloads.controlType,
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
