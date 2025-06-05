/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-04-09 11:20:59
 * @LastEditors: actor
 * @LastEditTime: 2025-05-27 18:01:45
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\update\RightOperation.ts
 * @Description: 右键操作
 */
import Editor from '../Editor'
import { ICursorRecordData } from '../../interface/IEditor'
import { IElement, IElementList } from '../../interface/IElementList'
import {
  TableInsertion,
  FormMerging,
  TableBorders,
  TableLine,
  TableDeletion,
  RightClickOperation,
} from '../../dataset/enum/ElementType'
import { EventType } from '../../dataset/enum/EventType'
import { IToolBar } from '../../interface/IToolBar'
import { generateRandomString } from '../../utils/generateMixed'
import { TablecellDefaultData, initialData } from '../../dataset/constant/ElasticArea'
import { Clipboard } from '../../core/clipboard/Clipboard'

export class RightOperation {
  private editor: Editor
  private clipboard: Clipboard
  constructor(editor: Editor) {
    this.editor = editor
    this.clipboard = new Clipboard(this.editor) // 剪切板
  }
  public rightMenuOperation(item: IToolBar) {
    if (item.value == TableInsertion.INSERT_TOP_ROW || item.value == TableInsertion.INSERT_TOP_MORE_ROW) {
      // 上方插N行
      this.tableInsertion({ direction: 'top', quantity: item.num ? item.num : 1, rowcol: 'row' })
    } else if (item.value == TableInsertion.INSERT_BOTTOM_ROW || item.value == TableInsertion.INSERT_BOTTOM_MORE_ROW) {
      // 下方插N行
      this.tableInsertion({ direction: 'bottom', quantity: item.num ? item.num : 1, rowcol: 'row' })
    } else if (item.value == TableInsertion.INSERT_LEFT_COL || item.value == TableInsertion.INSERT_LEFT_MORE_COL) {
      // 左方插N列
      this.tableInsertion({ direction: 'left', quantity: item.num ? item.num : 1, rowcol: 'col' })
    } else if (item.value == TableInsertion.INSERT_RIGHT_COL || item.value == TableInsertion.INSERT_RIGHT_MORE_COL) {
      // 右方插N列
      this.tableInsertion({ direction: 'right', quantity: item.num ? item.num : 1, rowcol: 'col' })
    } else if (
      item.value == FormMerging.TABLE_MERGE_CELL ||
      item.value == FormMerging.TABLE_CANCEL_MERGE_CELL ||
      item.value == FormMerging.MERGE_Right ||
      item.value == FormMerging.MERGE_BOTTOM
    ) {
      // 合并单元格
      this.tableMerging(item)
    } else if (
      item.value == TableLine.TABLE_FORWARD_SLASH_LINE ||
      item.value == TableLine.TABLE_BACK_SLASH_LINE ||
      item.value == TableLine.TABLE_MIDDLE_FORWARD_SLASH_LINE ||
      item.value == TableLine.TABLE_MIDDLE_BACKSLASH_LINE ||
      item.value == TableLine.TOP_LEFT_DOUBLE_LINE ||
      item.value == TableLine.TOP_RIGHT_DOUBLE_LINE ||
      item.value == TableLine.BOTTOM_LEFT_DOUBLE_LINE ||
      item.value == TableLine.BOTTOM_RIGHT_DOUBLE_LINE
    ) {
      // 表格插入线
      this.tableLineDeal(item)
    } else if (
      item.value == TableDeletion.DELETE_TABLE ||
      item.value == TableDeletion.DELETE_TABLE_ROW ||
      item.value == TableDeletion.DELETE_TABLE_COL ||
      item.value == TableDeletion.CLEAR_TABLE_CELL
    ) {
      // 删除表格行、列
      this.tableDeletion(item)
    } else if (
      item.value == TableBorders.TABLE_All_BORDER ||
      item.value == TableBorders.TABLE_NO_BORDER ||
      item.value == TableBorders.TABLE_OUTSIDE_BORDER ||
      item.value == TableBorders.TABLE_INSIDE_BORDER
    ) {
      // 表格边框
      this.tableBorders(item)
    } else if (item.value == RightClickOperation.SELECT_ALL) {
      // 全选
      this.clipboard.selectAll()
    } else if (item.value == RightClickOperation.COPY) {
      // 复制
      this.clipboard.copy()
    } else if (item.value == RightClickOperation.PASTE) {
      // 粘贴
      this.clipboard.paste()
    } else if (item.value == RightClickOperation.SHEAR) {
      // 剪切
      this.clipboard.shear()
    }
  }
  // 表格插入行、列
  public tableInsertion(payload: any) {
    let editor: Editor = this.editor, // 编辑器实例
      cursorRecordData: ICursorRecordData = editor.getCursorRecordData(), // 获取光标记录数据
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList!, // 页眉、正文、页尾区域数据
      initialDatas = editor.getComputeElment().render(initialData), // 返回的是scale放大或者缩小下行间距为1测量的文本信息
      tableInsertion: number = 0
    if (cursorRecordData.tableId) {
      tableInsertion = elementArr.findIndex((item) => item.id === cursorRecordData.tableId)
    }
    // 表格插入行
    if (payload.rowcol == 'row') {
      let perRowData: any = [],
        insertrows: number = cursorRecordData.rowIndex as number,
        // 表格当前行
        currentLine = JSON.parse(JSON.stringify(elementArr[tableInsertion].trArr[insertrows]))
      //上方插入
      if (payload.direction == 'top') {
        for (let a = 0; a < payload.quantity; a++) {
          let merge: string[] = [], //不需要处理的合并单元格
            merges: string[] = [] //需要处理的合并单元格

          perRowData.length = 0
          for (let b = 0; b < currentLine.length; b++) {
            let newRowData: any = JSON.parse(JSON.stringify(TablecellDefaultData))
            newRowData.elementList = [
              {
                ...initialDatas,
                id: generateRandomString(),
              },
            ]
            //当前拷贝单元格是否是合并单元格 第一个点
            if (currentLine[b].col && currentLine[b].row) {
              merge.push(`${insertrows},${b}`)
            }
            let exist = 0
            let exists = 0
            if (currentLine[b].merged) {
              //当前单元格是合并单元格  第一行，往上插入，侧不需要合并属性
              exist = merge.findIndex((item) => item == currentLine[b].merged)
              if (exist == -1) {
                newRowData.merged = currentLine[b].merged
                //保存本行有合并的数据
                exists = merges.findIndex((item) => item == currentLine[b].merged)
                //如果不存在，则保存
                if (exists == -1) {
                  //找到当前合并单元格数据，给合并第一坐标  增加合并row + 1
                  let coordinates = currentLine[b].merged.split(',')
                  elementArr[tableInsertion].trArr[coordinates[0]][coordinates[1]].row += 1
                  //保存合并单元格数据
                  merges.push(currentLine[b].merged)
                }
              }
            }
            perRowData.push(JSON.parse(JSON.stringify(newRowData))) // 单元格数据
          }
          elementArr[tableInsertion].trArr.splice(insertrows, 0, JSON.parse(JSON.stringify(perRowData)))
          elementArr[tableInsertion].rows.splice(insertrows, 0, elementArr[tableInsertion].minHeight)
        }
        cursorRecordData.rowIndex += payload.quantity
      } else if (payload.direction == 'bottom') {
        for (let a = 0; a < payload.quantity; a++) {
          let merges: string[] = [] //需要处理的合并单元格
          perRowData.length = 0

          for (let b = 0; b < currentLine.length; b++) {
            let newRowData: any = JSON.parse(JSON.stringify(TablecellDefaultData))
            newRowData.elementList = [
              {
                ...initialDatas,
                id: generateRandomString(),
              },
            ]
            if (currentLine[b].col && currentLine[b].row) {
              newRowData.merged = `${insertrows},${b}`
              elementArr[tableInsertion].trArr[insertrows][b].row += 1
              merges.push(currentLine[b].merged)
            }
            if (currentLine[b].merged) {
              newRowData.merged = currentLine[b].merged
              //保存本行有合并的数据
              let exists = merges.findIndex((item) => item == currentLine[b].merged)
              //如果不存在，则保存
              if (exists == -1) {
                //找到当前合并单元格数据，给合并第一坐标  增加合并row + 1
                let coordinates = currentLine[b].merged.split(',')
                elementArr[tableInsertion].trArr[coordinates[0]][coordinates[1]].row += 1
                //保存合并单元格数据
                merges.push(currentLine[b].merged)
              }
            }
            perRowData.push(JSON.parse(JSON.stringify(newRowData))) // 单元格数据
          }
          insertrows += 1
          elementArr[tableInsertion].trArr.splice(insertrows, 0, JSON.parse(JSON.stringify(perRowData)))
          elementArr[tableInsertion].rows.splice(insertrows, 0, elementArr[tableInsertion].minHeight)
        }
      }
    } else if (payload.rowcol == 'col') {
      let tableElement: IElement = JSON.parse(JSON.stringify(elementArr[tableInsertion])),
        insertrows: number = cursorRecordData.colIndex as number,
        currentLineWidth: number = tableElement.cols[insertrows], //当前列宽
        innerWidth: number = this.editor.getSize().getInnerWidth() as number // 当前光标所在区域宽度
      if (payload.direction == 'left') {
        for (let a = 0; a < payload.quantity; a++) {
          let merge: string[] = [], //不需要处理的合并单元格
            merges: string[] = [] //需要处理的合并单元格
          for (let b = 0; b < tableElement.trArr.length; b++) {
            let newRowData: any = JSON.parse(JSON.stringify(TablecellDefaultData))
            newRowData.elementList = [
              {
                ...initialDatas,
                id: generateRandomString(),
              },
            ]
            //当前拷贝单元格是否是合并单元格 第一个点
            if (tableElement.trArr[b][insertrows].col && tableElement.trArr[b][insertrows].row) {
              merge.push(`${insertrows},${b}`)
            }
            let exist = 0
            let exists = 0
            if (tableElement.trArr[b][insertrows].merged) {
              //当前单元格是合并单元格  第一行，往上插入，侧不需要合并属性
              exist = merge.findIndex((item) => item == tableElement.trArr[b][insertrows].merged)
              if (exist == -1) {
                newRowData.merged = tableElement.trArr[b][insertrows].merged
                //保存本行有合并的数据
                exists = merges.findIndex((item) => item == tableElement.trArr[b][insertrows].merged)
                //如果不存在，则保存
                if (exists == -1) {
                  //找到当前合并单元格数据，给合并第一坐标  增加合并row + 1
                  let coordinates = tableElement.trArr[b][insertrows].merged.split(',')
                  elementArr[tableInsertion].trArr[coordinates[0]][coordinates[1]].col += 1
                  //保存合并单元格数据
                  merges.push(tableElement.trArr[b][insertrows].merged)
                }
              }
            }
            elementArr[tableInsertion].trArr[b].splice(insertrows, 0, JSON.parse(JSON.stringify(newRowData)))
          }
          elementArr[tableInsertion].cols.splice(insertrows, 0, currentLineWidth)
        }
        cursorRecordData.colIndex += payload.quantity
      } else if (payload.direction == 'right') {
        for (let a = 0; a < payload.quantity; a++) {
          let merges: string[] = [] //需要处理的合并单元格
          for (let b = 0; b < tableElement.trArr.length; b++) {
            let newRowData: any = JSON.parse(JSON.stringify(TablecellDefaultData))
            newRowData.elementList = [
              {
                ...initialDatas,
                id: generateRandomString(),
              },
            ]
            //当前拷贝单元格是否是合并单元格 第一个点
            if (tableElement.trArr[b][insertrows].col && tableElement.trArr[b][insertrows].row) {
              newRowData.merged = `${insertrows},${b}`
              elementArr[tableInsertion].trArr[insertrows][b].col += 1
              merges.push(newRowData.merged)
            }

            if (tableElement.trArr[b][insertrows].merged) {
              newRowData.merged = tableElement.trArr[b][insertrows].merged
              //保存本行有合并的数据
              let exists = merges.findIndex((item) => item == tableElement.trArr[b][insertrows].merged)
              //如果不存在，则保存
              if (exists == -1) {
                //找到当前合并单元格数据，给合并第一坐标  增加合并row + 1
                let coordinates = tableElement.trArr[b][insertrows].merged.split(',')
                elementArr[tableInsertion].trArr[coordinates[0]][coordinates[1]].col += 1
                //保存合并单元格数据
                merges.push(tableElement.trArr[b][insertrows].merged)
              }
            }
            elementArr[tableInsertion].trArr[b].splice(insertrows + 1, 0, JSON.parse(JSON.stringify(newRowData)))
          }
          elementArr[tableInsertion].cols.splice(insertrows + 1, 0, currentLineWidth)
        }
      }
      let cols = elementArr[tableInsertion].cols.reduce((acc: any, currVal: any) => acc + currVal),
        evenNumbers: number[] = elementArr[tableInsertion].cols.filter((number: number) => number > tableElement!.minWidth!), //大于最小列宽的列
        differenceValue: number = (cols - innerWidth) / (evenNumbers.length + payload.quantity), //平均差值，大约最小值的数
        residueValue: number = 0
      if (innerWidth < cols) {
        residueValue = cols - innerWidth
        for (let index = 0; index < elementArr[tableInsertion].cols.length; index++) {
          if (elementArr[tableInsertion].cols[index] > tableElement!.minWidth!) {
            if (elementArr[tableInsertion].cols[index] < tableElement!.minWidth! + differenceValue) {
              residueValue -= elementArr[tableInsertion].cols[index] - tableElement!.minWidth! // 差值 减去当前列宽
              elementArr[tableInsertion].cols[index] = tableElement!.minWidth! // 等于最小值
            }
          }
        }
        evenNumbers = elementArr[tableInsertion].cols.filter((number: number) => number > tableElement!.minWidth!) //大于最小列宽的列
        differenceValue = residueValue / evenNumbers.length
        for (let index = 0; index < elementArr[tableInsertion].cols.length; index++) {
          if (elementArr[tableInsertion].cols[index] > tableElement!.minWidth!) {
            elementArr[tableInsertion].cols[index] -= differenceValue
          }
        }
      }
    }
    editor.setCursorRecordData(cursorRecordData)
    editor.setPageNo(elementArr[tableInsertion].DrawHeight[0].startCurrentPage) // 设置开始渲染的页码
    // // 开始渲染
    editor.render({
      isSetCursor: true,
      isComputeElment: false,
      isComputeRowAndPage: true,
      evtType: EventType.INSERT_ELMENT,
    })
  }
  // 表格合并
  public tableMerging(payload: any) {
    let editor: Editor = this.editor, // 编辑器实例
      tableSelection = this.editor.getTableSelection(), // 表格选区数据
      cursorRecordData: ICursorRecordData = editor.getCursorRecordData(), // 获取光标记录数据
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList!, // 页眉、正文、页尾区域数据
      tableInsertion: number = 0
    if (cursorRecordData.tableId) {
      tableInsertion = elementArr.findIndex((item) => item.id === cursorRecordData.tableId)
    }
    let elementTable: IElement = elementArr[tableInsertion] // 当前表格数据

    if (payload.value == FormMerging.TABLE_MERGE_CELL) {
      // 合并单元格
      for (let a = 0; a < elementTable.trArr.length; a++) {
        for (let b = 0; b < elementTable.trArr[a].length; b++) {
          if (a == tableSelection.startEl.rowIndex && b == tableSelection.startEl.colIndex) {
            elementTable.trArr[a][b].col = tableSelection.endEl.colIndex - tableSelection.startEl.colIndex + 1
            elementTable.trArr[a][b].row = tableSelection.endEl.rowIndex - tableSelection.startEl.rowIndex + 1
          } else if (
            a >= tableSelection.startEl.rowIndex &&
            a <= tableSelection.endEl.rowIndex &&
            b >= tableSelection.startEl.colIndex &&
            b <= tableSelection.endEl.colIndex
          ) {
            elementTable.trArr[a][b].merged = `${tableSelection.startEl.rowIndex},${tableSelection.startEl.colIndex}`
            //删除被合并的单元格元素，剩最后一个换行符
            elementTable.trArr[a][b].elementList.splice(0, elementTable.trArr[a][b].elementList.length - 1)
          }
        }
      }
    } else if (payload.value == FormMerging.TABLE_CANCEL_MERGE_CELL) {
      // 取消合并单元格
      let col = elementTable.trArr[cursorRecordData.rowIndex!][cursorRecordData.colIndex!].col
      let row = elementTable.trArr[cursorRecordData.rowIndex!][cursorRecordData.colIndex!].row
      for (let a = 0; a < elementTable.trArr.length; a++) {
        for (let b = 0; b < elementTable.trArr[a].length; b++) {
          if (a == cursorRecordData.rowIndex && b == cursorRecordData.colIndex) {
            elementTable.trArr[a][b].col = null
            elementTable.trArr[a][b].row = null
          } else if (
            a >= Number(cursorRecordData.rowIndex!) &&
            a <= cursorRecordData.rowIndex + row - 1 &&
            b >= Number(cursorRecordData.colIndex) &&
            b <= cursorRecordData.colIndex + col - 1
          ) {
            elementTable.trArr[a][b].merged = null
          }
        }
      }
    } else if (payload.value == FormMerging.MERGE_Right) {
      // 向右合并
      for (let a = 0; a < elementTable.trArr.length; a++) {
        for (let b = 0; b < elementTable.trArr[a].length; b++) {
          if (a == cursorRecordData.rowIndex && b == cursorRecordData.colIndex) {
            elementTable.trArr[a][b].col = 2
            elementTable.trArr[a][b].row = elementTable.trArr[a][b].row ? elementTable.trArr[a][b].row : 1
          } else if (
            a >= Number(cursorRecordData.rowIndex) &&
            a <=
              cursorRecordData.rowIndex +
                elementTable.trArr[Number(cursorRecordData.rowIndex!)][Number(cursorRecordData.colIndex)].row -
                1 &&
            b >= Number(cursorRecordData.colIndex) &&
            b <=
              cursorRecordData.colIndex +
                elementTable.trArr[Number(cursorRecordData.rowIndex!)][Number(cursorRecordData.colIndex)].col -
                1
          ) {
            elementTable.trArr[a][b].merged = `${cursorRecordData.rowIndex},${cursorRecordData.colIndex}`
          }
        }
      }
    } else if (payload.value == FormMerging.MERGE_BOTTOM) {
      // 向下合并
      for (let a = 0; a < elementTable.trArr.length; a++) {
        for (let b = 0; b < elementTable.trArr[a].length; b++) {
          if (a == cursorRecordData.rowIndex && b == cursorRecordData.colIndex) {
            elementTable.trArr[a][b].col = elementTable.trArr[a][b].col ? elementTable.trArr[a][b].col : 1
            elementTable.trArr[a][b].row = 2
          } else if (
            a >= Number(cursorRecordData.rowIndex) &&
            a <=
              cursorRecordData.rowIndex +
                elementTable.trArr[Number(cursorRecordData.rowIndex!)][Number(cursorRecordData.colIndex)].row -
                1 &&
            b >= Number(cursorRecordData.colIndex) &&
            b <=
              cursorRecordData.colIndex +
                elementTable.trArr[Number(cursorRecordData.rowIndex!)][Number(cursorRecordData.colIndex)].col -
                1
          ) {
            elementTable.trArr[a][b].merged = `${cursorRecordData.rowIndex},${cursorRecordData.colIndex}`
          }
        }
      }
    }
    editor.setPageNo(elementTable.DrawHeight[0].startCurrentPage) // 设置开始渲染的页码
    // // 开始渲染
    editor.render({
      isSetCursor: true,
      isComputeElment: false,
      isComputeRowAndPage: true,
      evtType: EventType.INSERT_ELMENT,
    })
  }
  // 设置当前单元格特殊线样式
  public tableLineDeal(lpayload: any) {
    let editor: Editor = this.editor, // 编辑器实例
      // tableSelection = this.editor.getTableSelection(), // 表格选区数据
      cursorRecordData: ICursorRecordData = editor.getCursorRecordData(), // 获取光标记录数据
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList!, // 页眉、正文、页尾区域数据
      tableInsertion: number = 0
    if (cursorRecordData.tableId) {
      tableInsertion = elementArr.findIndex((item) => item.id === cursorRecordData.tableId)
    }
    //设置当前单元格特殊线样式
    elementArr[tableInsertion].trArr[cursorRecordData.rowIndex!][cursorRecordData.colIndex!].specialLine = lpayload.value
    editor.render({
      isSetCursor: true,
      isComputeElment: false,
      isComputeRowAndPage: true,
      evtType: EventType.INSERT_ELMENT,
    })
  }
  //删除表格行、列
  public tableDeletion(payload: any) {
    let editor: Editor = this.editor, // 编辑器实例
      container: HTMLElement = this.editor.getContainerParentNode(),
      editorCursor: any = container.querySelector('.editor-cursor'),
      tableSelection = this.editor.getTableSelection(), // 表格选区数据
      cursorRecordData: ICursorRecordData = editor.getCursorRecordData(), // 获取光标记录数据
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList!,
      tableInsertion: number = 0
    if (cursorRecordData.tableId) {
      tableInsertion = elementArr.findIndex((item) => item.id === cursorRecordData.tableId)
    }

    if (payload.value == TableDeletion.DELETE_TABLE) {
      // 删除表格
      elementArr.splice(tableInsertion, 1)
    } else if (payload.value == TableDeletion.DELETE_TABLE_ROW) {
      let rowIndex = cursorRecordData.rowIndex
      let quantity = 1
      // 删除表格行
      if (Object.keys(tableSelection).length > 0) {
        rowIndex = tableSelection.startEl.rowIndex!
        quantity = tableSelection.endEl.rowIndex! - tableSelection.startEl.rowIndex! + 1
      }
      if (elementArr[tableInsertion].trArr.length <= quantity) {
        //选中全部行 删除表格
        elementArr.splice(tableInsertion, 1)
      } else {
        //执行删除选择行
        elementArr[tableInsertion].rows.splice(rowIndex, quantity)
        elementArr[tableInsertion].trArr.splice(rowIndex, quantity)
      }
    } else if (payload.value == TableDeletion.DELETE_TABLE_COL) {
      let colIndex = cursorRecordData.colIndex
      let quantity = 1
      // 删除表格列
      if (Object.keys(tableSelection).length > 0) {
        colIndex = tableSelection.startEl.colIndex!
        quantity = tableSelection.endEl.colIndex! - tableSelection.startEl.colIndex! + 1
      }

      if (elementArr[tableInsertion].cols.length <= quantity) {
        //选中全部列 删除表格
        elementArr.splice(tableInsertion, 1)
      } else {
        //执行删除选择列
        elementArr[tableInsertion].cols.splice(colIndex, quantity)
        for (let index = 0; index < elementArr[tableInsertion].trArr.length; index++) {
          elementArr[tableInsertion].trArr[index].splice(colIndex, quantity)
        }
      }
    } else if (payload.value == TableDeletion.CLEAR_TABLE_CELL) {
      //清空表格
      for (let a = 0; a < elementArr[tableInsertion].trArr.length; a++) {
        for (let b = 0; b < elementArr[tableInsertion].trArr[a].length; b++) {
          elementArr[tableInsertion].trArr[a][b].elementList.splice(
            0,
            elementArr[tableInsertion].trArr[a][b].elementList.length - 1
          )
          elementArr[tableInsertion].trArr[a][b] = {
            elementList: elementArr[tableInsertion].trArr[a][b].elementList,
          }
        }
      }
    }
    this.editor.setTableSelection({})
    editorCursor.style.display = 'none'
    editor.render({
      isSetCursor: true,
      isComputeElment: false,
      isComputeRowAndPage: true,
    })
  }
  public tableBorders(payload: any) {
    let editor: Editor = this.editor, // 编辑器实例
      cursorRecordData: ICursorRecordData = editor.getCursorRecordData(), // 获取光标记录数据
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementArr: IElement[] = elementList[editorZone].elementList!,
      tableInsertion: number = 0
    if (cursorRecordData.tableId) {
      tableInsertion = elementArr.findIndex((item) => item.id === cursorRecordData.tableId)
    }
    elementArr[tableInsertion].borderType = payload.value
    editor.render({
      isSetCursor: true,
      isComputeElment: false,
      isComputeRowAndPage: true,
    })
  }
}
