/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-09 16:01:21
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\update\InsertNewData.ts
 * @Description: 插入新的元素
 */
import { ICursorRecordData } from '../../interface/IEditor'
import Editor from '../Editor'
import { IElement, IElementList, ICursorElement } from '../../interface/IElementList'
import { ElementType } from '../../dataset/enum/ElementType'
import { EventType } from '../../dataset/enum/EventType'
import { generateRandomString } from '../../utils/generateMixed'
import { clearInvalidStrArrSpaces } from '../../utils/clearInvalidSpaces'
import { CONTROL_TYPE, CONTROL_SYMBOL, WRAP } from '../../dataset/constant/Common'
import { sideConfigFormUp } from '../../core/module/popup'
import { ElMessage } from 'element-plus'

export class InsertNewData {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  public insertAfterData(payload: IElement | string, evtType?: string) {
    let editor: Editor = this.editor, // 编辑器实例
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList!, // 页眉、正文、页尾区域数据
      cursorRecordData: ICursorRecordData = editor.getCursorRecordData(), // 获取光标记录数据
      cursorElement: ICursorElement = editor.getCursorElement(),
      tableInsertion: number = 0,
      newElement: IElement[] = []

    if (!!evtType && evtType === EventType.INPUT) {
      const textList = payload.split('').map((i: string) => ({ value: i }))
      for (let item of textList as IElement[]) {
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
          payloads.type == ElementType.RADIO ||
          payloads.type == ElementType.BACK_COLOR ||
          payloads.type == ElementType.QR_CODE ||
          payloads.type == ElementType.BAR_CODE ||
          payloads.type == ElementType.IMAGE ||
          payloads.type == ElementType.SIGNATURE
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
        item.metrics!.defaultWidth = item.metrics!.width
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
      editor.setCursorRecordData(cursorRecordData)
      // 开始渲染
      editor.render({
        isSetCursor: true,
        isComputeElment: false,
        isComputeRowAndPage: true,
        evtType,
      })
    }
  }

  /**
   * 替换动态表格整行的数据
   */
  public replaceTableRowElement(payload: any) {
    let { data, elementArr } = payload,
      cursorRecordData: any = this.editor.getCursorRecordData(),
      columns: any = cursorRecordData.tableConfigAttr.columns

    // 传进来的新值是undefined，直接返回， 但可以是空值
    if (!data || (!!data && !Object.keys(data).length) || data == undefined) return

    // 查找需要替换更新的哪一个动态表格的哪一行数据
    for (let i = 0; i < elementArr.elementList.length; i++) {
      let item: IElement = elementArr.elementList[i]
      if (!!cursorRecordData.tableId && !!item.id && item.id === cursorRecordData.tableId) {
        let curRowElementList: any = item.trArr[cursorRecordData.rowIndex!]

        for (let j: number = 0; j < curRowElementList.length; j++) {
          let curElemnt: IElement = JSON.parse(JSON.stringify(curRowElementList[j].elementList[0])),
            newElementList: IElement[] = [],
            curElemntNewVal: string = data[columns[j].prop]

          // 添加新元素
          if (!!curElemntNewVal) {
            for (let n: number = 0; n < curElemntNewVal.length; n++) {
              let newElement: IElement = {
                  ...curElemnt,
                  value: curElemntNewVal[n],
                },
                newElementObj = {
                  ...this.editor.getComputeElment().render(newElement),
                  id: generateRandomString(),
                }
              newElementList.push(newElementObj)
            }
          }

          // 是不是控件, 需要在首尾添加空间符号
          if (!!curElemnt.controlType) {
            let val1: string = curElemnt.controlType == CONTROL_TYPE.TYPE2 ? '[' : '{',
              val2: string = curElemnt.controlType == CONTROL_TYPE.TYPE2 ? ']' : '}'

            newElementList.unshift({
              ...this.editor.getComputeElment().render({ ...curElemnt, value: val1 }),
              id: generateRandomString(),
            })
            newElementList.push({
              ...this.editor.getComputeElment().render({ ...curElemnt, value: val2 }),
              id: generateRandomString(),
            })
          }

          // 结束后添加一个换行符
          newElementList.push({
            ...this.editor.getComputeElment().render({ value: WRAP }),
            id: generateRandomString(),
          })

          // 对整个单元格赋值
          curRowElementList[j].elementList = newElementList
        }
      }
    }
  }

  // 替换单个图形类的元素
  public replaceImageElement(payload: any) {
    let elementList: IElementList = this.editor.getElementList(),
      zone: string = this.editor.getEditorZone(),
      elementArr: any = elementList[zone],
      cursorData: ICursorRecordData = this.editor.getCursorRecordData(),
      newElementArr: any = elementArr

    // 如果是表格里面， 查找到是表格中多少行多少列的数据
    if (!!cursorData?.tableId) {
      let tableElement: IElement = elementArr?.elementList?.find((item: IElement) => item?.id === cursorData?.tableId)
      newElementArr = tableElement?.trArr?.[cursorData?.rowIndex!][cursorData?.colIndex!]
    }

    // 找到元素并且替换
    let index: number = newElementArr?.elementList?.findIndex((obj: IElement) => obj?.id === payload?.id)
    if (index !== -1) newElementArr?.elementList?.splice(index, 1, payload)

    // 设置从第一页渲染
    this.editor.setPageNo(0)

    // 重新渲染
    this.editor.render({ isComputeRowAndPage: true })
  }

  /**
   * 替换单个控件元素
   */
  public replaceElement(payload: any) {
    let { element, data, temlIndex, elementArr, temlIndexNo = null } = payload,
      code: string = element?.code,
      controlId: string = element?.controlId,
      interlinkKey: string[] = element?.interlinkKey,
      inheritAttr: IElement = {},
      text: string = ''

    // 传进来的新值是undefined，直接返回， 但可以是空值
    if ((typeof data === 'object' && (data.code == undefined || data.name == undefined)) || data == undefined) return

    // 查找需要替换更新的控件
    for (let i = 0; i < elementArr.elementList.length; i++) {
      let item: IElement = elementArr.elementList[i]

      if (!!item.hasOwnProperty('tempIndex')) temlIndexNo = item.tempIndex!

      // 遇到表格元素，递归循环处理表格的元素
      if (item.type === ElementType.TABLE) {
        for (let tr of item.trArr) {
          for (let td of tr) {
            this.replaceElement({ element, data, temlIndex, temlIndexNo, elementArr: td })
          }
        }
      } else if (
        // 处理替换满足条件的控件
        (temlIndexNo != null && !!item.code && temlIndexNo == temlIndex && item.code === code) ||
        (temlIndexNo == null && !!item.code && item.code === code) ||
        (temlIndexNo != null && !!item.controlId && temlIndexNo == temlIndex && item.controlId === controlId) ||
        (temlIndexNo == null && !!item.controlId && item.controlId === controlId) ||
        (temlIndexNo != null &&
          !!item.code &&
          !!interlinkKey &&
          temlIndexNo == temlIndex &&
          !!interlinkKey.includes(item.code)) ||
        (temlIndexNo == null && !!item.code && !!interlinkKey && !!interlinkKey.includes(item.code))
      ) {
        //满足删除条件的， 到了最后一个元素的时候，保留一份，因为替换的内容需要继承相关属性
        if (
          (item.code === code || item.controlId === controlId || (!!item.code && interlinkKey.includes(item.code))) &&
          (elementArr.elementList[i + 1].value === CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
            elementArr.elementList[i + 1].value === CONTROL_SYMBOL.CONTROL_TYPE_2[1])
        ) {
          inheritAttr = JSON.parse(JSON.stringify(typeof data === 'object' ? { ...item, valueAttr: data } : item))
        }

        // 满足条件的先删除
        if (
          item.value != CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
          item.value != CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
          item.value != CONTROL_SYMBOL.CONTROL_TYPE_2[0] ||
          item.value != CONTROL_SYMBOL.CONTROL_TYPE_2[1]
        ) {
          elementArr.elementList.splice(i, 1)
          i--
        }

        // 大括号包含了小括号，最后结束是大括号和小括号（}]）的情况
        if (
          item?.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
          elementArr.elementList[i + 1]?.value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]
        ) {
          break
        }

        // 删除之后，在删除的地方添加新的内容
        if (Object.keys(inheritAttr).length > 0) {
          // 根据返回结果类型处理字符串
          if (typeof data === 'object') {
            // 判断使用code作为显示值，还是name作为显示值
            text = !!inheritAttr?.isCode ? data.code : data.name
          } else {
            text = data // 如果是字符串，直接赋值
          }

          // 改变当前控件，插入新的内容没有，直接返回
          if (text == undefined) return

          let addElLen: number = !!text ? text.length : 0
          for (let j: number = 0; j < addElLen + 2; j++) {
            i++

            // 在对应的位置设置新的值
            let val: string = text[j - 1]
            if (j == 0) {
              val = inheritAttr.controlType == CONTROL_TYPE.TYPE2 ? '[' : '{'
            }
            if (j == addElLen + 1) {
              val = inheritAttr.controlType == CONTROL_TYPE.TYPE2 ? ']' : '}'
            }
            // inheritAttr.value = val

            let newElement: IElement = JSON.parse(JSON.stringify(inheritAttr))
            newElement.value = val

            let newElementObj = {
              ...this.editor.getComputeElment().render(newElement),
              id: generateRandomString(),
            }
            elementArr.elementList.splice(i, 0, newElementObj)

            // 设置鼠标在当前控件的最开始位置
            // if(j==0){
            //   this.editor.setCursorRecordData({
            //     ...this.editor.getCursorRecordData(),
            //     prevEl: newElementObj
            //   })
            // }
            // if(j==1){
            //   this.editor.setCursorRecordData({
            //     ...this.editor.getCursorRecordData(),
            //     nxetEl: newElementObj
            //   })
            // }

            if (j == addElLen + 1) inheritAttr = {}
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
  public replaceELData(element: IElement, data: string | { name: string; code: string }) {
    const cursorRecordData = this.editor.getCursorRecordData()

    let temlIndex: number | null = cursorRecordData.hasOwnProperty('temlIndex') ? Number(cursorRecordData.temlIndex) : null
    let elementList: IElementList = this.editor.getElementList()

    for (let key in elementList) {
      let elementArr: IElement[] = elementList[key]
      this.replaceElement({ element, data, temlIndex, elementArr })
    }

    // 设置从第一页渲染
    this.editor.setPageNo(0)

    // 重新渲染
    // this.editor.render({ isSetCursor: true, isComputeRowAndPage: true, evtType: EventType.INPUT })
    this.editor.render({ isComputeRowAndPage: true })
  }

  /**
   * 替换表格行数据
   * @param data 替换的行数据
   */
  public replaceTableRowData(data: any) {
    let elementList: IElementList = this.editor.getElementList()

    for (let key in elementList) {
      let elementArr: IElement[] = elementList[key]
      this.replaceTableRowElement({ data, elementArr })
    }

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
    let payloads = JSON.parse(JSON.stringify(payload as IElement))
    // 获取默认值和占位符的值
    //处理图片、条形码、二维码、签名
    if (
      payloads.type == ElementType.IMAGE ||
      payloads.type == ElementType.BAR_CODE ||
      payloads.type == ElementType.QR_CODE ||
      payloads.type == ElementType.SIGNATURE ||
      payloads.type == ElementType.TOOTH ||
      payloads.type == ElementType.MENSTRUAL ||
      payloads.type == ElementType.FETUS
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
      let values = clearInvalidStrArrSpaces(payloads.option.split('\n')), // 获取选项值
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
        let selectGroupId: string = generateRandomString()
        // 循环插入多个元素
        if (values[index].length > 1) {
          for (let n: number = 0; n < values[index].length; n++) {
            if (n == 0) {
              newElement.push({
                ...payloads, // 插入的元素属性
                controlId, // 控件ID
                controlParentId, // 控件父级控件ID
                value: '', // 插入的值
                id: generateRandomString(), // 元素ID
                isSelectIcon: true,
                width: 20,
                height: 15,
                selectGroupId,
              })
            }
            newElement.push({
              ...payloads, // 插入的元素属性
              controlId, // 控件ID
              controlParentId, // 控件父级控件ID
              value: values[index][n], // 插入的值
              id: generateRandomString(), // 元素ID
              selectGroupId,
            })
          }
        } else {
          newElement.push({
            ...payloads, // 插入的元素属性
            controlId, // 控件ID
            controlParentId, // 控件父级控件ID
            value: values[index], // 插入的值
            id: generateRandomString(), // 元素ID
            selectGroupId,
          })
        }
      }

      // 展示侧边框
      sideConfigFormUp({
        modelValue: true,
        data: { ...newElement[1] },
      })
    } else if (payloads.type == ElementType.TABLE) {
      //表格数据
      payload = { ...payload, id: generateRandomString() }
      newElement = []
      newElement.push(payload)
      // 展示侧边框
      sideConfigFormUp({
        modelValue: true,
        data: payload,
      })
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
