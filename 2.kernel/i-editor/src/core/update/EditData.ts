/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-09 17:24:07
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\update\EditData.ts
 * @Description: 插入新的元素
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { ElementType } from '../../dataset/enum/ElementType'
import { EventType } from '../../dataset/enum/EventType'
import { generateRandomString } from '../../utils/generateMixed'
import { clearInvalidStrArrSpaces } from '../../utils/clearInvalidSpaces'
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
      indexsss: number = 0, // 控件范围内的索引号
      modifyNot: boolean = true,
      cursorElement = this.editor.getCursorElement(),
      cursorRecordData = this.editor.getCursorRecordData()

    if (!!payload.controlId) {
      // 设置表格里面的控件元素
      if (!!cursorRecordData.tableId) {
        let tableElementArr: IElement[] = elementArr.filter((item: IElement) => item.id == cursorRecordData.tableId)
        elementArr = tableElementArr[0].trArr[cursorRecordData.rowIndex!][cursorRecordData.colIndex!].elementList
      }

      // 遍历数组，查找是否有相同数据
      for (let index = 0; index < elementArr.length; index++) {
        // 判断修改的相同的控件，并重新设置器相关属性
        if (elementArr[index].controlId === payload.controlId) {
          indexsss = index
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
              elementArr[index] = {
                ...payload,
                value: elementArr[index].value,
                id: elementArr[index].id,
                metrics: elementArr[index].metrics,
              }
              // }
            } else {
              if (controlType == CONTROL_TYPE.TYPE1) {
                for (let a = index; a < elementArr.length; a++) {
                  if (elementArr[a].controlParentId == elementArr[index].controlId) {
                    modifyNot = false
                    ElMessage({
                      message: '修改失败，不能改变为花括号！',
                      type: 'warning',
                    })
                    break
                  } else if (elementArr[a].controlId != elementArr[index].controlId) {
                    break
                  }
                }
              }
              if (!modifyNot) break

              // 改变文本框类型
              // 判断是否是花括号类型
              if (
                elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
                elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_2[0]
              ) {
                if (elementArr[index].controlType != payload.controlType) {
                  // 替换匹配到的元素
                  elementArr[index].value =
                    elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[0]
                      ? CONTROL_SYMBOL.CONTROL_TYPE_2[0]
                      : CONTROL_SYMBOL.CONTROL_TYPE_1[0]
                  elementArr[index].controlType = payload.controlType
                }
              } else if (
                elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
                elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]
              ) {
                if (elementArr[index].controlType != payload.controlType) {
                  elementArr[index].value =
                    elementArr[index].value == CONTROL_SYMBOL.CONTROL_TYPE_1[1]
                      ? CONTROL_SYMBOL.CONTROL_TYPE_2[1]
                      : CONTROL_SYMBOL.CONTROL_TYPE_1[1]
                  elementArr[index].controlType = payload.controlType
                }
              } else {
                elementArr[index] = {
                  ...payload,
                  value: elementArr[index].value,
                  id: elementArr[index].id,
                  metrics: elementArr[index].metrics,
                }
                this.editor.setCursorElement({ ...cursorElement, optionsType: payload.controlType })
              }
            }
          } else if (!!controlType && (payload.type === ElementType.CHECKBOX || payload.type === ElementType.RADIO)) {
            // 遍历到控件最后一个的时候再设置复选框和单选框
            let element: IElement = elementArr[index]

            if (
              !!element.value &&
              (element.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] || element.value == CONTROL_SYMBOL.CONTROL_TYPE_2[1])
            ) {
              let selectValue: string[] = !!payload?.selectValue ? JSON.parse(payload?.selectValue) : [],
                option: string[] = clearInvalidStrArrSpaces(payload.option.split('\n')),
                newElmentArr: IElement[] = [],
                elData: IElement = JSON.parse(JSON.stringify(payload))

              console.log(1111111111, selectValue)

              // 删除不需要的属性
              delete elData.style
              delete elData.metrics
              delete elData.width
              delete elData.height
              delete elData.isSelectIcon

              // 设置新的选择框元素
              for (let selectItem of option) {
                let isSelect: boolean = !!selectValue.includes(selectItem),
                  newElment: IElement[] = [],
                  selectGroupId: string = generateRandomString(),
                  newElmentControlTypeIcon = editor.getComputeElment().render({
                    ...elData,
                    isSelect,
                    value: '',
                    isSelectIcon: true,
                    width: 20,
                    height: 15,
                    id: generateRandomString(),
                    selectGroupId,
                  })
                for (let val of selectItem) {
                  newElment.push(
                    editor.getComputeElment().render({
                      ...elData,
                      isSelect,
                      id: generateRandomString(),
                      value: val,
                      selectGroupId,
                    })
                  )
                }
                newElmentArr.push(newElmentControlTypeIcon, ...newElment)
              }

              // 添加空间符号
              newElmentArr.unshift(
                editor.getComputeElment().render({
                  ...elData,
                  value: element.controlType == CONTROL_TYPE.TYPE1 ? '{' : '[',
                  id: generateRandomString(),
                })
              )
              newElmentArr.push(
                editor.getComputeElment().render({
                  ...elData,
                  value: element.controlType == CONTROL_TYPE.TYPE1 ? '}' : ']',
                  id: generateRandomString(),
                })
              )

              // 在指定的位置设置单复选框的元素
              elementArr.splice(index, 1, ...newElmentArr)
              index += newElmentArr.length - 1
              break
            } else {
              elementArr.splice(index, 1)
              index--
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
              elementArr[index] = {
                ...payload,
                value: elementArr[index].value,
                id: elementArr[index].id,
                metrics: elementArr[index].metrics,
              }
              this.editor.setCursorElement({ ...cursorElement, optionsType: payload.controlType })
            }
          }
        } else if (elementArr[index].controlParentId === payload.controlId) {
          // 如果设置的是中括号，包含在中括号里面的小括号的样式需要继承中括号的样式
          let inheritStyle: any = {
            border: payload.border,
            borderColor: payload.borderColor,
            borderType: payload.borderType,
            borderWidth: payload.borderWidth,
            backgroundColor: payload.backgroundColor,
            color: payload.color,
          }
          elementArr[index] = {
            ...elementArr[index],
            ...inheritStyle,
          }
        } else if (indexsss != 0 && payload.controlId != elementArr[index].controlParentId) {
          // 遍历到控件结束之后，就不再继续遍历
          break
        }
      }
      this.editor.setCursorElement({ ...cursorElement, optionsType: payload.controlType })
    } else {
      // 设置表格里面的控件元素
      if (!!payload.id && payload.type === ElementType.TABLE) {
        for (let index = 0; index < elementArr.length; index++) {
          if (elementArr[index].id == payload.id) {
            elementArr[index] = {
              ...elementArr[index],
              ...payload,
            }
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
  /**
   * 根据用户选择的操作类型修改元素的选中状态
   *
   * 该方法主要用于处理单选框和复选框的选中状态更新逻辑它会在给定的元素数组中
   * 查找与payload匹配的元素，并根据元素类型更新其选中状态对于单选框，它会取消
   * 除当前选中项之外的所有项的选中状态对于复选框，它会切换当前项的选中状态
   *
   * @param payload 触发修改的元素信息，包含controlId和type等属性
   * @param elementArr 元素数组，包含多个待更新选中状态的元素
   */
  public selectModifyData(payload: IElement, elementArr: IElement[]) {
    // 初始化node变量，用于标记是否已找到并处理了目标元素
    let node = 0
    // 遍历元素数组，寻找与payload匹配的元素
    for (let index = 0; index < elementArr.length; index++) {
      if (node == 1) {
        // 找到当前选中的元素之后，后面的元素就不需要再进行判断了
        break
      }

      // 检查当前元素的controlId是否与payload的controlId匹配
      if (elementArr[index].controlId && elementArr[index].controlId == payload.controlId) {
        // 不管市单选框还是复选框， 只要市控件符号的都设置为false
        if (
          !!elementArr[index]?.value &&
          (CONTROL_SYMBOL.CONTROL_TYPE_1.includes(elementArr[index]?.value as string) ||
            CONTROL_SYMBOL.CONTROL_TYPE_2.includes(elementArr[index]?.value as string))
        ) {
          elementArr[index].isSelect = false
        } else if (payload.type == ElementType.RADIO && elementArr[index].selectGroupId != payload.selectGroupId) {
          // 如果是单选框且不是当前选中的元素，则取消其选中状态
          elementArr[index].isSelect = false
        } else if (elementArr[index].selectGroupId == payload.selectGroupId) {
          // 如果是复选框，则切换其选中状态；如果是其他类型，则直接选中
          if (payload.type == ElementType.CHECKBOX) {
            elementArr[index].isSelect = !elementArr[index].isSelect
          } else {
            elementArr[index].isSelect = true
          }
        }

        // 处理好当前的选择框控件后，记录以下，就不再向后找了
        if (
          !elementArr[index + 1]?.controlId ||
          !elementArr[index + 1]?.controlType ||
          (!!elementArr[index + 1].controlId && elementArr[index + 1].controlId != payload.controlId)
        ) {
          node = 1
        }
      }
    }
  }
  // 表格行处理
  public tableLineDeal(loc: any, TableLine: any, sightcing: boolean) {
    let editor: Editor = this.editor,
      { offsetX, minTopBottomMargin, headerHeight, bodyHeight } = editor.getPosition().startPosition(),
      { scale } = this.editor.getSize().getScaleEditorOption(),
      editorZone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(),
      elementArr: IElement[] = elementList[editorZone].elementList!,
      innerWidth: number = editor.getSize().getInnerWidth(),
      container: HTMLElement = editor.getContainerParentNode(),
      editorTableLine: any = container.querySelector('.editor-table-line'),
      tableInsertion = elementArr.find((item) => item.id === TableLine.tableId),
      position = 0, // 拖动线位置
      surplus = 0, // 剩余可拖动值
      positionMin = 0, // 前面可拖动值
      frontPage = 0 // 前面可拖动值
    offsetX = offsetX * scale!
    if (!TableLine.tableId) return

    if (TableLine.colsIndex != -1) {
      //原始位置
      let positions =
        TableLine.colsIndex == 0
          ? tableInsertion!.cols[TableLine.colsIndex] * scale!
          : tableInsertion!.cols.reduce(
              (acc: any, currVal: any, idx: number) => (idx > TableLine.colsIndex ? acc : acc + currVal * scale!),
              0
            )
      // 最小值 当前位置前单元格宽度
      positionMin =
        TableLine.colsIndex == 0
          ? tableInsertion!.minWidth! * scale!
          : tableInsertion!.cols.reduce(
              (acc: any, currVal: any, idx: number) => (idx > TableLine.colsIndex - 1 ? acc : acc + currVal * scale!),
              tableInsertion!.minWidth! * scale!
            )
      if (tableInsertion!.cols.length == TableLine.colsIndex + 1) {
        // 剩余值
        surplus = innerWidth * scale! - positions
        //offsetX 拖动线位置
        if (offsetX + positionMin > loc.x) {
          position = positionMin
        } else {
          position = surplus > loc.x - (offsetX + positions) ? positions + (loc.x - (offsetX + positions)) : positions + surplus
        }
        if (sightcing) {
          tableInsertion!.cols[TableLine.colsIndex] =
            (offsetX + position - (offsetX + positionMin - tableInsertion!.minWidth! * scale!)) / scale!
        }
      } else {
        // 剩余值
        surplus = tableInsertion!.cols[TableLine.colsIndex + 1] * scale! - tableInsertion!.minWidth! * scale!
        if (offsetX + positionMin > loc.x) {
          position = positionMin
        } else {
          position = surplus > loc.x - (offsetX + positions) ? positions + (loc.x - (offsetX + positions)) : positions + surplus
        }
        if (sightcing) {
          tableInsertion!.cols[TableLine.colsIndex] =
            (offsetX + position - (offsetX + positionMin - tableInsertion!.minWidth! * scale!)) / scale!
          tableInsertion!.cols[TableLine.colsIndex + 1] =
            tableInsertion!.cols[TableLine.colsIndex + 1] - (position - positions) / scale!
        }
      }
    } else if (TableLine.rowsIndex != -1) {
      let renderHeight: number = minTopBottomMargin + headerHeight, // 每页绘制的高度，包括最小的上下边距和页眉高度
        { pageGap } = this.editor.getSize().getScaleEditorOption(),
        pageFeedHeight: number = minTopBottomMargin + headerHeight + bodyHeight, // 一页的可用绘制高度，包括边距、页眉和正文高度
        PageHeight: number = this.editor.getSize().getHeight() + pageGap!, // 一页的总高度，包括页面间隔
        //原始位置
        positions = tableInsertion!.DrawHeight[TableLine.rowsIndex].renderHeight!

      //缩放处理
      pageFeedHeight = pageFeedHeight * scale!
      PageHeight = PageHeight * scale!
      positions = positions * scale!
      // 最小值 当前位置前单元格高度
      if (TableLine.rowsIndex == 0) {
        // 此表格第一行
        if (
          tableInsertion!.trArr[0][0].rowList[0].renderCoordinate.startPage - 1 ==
          tableInsertion!.DrawHeight[TableLine.rowsIndex].currentPage
        ) {
          positionMin = tableInsertion!.trArr[0][0].rowList[0].renderCoordinate.startY + tableInsertion!.minHeight!
        } else {
          positionMin = renderHeight
        }
      } else if (
        tableInsertion!.DrawHeight[TableLine.rowsIndex - 1].currentPage ==
        tableInsertion!.DrawHeight[TableLine.rowsIndex].currentPage
      ) {
        //前一行与选中行在同一页
        positionMin = tableInsertion!.DrawHeight[TableLine.rowsIndex - 1].renderHeight + tableInsertion!.minHeight!
      } else if (
        tableInsertion!.DrawHeight[TableLine.rowsIndex - 1].currentPage <
        tableInsertion!.DrawHeight[TableLine.rowsIndex].currentPage
      ) {
        positionMin = renderHeight
      }
      surplus = pageFeedHeight //最高高度
      if (loc.y > surplus) {
        position = surplus
      } else if (loc.y < positionMin * scale!) {
        position = positionMin * scale!
      } else {
        position = loc.y
      }
      frontPage = PageHeight * tableInsertion!.DrawHeight[TableLine.rowsIndex].currentPage
      if (sightcing) {
        tableInsertion!.rows[TableLine.rowsIndex] =
          (tableInsertion!.rows[TableLine.rowsIndex] * scale! + (position - positions)) / scale!
      }
    }
    //sightcing   是否渲染
    if (sightcing) {
      editor.setPageNo(tableInsertion!.DrawHeight[0].startCurrentPage)
      editorTableLine.style.display = 'none'

      let cursorRecordData = Object.keys(editor.getCursorRecordData()).length > 0

      // 开始渲染
      editor.render({
        isSetCursor: cursorRecordData,
        isComputeElment: false,
        isComputeRowAndPage: true,
        evtType: EventType.INPUT,
      })
    } else {
      editorTableLine.style.display = 'block'
      if (TableLine.colsIndex != -1) {
        editorTableLine.style.height = '100%'
        editorTableLine.style.width = '0px'
        editorTableLine.style.left = offsetX + position + 'px'
        editorTableLine.style.top = '0px'
        editorTableLine.style.borderTop = '0px'
        editorTableLine.style.borderLeft = '1px dashed var(--black)'
      } else if (TableLine.rowsIndex != -1) {
        editorTableLine.style.height = '0px'
        editorTableLine.style.width = '100%'
        editorTableLine.style.left = '0px'
        editorTableLine.style.top = frontPage + position + 'px'
        editorTableLine.style.borderLeft = '0px'
        editorTableLine.style.borderTop = '1px dashed var(--black)'
      }
    }
  }
}
