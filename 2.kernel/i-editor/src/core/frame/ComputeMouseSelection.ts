/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-26 10:14:16
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\frame\ComputeMouseSelection.ts
 * @Description: 计算鼠标选区的内容
 */
import { EditType } from '../../dataset/enum/EventType'
import { IMouseDowanStartData, ICursorRecordData } from '../../interface/IEditor'
import { IElementList } from '../../interface/IElementList'
import Editor from '../Editor'

export class ComputeMouseSelection {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 计算鼠标移动选区的元素
   */
  public render(payload: any): any {
    let startMouseData: IMouseDowanStartData = this.editor.getMouseDowanStartData(), // 鼠标按下的x，y轴位置
      endMouseData: IMouseDowanStartData = payload, // 鼠标按下的x，y轴位置
      elementList: IElementList = this.editor.getElementList(), // 获取所有元素的集合
      zone: string = this.editor.getEditorZone(), // 获取当前编辑区域
      curZoneElmentList = elementList[zone].elementList, // 获取当前编辑区域所有元素的集合
      cursorRecordData: ICursorRecordData = this.editor.getCursorRecordData(), // 获取光标记录数据
      curMousePosition: ICursorRecordData = this.editor
        .getCursor()
        .mousePosition({ page: endMouseData.page, x: endMouseData.loc.x, y: endMouseData.loc.y }), // 获取鼠标移动选区的元素
      currentElement = curMousePosition.currentElement,
      // curRowCoordinate: any = curMousePosition.dataSetCurrent.renderCoordinate,
      endElId: string = !!currentElement && currentElement!.id! ? currentElement!.id! : '',
      startElId: string = '',
      deltaX: number = endMouseData.loc.x - startMouseData.loc.x,
      deltaY: number = endMouseData.loc.y - startMouseData.loc.y,
      selectionELidArr: string[] | EditType.SELECT_ALL = !!this && !!this.editor ? this.editor.getSelectionELidArr() : []

    this.editor.setTableSelection({})

    if (
      !!cursorRecordData?.prevEl &&
      Object.keys(cursorRecordData?.prevEl!).length > 0 &&
      cursorRecordData?.prevEl?.id == curMousePosition?.prevEl?.id
    )
      return

    if (cursorRecordData.tableId) {
      let tableIndex = curZoneElmentList.findIndex((item: any) => item.id == cursorRecordData.tableId)
      if (cursorRecordData.colIndex == curMousePosition.colIndex && cursorRecordData.rowIndex == curMousePosition.rowIndex) {
        if (deltaY > 0) {
          // 判断鼠标向下移动的时候，有没有超过当前鼠标位置的整行高度
          startElId = deltaY > curMousePosition.h! || deltaX > 0 ? cursorRecordData.nxetEl?.id! : cursorRecordData.prevEl?.id!
        } else {
          // 判断鼠标向上移动的时候，有没有超过当前鼠标位置的整行高度
          startElId = deltaY < curMousePosition.h! || deltaX < 0 ? cursorRecordData.prevEl?.id! : cursorRecordData.nxetEl?.id!
        }
        if (!startElId || !endElId) return

        // 表格的元素集合
        curZoneElmentList =
          curZoneElmentList[tableIndex].trArr[cursorRecordData!.rowIndex!][cursorRecordData.colIndex!].elementList

        // 保存鼠标经过的元素的id
        this.editor.setSelectionELidArr(this.findElementsBetweenIds(curZoneElmentList, startElId, endElId))

        // 开始渲染
        this.editor.render({
          isSetCursor: true,
          isDrawSelection: true,
        })
      } else {
        let tableSelection = {
          tableId: '0',
          startEl: { colIndex: 0, rowIndex: 0 },
          endEl: { colIndex: 0, rowIndex: 0 },
        }

        let elementTable = curZoneElmentList[tableIndex].trArr[curMousePosition.rowIndex!][curMousePosition.colIndex!]
        if (elementTable.col && elementTable.row) {
          curMousePosition.colIndex = Number(curMousePosition.colIndex!) + Number(elementTable.col) - 1
          curMousePosition.rowIndex = Number(curMousePosition.rowIndex!) + elementTable.row - 1
        }
        tableSelection.tableId = cursorRecordData.tableId
        // 判断行索引
        if (cursorRecordData.rowIndex! >= curMousePosition.rowIndex!) {
          tableSelection.startEl.rowIndex! = Number(curMousePosition.rowIndex!)
          tableSelection.endEl.rowIndex! = Number(cursorRecordData.rowIndex!)
        } else {
          tableSelection.startEl.rowIndex! = Number(cursorRecordData.rowIndex!)
          tableSelection.endEl.rowIndex! = Number(curMousePosition.rowIndex!)
        }
        // 判断列索引
        if (cursorRecordData.colIndex! >= curMousePosition.colIndex!) {
          tableSelection.startEl.colIndex! = Number(curMousePosition.colIndex!)
          tableSelection.endEl.colIndex! = Number(cursorRecordData.colIndex!)
        } else {
          tableSelection.startEl.colIndex! = Number(cursorRecordData.colIndex!)
          tableSelection.endEl.colIndex! = Number(curMousePosition.colIndex!)
        }
        for (let a = 0; a < curZoneElmentList[tableIndex].trArr.length; a++) {
          for (let b = 0; b < curZoneElmentList[tableIndex].trArr[a].length; b++) {
            if (
              a >= tableSelection.startEl.rowIndex &&
              a <= tableSelection.endEl.rowIndex &&
              b >= tableSelection.startEl.colIndex &&
              b <= tableSelection.endEl.colIndex
            ) {
              if (curZoneElmentList[tableIndex].trArr[a][b].col) {
                tableSelection.endEl.rowIndex =
                  tableSelection.endEl.rowIndex > a + curZoneElmentList[tableIndex].trArr[a][b].row - 1
                    ? tableSelection.endEl.rowIndex
                    : a + curZoneElmentList[tableIndex].trArr[a][b].row - 1
                tableSelection.endEl.colIndex =
                  tableSelection.endEl.colIndex > b + curZoneElmentList[tableIndex].trArr[a][b].col - 1
                    ? tableSelection.endEl.colIndex
                    : b + curZoneElmentList[tableIndex].trArr[a][b].col - 1
              } else if (curZoneElmentList[tableIndex].trArr[a][b].merged) {
                let coordinates = curZoneElmentList[tableIndex].trArr[a][b].merged.split(',')
                tableSelection.startEl.rowIndex =
                  Number(coordinates[0]) < tableSelection.startEl.rowIndex
                    ? Number(coordinates[0])
                    : tableSelection.startEl.rowIndex
                tableSelection.startEl.colIndex =
                  Number(coordinates[1]) < tableSelection.startEl.colIndex
                    ? Number(coordinates[1])
                    : tableSelection.startEl.colIndex
                tableSelection.endEl.rowIndex =
                  Number(coordinates[0]) + curZoneElmentList[tableIndex].trArr[coordinates[0]][coordinates[1]].row - 1 >
                  tableSelection.endEl.rowIndex
                    ? Number(coordinates[0]) + curZoneElmentList[tableIndex].trArr[coordinates[0]][coordinates[1]].row - 1
                    : tableSelection.endEl.rowIndex
                tableSelection.endEl.colIndex =
                  Number(coordinates[1]) + curZoneElmentList[tableIndex].trArr[coordinates[0]][coordinates[1]].col - 1 >
                  tableSelection.endEl.colIndex
                    ? Number(coordinates[1]) + curZoneElmentList[tableIndex].trArr[coordinates[0]][coordinates[1]].col - 1
                    : tableSelection.endEl.colIndex
              }
            }
          }
        }
        this.editor.setTableSelection(tableSelection)
        // 开始渲染
        this.editor.render({
          isSetCursor: true,
          isDrawSelection: true,
        })
      }
    } else {
      // 如果鼠标按下不是在表格元素类， 鼠标按下移动经过表格的时候，不清除鼠标经过选中的元素，超过整个表格选中整个表格
      if (!!curMousePosition.tableId && !!selectionELidArr.length && !cursorRecordData.tableId) return

      // 计算移动差值
      // 水平移动‌：deltaX > 0 向右），deltaX < 0 向左）
      // ‌垂直移动‌：deltaY > 0 向下），deltaY < 0 向上）
      if (deltaY > 0) {
        // 判断鼠标向下移动的时候，有没有超过当前鼠标位置的整行高度
        startElId = deltaY > curMousePosition.h! || deltaX > 0 ? cursorRecordData.nxetEl?.id! : cursorRecordData.prevEl?.id!
      } else {
        // 判断鼠标向上移动的时候，有没有超过当前鼠标位置的整行高度
        startElId = deltaY < curMousePosition.h! || deltaX < 0 ? cursorRecordData.prevEl?.id! : cursorRecordData.nxetEl?.id!
      }
      if (!startElId || !endElId) return

      // 保存鼠标经过的元素的id
      this.editor.setSelectionELidArr(this.findElementsBetweenIds(curZoneElmentList, startElId, endElId))

      // 开始渲染
      this.editor.render({
        isSetCursor: true,
        isDrawSelection: true,
      })
    }
  }

  /**
   * 返回的是x，y点在不在x1,y1,x2,y2点范围之内
   */
  public isPointInRect(x: number, y: number, x1: number, y1: number, x2: number, y2: number) {
    const left = Math.min(x1, x2),
      right = Math.max(x1, x2),
      bottom = Math.min(y1, y2),
      top = Math.max(y1, y2)
    return x >= left && x <= right && y >= bottom && y <= top
  }

  public findElementsBetweenIds(arr: any, id1: string, id2: string) {
    // 查找两个ID对应的索引
    const indexA = arr.findIndex((item: any) => item.id === id1)
    const indexB = arr.findIndex((item: any) => item.id === id2)
    // 处理无效ID的情况
    if (indexA === -1 || indexB === -1) return []
    // 确定索引范围
    const [start, end] = [Math.min(indexA, indexB), Math.max(indexA, indexB)]
    // 返回包含边界且映射的ID数组
    return arr.slice(start, end + 1).map((item: any) => item.id)

    // // 查找两个ID对应的索引
    // const index1 = arr.findIndex((item: any) => item.id === id1)
    // const index2 = arr.findIndex((item: any) => item.id === id2)
    // // 处理无效ID的情况
    // if (index1 === -1 || index2 === -1) return []
    // // 确定索引范围
    // const startIndex = Math.min(index1, index2)
    // const endIndex = Math.max(index1, index2)
    // // 返回包含两个边界及其中间元素的数组
    // return arr.slice(startIndex, endIndex + 1)
  }
}
