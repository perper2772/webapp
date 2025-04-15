/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-19 16:44:43
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-14 14:45:47
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\contextmenu.ts
 * @Description: 右键点击事件
 */
import { CanvasEvent } from '../CanvasEvent'

import { alterDropDownBoxs } from '../../../core/module/popup'
import { general, unselectedTable } from '../../../dataset/mock/rightMenuData'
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
    cursorRecordData = editor.getcursorRecordData(),
    dropDownShow: any = { modelValue: true, mousePosition: evt, data: [] },
    generals: IEditorToolBar = JSON.parse(JSON.stringify(general)), // 默认通用菜单
    unselectedTables: IEditorToolBar = JSON.parse(JSON.stringify(unselectedTable)) // 表格菜单

  if (cursorRecordData.tableId) {
    dropDownShow.data = dropDownShow.data.concat(generals, unselectedTables)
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
