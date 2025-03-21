/*
 * @Date: 2024-12-18 10:50:50
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-21 18:35:58
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\mousemove.ts
 * @Description: 处理鼠标移动事件
 */
import { EditorZone } from '../../../dataset/enum/Editor'
import { CanvasEvent } from '../CanvasEvent'
/**
 * 处理鼠标移动事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function mousemove(evt: MouseEvent, host: CanvasEvent) {
  let editor: any = (host as any).editor,
    container: HTMLElement = editor.getContainerParentNode(),
    loc: any = editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement),
    { pageGap } = editor.size.getScaleEditorOption(),
    pagerHeight: number = editor.size.getHeight(),
    page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string),
    { minTopBottomMargin, headerHeight, bodyHeight } = editor.getPosition().startPosition(),
    editorZone: string = editor.getEditorZone(),
    spanInfo: HTMLSpanElement | null = container.querySelector('.editor-handle-info'),
    spanInfoStyle: CSSStyleDeclaration = (spanInfo as HTMLSpanElement).style,
    zone: string = ''

  // 判断双击的是哪一个区域，并把当前操作区域设置为当前双击的区域
  if (loc.y <= minTopBottomMargin + headerHeight && loc.y >= 0) {
    zone = EditorZone.HEADER
  } else if (loc.y <= minTopBottomMargin + headerHeight + bodyHeight && loc.y > minTopBottomMargin + headerHeight) {
    zone = EditorZone.BODY
  } else {
    zone = EditorZone.FOOTER
  }

  // 送鼠标移动在编辑画布的时候， 提示那个区域不可编辑
  if (zone && zone != editorZone) {
    let text: string = zone === EditorZone.HEADER ? '页眉' : zone === EditorZone.FOOTER ? '页脚' : '正文'
    ;(evt.target as HTMLCanvasElement).style.cursor = 'no-drop'
    ;(spanInfo as HTMLSpanElement).innerText = '双击编辑' + text
    spanInfoStyle.position = 'absolute'
    spanInfoStyle.display = 'flex'
    spanInfoStyle.left = loc.x + 'px'
    spanInfoStyle.top = (pagerHeight + pageGap) * (page - 1) + loc.y + 'px'
  } else {
    ;(spanInfo as HTMLSpanElement).style.display = 'none'
    // ; (evt.target as HTMLCanvasElement).style.cursor = 'text'
  }

  if (host.getMouseDownState() && (host.getSelectTableLine().rowsIndex || host.getSelectTableLine().colsIndex)) {
    editor.setPageNo(page - 1)
    host.getEditor().getEditData().tableLineDeal(loc, host.getSelectTableLine(), false)
  } else {
    let currentElement = editor.getCursor().mousePosition({ page, x: loc.x, y: loc.y })
    // 判断鼠标是否在表格的竖线上
    if (currentElement.colsIndex != -1) {
      host.setSelectTableLine(currentElement)
      ;(evt.target as HTMLCanvasElement).style.cursor = 'col-resize'
    } else if (currentElement.rowsIndex == -1) {
      host.setSelectTableLine(currentElement)
      ;(evt.target as HTMLCanvasElement).style.cursor = 'text'
    }
    // 判断鼠标是否在表格的横线上
    if (currentElement.rowsIndex != -1) {
      host.setSelectTableLine(currentElement)
      ;(evt.target as HTMLCanvasElement).style.cursor = 'row-resize'
    } else if (currentElement.colsIndex == -1) {
      host.setSelectTableLine(currentElement)
      ;(evt.target as HTMLCanvasElement).style.cursor = 'text'
    }
  }

  //鼠标是否按下
  // if (host.getMouseDownState() && !(host.getSelectTableLine().rowsIndex || host.getSelectTableLine().colsIndex)) {
  if (host.getMouseDownState()) {
    // console.log('mousemove 鼠标移动的时候', host.getMouseDownState(), loc)
    editor.getComputeMouseSelection().render({ page, loc })
  }
}
