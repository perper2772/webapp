/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-04-09 11:20:59
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-15 16:54:43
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
    } else if (item.value == TableInsertion.INSERT_BOTTOM_ROW || item.value == TableInsertion.INSERT_BOTTOM_MORE_ROW) {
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
