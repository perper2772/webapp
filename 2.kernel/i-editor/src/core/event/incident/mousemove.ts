/*
 * @Date: 2024-12-18 10:50:50
 * @LastEditors: actor
 * @LastEditTime: 2025-01-16 14:11:17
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
    page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string),
    editorZone: string = editor.getEditorZone(),
    spanInfo: HTMLSpanElement | null = container.querySelector('.editor-handle-info'),
    spanInfoStyle: CSSStyleDeclaration = (spanInfo as HTMLSpanElement).style,
    curLoc: any

  // 设置页码以及获取鼠标位置
  editor.setPageNo(page)
  curLoc = editor.getCursor().getCursorPosition({ x: loc.x, y: loc.y })

  // 送鼠标移动在编辑画布的时候， 提示那个区域不可编辑
  if (curLoc.zone != editorZone) {
    let text: string = curLoc.zone === EditorZone.HEADER ? '页眉' : curLoc.zone === EditorZone.FOOTER ? '页脚' : '正文'
    ;(evt.target as HTMLCanvasElement).style.cursor = 'no-drop'
    ;(spanInfo as HTMLSpanElement).innerText = '双击编辑' + text
    spanInfoStyle.position = 'absolute'
    spanInfoStyle.display = 'flex'
    spanInfoStyle.left = curLoc.x + 'px'
    spanInfoStyle.top = curLoc.y + 'px'
  } else {
    ;(spanInfo as HTMLSpanElement).style.display = 'none'
    ;(evt.target as HTMLCanvasElement).style.cursor = 'text'
  }

  //鼠标是否按下
  if (host.isPressed()) {
    console.log('mousemove', evt)
  }
}
