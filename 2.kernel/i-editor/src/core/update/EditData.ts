/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-18 17:58:37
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
import { ElMessage } from 'element-plus'
export class EditData {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }
  /**
   *  @param payload 查询elementArr数组中controlId与payload相同的元素，有相同数据，则替换，没有相同数据，则插入
   */
  public editElementArr(payload: IElement) {
    let editor: Editor = this.editor,
      editorZone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(),
      elementArr: IElement[] = elementList[editorZone].elementList!,
      controlType: number = payload.controlType!,
      indexsss: number = 0,
      modifyNot: boolean = true

    // 遍历数组，查找是否有相同数据
    for (let index = 0; index < elementArr.length; index++) {
      if (elementArr[index].controlId === payload.controlId) {
        // 判断是否有文本框类型
        if (!!controlType && payload.type === ElementType.INPUT) {
          // 判断是否是同一种文本框类型
          if (controlType == elementArr[index].controlType) {
            // if (
            //   elementArr[index].value != CONTROL_SYMBOL.CONTROL_TYPE_1[0] &&
            //   elementArr[index].value != CONTROL_SYMBOL.CONTROL_TYPE_2[0] &&
            //   elementArr[index].value != CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
            //   elementArr[index].value != CONTROL_SYMBOL.CONTROL_TYPE_2[1]
            // ) {
            // 替换匹配到的元素
            elementArr[index] = { ...payload, value: elementArr[index].value, id: elementArr[index].id }
            // }
          } else {
            if (controlType == CONTROL_TYPE.TYPE1) {
              if (indexsss + 1 < index) {
                modifyNot = false
                ElMessage({
                  message: '修改失败，不能改变为花括号！',
                  type: 'warning',
                })
                break
              } else {
                indexsss = index
              }
            }

            //改变文本框类型
            if (
              elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
              elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_2[0]
            ) {
              elementArr[index].value =
                elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[0]
                  ? CONTROL_SYMBOL.CONTROL_TYPE_2[0]
                  : CONTROL_SYMBOL.CONTROL_TYPE_1[0]
              elementArr[index].controlType = payload.controlType
            } else if (
              elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
              elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]
            ) {
              elementArr[index].value =
                elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[1]
                  ? CONTROL_SYMBOL.CONTROL_TYPE_2[1]
                  : CONTROL_SYMBOL.CONTROL_TYPE_1[1]
              elementArr[index].controlType = payload.controlType
            } else {
              elementArr[index] = { ...payload, value: elementArr[index].value, id: elementArr[index].id }
            }
          }
        } else {
          if (payload.type == ElementType.DROP_DOWN_BOX && elementArr[index].format != payload.format) {
            if (elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[0]) {
              elementArr[index].format = payload.format
            } else if (elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[1]) {
              elementArr[index].format = payload.format
              payload.defaultValue = this.formatDate(payload.defaultValue, payload.format || 'yyyy-MM-dd HH:mm:ss') as string
              for (let i = 0; i < payload.defaultValue.length; i++) {
                elementArr.splice(index, 0, { ...payload, value: payload.defaultValue[i] })
                index = index + 1
              }
            } else {
              elementArr.splice(index, 1)
              index = index - 1
            }
          } else {
            elementArr[index] = { ...payload, value: elementArr[index].value, id: elementArr[index].id }
          }
        }
      }
    }
    // 判断是否重新渲染
    if (modifyNot) {
      editor.render({
        isSetCursor: true,
        isComputeElment: true,
      })
    }
  }
  //时间格式处理
  public formatDate(value: string | any, format: string) {
    if (value && format) {
      const datePattern = /(?:(\d{4})年)?(?:(\d{2})月)?(?:(\d{2})日)?(?:\s*(?:(\d{2})时)?(?:(\d{2})分)?(?:(\d{2})秒)?)?/
      const match = value.match(datePattern)
      console.log(match)
      let date = null as Date | null
      if (match[0]) {
        const [_, year = '2025', month = '01', day = '01', hour = '01', minute = '01', second = '01'] = match
        date = new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}`)
      } else {
        date = new Date(value)
      }
      const o = {
        'M+': date.getMonth() + 1, // 月份
        'd+': date.getDate(), // 日
        'H+': date.getHours(), // 小时
        'm+': date.getMinutes(), // 分
        's+': date.getSeconds(), // 秒
        'q+': Math.floor((date.getMonth() + 3) / 3), // 季度
        S: date.getMilliseconds(), // 毫秒
      } as const

      const yearMatch = format.match(/(y+)/)
      if (yearMatch) {
        format = format.replace(yearMatch[0], (date.getFullYear() + '').substr(4 - yearMatch[0].length))
      }
      Object.entries(o).forEach(([key, value]) => {
        const match = format.match(new RegExp(`(${key})`))
        if (match) {
          format = format.replace(match[0], match[0].length === 1 ? value.toString() : ('00' + value).slice(-2))
        }
      })

      // 添加对中文格式的支持
      const chineseFormatMap = {
        年: 'YYYY',
        月: 'MM',
        日: 'DD',
        时: 'HH',
        分: 'mm',
        秒: 'ss',
      }

      Object.entries(chineseFormatMap).forEach(([chineseKey, regexKey]) => {
        const match = format.match(new RegExp(`(${chineseKey})`))
        if (match) {
          const regex = new RegExp(`(${regexKey})`)
          const regexMatch = format.match(regex)
          if (regexMatch) {
            format = format.replace(
              match[0],
              regexMatch[0].length === 1
                ? o[regexKey as keyof typeof o].toString()
                : ('00' + o[regexKey as keyof typeof o]).slice(-2)
            )
          }
        }
      })
      return format
    }
  }
  public selectEdit(payload: IElement, cursorData: any) {
    let editor: Editor = this.editor, // 编辑器实例
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList! // 页眉、正文、页尾区域数据
    if (cursorData.tableId) {
      //表格类处理
      let tableInsertion = elementArr.findIndex((item) => item.id === cursorData.tableId)
      this.selectModifyData(
        payload,
        elementArr[tableInsertion].trArr[Number(cursorData.rowIndex)][Number(cursorData.colIndex)].elementList
      )
    } else {
      //正文数据处理
      this.selectModifyData(payload, elementArr)
    }
    editor.render({
      isSetCursor: true,
      isComputeElment: true,
    })
  }
  public selectModifyData(payload: IElement, elementArr: IElement[]) {
    let node = 0
    for (let index = 0; index < elementArr.length; index++) {
      if (elementArr[index].controlId && elementArr[index].controlId == payload.controlId) {
        if (payload.type == ElementType.RADIO && elementArr[index].id != payload.id) {
          elementArr[index].isSelect = false
        } else if (elementArr[index].id == payload.id) {
          if (payload.type == ElementType.CHECKBOX) {
            elementArr[index].isSelect = !elementArr[index].isSelect
          } else {
            elementArr[index].isSelect = true
          }
          node = 1
        }
      } else if (node == 1) {
        // 找到当前选中的元素之后，后面的元素就不需要再进行判断了
        break
      }
    }
  }
}
