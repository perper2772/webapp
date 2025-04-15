/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-04-09 11:20:59
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-15 15:10:10
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\rightClickOperation.ts
 * @Description: 右键操作
 */
import Editor from '../Editor'
import { ICursorRecordData } from '../../interface/IEditor'
import { IElement, IElementList } from '../../interface/IElementList'
import { TableInsertion, FormMerging, TableBorders, TableLine, TableDeletion } from '../../dataset/enum/ElementType'
import { EventType } from '../../dataset/enum/EventType'
import { IToolBar } from '../../interface/IToolBar'
import { generateRandomString } from '../../utils/generateMixed'
import { TablecellDefaultData, initialData } from '../../dataset/constant/ElasticArea'

export class RightOperation {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }
  public rightMenuOperation(item: IToolBar) {
    if (item.value == TableInsertion.INSERT_TOP_ROW || item.value == TableInsertion.INSERT_TOP_MORE_ROW) {
      this.tableInsertion({ direction: 'top', quantity: item.num ? item.num : 1, rowcol: 'row' })
    } else if (item.value == TableInsertion.INSERT_BOTTOM_ROW) {
      this.tableInsertion({ direction: 'bottom', quantity: item.num ? item.num : 1, rowcol: 'row' })
    }
  }
  public tableInsertion(payload: any) {
    let editor: Editor = this.editor, // 编辑器实例
      cursorRecordData: ICursorRecordData = editor.getcursorRecordData(), // 获取光标记录数据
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
          for (let b = 0; b < currentLine.length; b++) {
            currentLine[b].elementList = [
              {
                ...initialDatas,
                id: generateRandomString(),
              },
            ]
            if (currentLine[b].col && currentLine[b].row) {
              currentLine.merged = `${insertrows},${b}`
              currentLine[b].col = null
              currentLine[b].row = null
            }
          }
          elementArr[tableInsertion].trArr.splice(insertrows, 0, JSON.parse(JSON.stringify(currentLine)))
          elementArr[tableInsertion].rows.splice(insertrows, 0, elementArr[tableInsertion].minHeight)
        }
        cursorRecordData.rowIndex += payload.quantity
      } else if (payload.direction == 'bottom') {
        for (let a = 0; a < payload.quantity; a++) {
          for (let b = 0; b < currentLine.length; b++) {
            currentLine[b].elementList = [
              {
                ...initialDatas,
                id: generateRandomString(),
              },
            ]
            if (currentLine[b].col && currentLine[b].row) {
              currentLine.merged = `${insertrows},${b}`
              currentLine[b].col = null
              currentLine[b].row = null
            }
          }
          insertrows += a + 1
          elementArr[tableInsertion].trArr.splice(insertrows, 0, JSON.parse(JSON.stringify(perRowData)))
          elementArr[tableInsertion].rows.splice(insertrows, 0, elementArr[tableInsertion].minHeight)
        }
      }
    }
    editor.setcursorRecordData(cursorRecordData)
    // 开始渲染
    editor.render({
      isSetCursor: true,
      isComputeElment: false,
      isComputeRowAndPage: true,
      evtType: EventType.INSERT_ELMENT,
    })
  }
}
