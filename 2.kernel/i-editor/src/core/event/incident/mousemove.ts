/*
 * @Date: 2024-12-18 10:50:50
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-28 18:12:18
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\event\incident\mousemove.ts
 * @Description: 处理鼠标移动事件
 */
import { EditorZone } from '../../../dataset/enum/Editor'
import { CanvasEvent } from '../CanvasEvent'
import { ICursorRecordData } from '../../../interface/IEditor'
/**
 * 处理鼠标移动事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function mousemove(evt: MouseEvent, host: CanvasEvent) {
  let editor: any = (host as any).editor,
    page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string),
    loc: any = editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement),
    rowsIndex: number = host.getSelectTableLine().rowsIndex,
    colsIndex: number = host.getSelectTableLine().colsIndex

  if (host.getMouseDownState() && (rowsIndex >= 0 || colsIndex >= 0)) {
    // ------ 表格列宽，行高拖动
    editor.setPageNo(page - 1)
    host.getEditor().getEditData().tableLineDeal(loc, host.getSelectTableLine(), false)
  } else if (host.getMouseDownState()) {
    // ------ 选区移动
    // console.log('mousemove 鼠标移动的时候', host.getMouseDownState(), loc)
    editor.getComputeMouseSelection().render({ page, loc })
  } else {
    // ------ 鼠标移动判断在不在表格上
    let currentElement: ICursorRecordData = editor.getCursor().mousePosition({ page, x: loc.x, y: loc.y })
    host.setSelectTableLine(currentElement)
    // 判断鼠标是否在表格的竖线上
    if (currentElement.colsIndex != -1) {
      ;(evt.target as HTMLCanvasElement).style.cursor = 'col-resize'
    } else if (currentElement.rowsIndex == -1) {
      ;(evt.target as HTMLCanvasElement).style.cursor = 'text'
    }
    // 判断鼠标是否在表格的横线上
    if (currentElement.rowsIndex != -1) {
      ;(evt.target as HTMLCanvasElement).style.cursor = 'row-resize'
    } else if (currentElement.colsIndex == -1) {
      ;(evt.target as HTMLCanvasElement).style.cursor = 'text'
    }

    // ------ 鼠标移动判断在那个区域上，不可操作的区域并加提示
    let container: HTMLElement = editor.getContainerParentNode(),
      { pageGap, scale } = editor.size.getScaleEditorOption(),
      pagerHeight: number = editor.size.getHeight(),
      { minTopBottomMargin, headerHeight, bodyHeight } = editor.getPosition().startPosition(),
      editorZone: string = editor.getEditorZone(),
      spanInfo: HTMLSpanElement | null = container.querySelector('.editor-handle-info'),
      spanInfoStyle: CSSStyleDeclaration = (spanInfo as HTMLSpanElement).style,
      zone: string = ''

    // 判断双击的是哪一个区域，并把当前操作区域设置为当前双击的区域
    if (loc.y <= (minTopBottomMargin + headerHeight) * scale! && loc.y >= 0) {
      zone = EditorZone.HEADER
    } else if (
      loc.y <= (minTopBottomMargin + headerHeight + bodyHeight) * scale! &&
      loc.y > (minTopBottomMargin + headerHeight) * scale!
    ) {
      zone = EditorZone.BODY
    } else {
      zone = EditorZone.FOOTER
    }
    console.log(222222222, zone, editorZone)
    // 送鼠标移动在编辑画布的时候， 提示那个区域不可编辑
    if (zone && zone != editorZone) {
      let text: string = zone === EditorZone.HEADER ? '页眉' : zone === EditorZone.FOOTER ? '页脚' : '正文'
      ;(evt.target as HTMLCanvasElement).style.cursor = 'no-drop'
      ;(spanInfo as HTMLSpanElement).innerText = '双击编辑' + text
      spanInfoStyle.position = 'absolute'
      spanInfoStyle.display = 'flex'
      spanInfoStyle.left = loc.x + 'px'
      spanInfoStyle.top = (pagerHeight + pageGap) * scale! * (page - 1) + loc.y + 'px'
    } else {
      ;(spanInfo as HTMLSpanElement).style.display = 'none'
      // ; (evt.target as HTMLCanvasElement).style.cursor = 'text'
    }
  }
}
