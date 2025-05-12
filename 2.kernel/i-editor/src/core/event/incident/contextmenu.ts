/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-19 16:44:43
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-23 16:16:46
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\contextmenu.ts
 * @Description: 右键点击事件
 */
import { CanvasEvent } from '../CanvasEvent'

import { alterDropDownBoxs } from '../../../core/module/popup'
import { general, unselectedTable } from '../../../dataset/mock/rightMenuData'
import { IElementList } from '../../../interface/IElementList'
import { EventType } from '../../../dataset/enum/EventType'
import { IconClass } from '../../../dataset/enum/IconClass'
import { IEditorToolBar } from '../../../interface/IToolBar'
import {
  RightClickOperation,
  TableInsertion,
  FormMerging,
  TableBorders,
  TableLine,
  TableDeletion,
} from '../../../dataset/enum/ElementType'

/**
 * 右键事件
 * @param evt MouseEvent - 鼠标事件对象
 * @param host CanvasEvent - 画布事件对象
 */
export function contextmenu(evt: MouseEvent, host: CanvasEvent) {
  let editor: any = (host as any).editor,
    container: HTMLDivElement = editor.getContainerParentNode(),
    editorCursor: any = container.querySelector('.editor-cursor'),
    loc: any = editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement),
    curLoc: any,
    page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string),
    cursorRecordData: any,
    dropDownShow: any = { modelValue: true, mousePosition: evt, data: [] },
    generals: IEditorToolBar = JSON.parse(JSON.stringify(general)), // 默认通用菜单
    unselectedTables: IEditorToolBar = JSON.parse(JSON.stringify(unselectedTable)), // 表格菜单
    elementList: IElementList = editor.getElementList(), // 获取所有元素的集合
    tableSelection = editor.getTableSelection(), // 表格选区数据
    zone: string = editor.getEditorZone(), // 获取当前编辑区域
    curZoneElmentList = elementList[zone].elementList // 获取当前编辑区域所有元素的集合

  // 设置鼠标按下x，y轴的位置以及页码信息
  editor.setMouseDowanStartData({ loc, page })
  // 设置页码
  editor.setPageNo(page)

  // 获取当前页码的鼠标的位置
  curLoc = editor.getCursor().getCursorPosition({ x: loc.x, y: loc.y, evtType: EventType.CONTEXTMENU })

  if (!!editorCursor && !!curLoc && Object.keys(curLoc).length > 0) {
    editorCursor.style.display = 'block'
    editorCursor.style.top = curLoc.y + 'px'
    editorCursor.style.left = curLoc.x + 'px'
    editorCursor.style.height = curLoc.h + 'px'

    // 通过textarea输入框来聚焦
    setTimeout(() => {
      editor.getCursor().getTextareaFocus(curLoc.x, curLoc.y, curLoc.h)
    })
  } else {
    editorCursor.style.display = 'none'
  }
  cursorRecordData = editor.getCursorRecordData()
  //右键菜单数据设置
  if (cursorRecordData.tableId) {
    let tableIndex = curZoneElmentList.findIndex((item: any) => item.id == cursorRecordData.tableId)
    dropDownShow.data = dropDownShow.data.concat(generals, unselectedTables)
    // 获取合并的索引
    let MERG = dropDownShow.data.findIndex((item: any) => item.value == FormMerging.MERG)
    let tableLine = dropDownShow.data.findIndex((item: any) => item.value == TableLine.TABLE_INSIDE_LINE)
    //获取向右合并
    let mergeRight = dropDownShow.data[MERG].children.findIndex((item: any) => item.value == FormMerging.MERGE_Right)
    //获取向下合并
    let mergeBottom = dropDownShow.data[MERG].children.findIndex((item: any) => item.value == FormMerging.MERGE_BOTTOM)
    if (
      curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex][cursorRecordData.colIndex].col &&
      curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex][cursorRecordData.colIndex].col != null
    ) {
      // 禁用向右合并
      dropDownShow.data[MERG].children[mergeRight].forbidden = true
      // 禁用向下合并
      dropDownShow.data[MERG].children[mergeBottom].forbidden = true
    } else {
      if (curZoneElmentList[tableIndex].trArr.length - 1 < cursorRecordData.rowIndex + 1) {
        // 禁用向下合并
        dropDownShow.data[MERG].children[mergeBottom].forbidden = true
      } else {
        if (
          (curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex + 1][cursorRecordData.colIndex].row &&
            curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex + 1][cursorRecordData.colIndex].row != null) ||
          (curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex + 1][cursorRecordData.colIndex].merged &&
            curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex + 1][cursorRecordData.colIndex].merged != null)
        ) {
          // 禁用向下合并
          dropDownShow.data[MERG].children[mergeBottom].forbidden = true
        }
      }
      if (curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex].length - 1 < cursorRecordData.colIndex + 1) {
        // 禁用向右合并
        dropDownShow.data[MERG].children[mergeRight].forbidden = true
      } else {
        if (
          (curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex][cursorRecordData.colIndex + 1].col &&
            curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex][cursorRecordData.colIndex + 1].col != null) ||
          (curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex][cursorRecordData.colIndex + 1].merged &&
            curZoneElmentList[tableIndex].trArr[cursorRecordData.rowIndex][cursorRecordData.colIndex + 1].merged != null)
        ) {
          // 禁用向右合并
          dropDownShow.data[MERG].children[mergeRight].forbidden = true
        }
      }
    }
    if (Object.keys(tableSelection).length > 0) {
      //禁用插入线条
      for (let index = 0; index < dropDownShow.data[tableLine].children.length; index++) {
        dropDownShow.data[tableLine].children[index].forbidden = true
      }
    }
  } else {
    dropDownShow.data = generals
    dropDownShow.data[dropDownShow.data.length - 1].isBottomPartLine = false // 取消分割线
  }
  // 判断是否选中 ,没有选中值时，禁用复制、剪切
  if (editor.getSelectionELidArr() && editor.getSelectionELidArr().length < 1) {
    //获取复制的索引
    let copy = dropDownShow.data.findIndex((item: any) => item.value == RightClickOperation.COPY)
    //获取剪切的索引
    let shear = dropDownShow.data.findIndex((item: any) => item.value == RightClickOperation.SHEAR)
    // 禁用复制
    if (copy != -1) {
      dropDownShow.data[copy].forbidden = true
    }
    // 禁用剪切
    if (shear != -1) {
      dropDownShow.data[shear].forbidden = true
    }
  }
  alterDropDownBoxs(dropDownShow)
}
