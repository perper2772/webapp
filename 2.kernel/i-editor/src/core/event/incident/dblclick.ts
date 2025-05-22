/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:17:25
 * @LastEditors: actor
 * @LastEditTime: 2025-03-14 11:18:30
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\dblclick.ts
 * @Description: 双击事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { EditorZone } from '../../../dataset/enum/Editor'
/**
 * 处理双击事件
 *
 * @param evt MouseEvent - 鼠标双击事件对象
 * @param host CanvasEvent - 画布事件对象
 */
export function dblclick(evt: MouseEvent, host: CanvasEvent) {
  console.log(evt, host, '双击事件')
  let editor: any = (host as any).editor,
    { minTopBottomMargin, headerHeight, bodyHeight } = editor.getPosition().startPosition(),
    { scale } = editor.getSize().getScaleEditorOption(),
    loc: any = editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement),
    page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string)

  // 判断双击的是哪一个区域，并把当前操作区域设置为当前双击的区域
  if (loc.y <= (minTopBottomMargin + headerHeight) * scale! && loc.y >= 0) {
    editor.setEditorZone(EditorZone.HEADER)
  } else if (
    loc.y <= (minTopBottomMargin + headerHeight + bodyHeight) * scale! &&
    loc.y > (minTopBottomMargin + headerHeight) * scale!
  ) {
    editor.setEditorZone(EditorZone.BODY)
  } else {
    editor.setEditorZone(EditorZone.FOOTER)
  }
  editor.setPageNo(page)

  // 设置编辑区域，并移除弹层提示和光标
  let container: HTMLDivElement = editor.getContainerParentNode(),
    editorCursor: any = container.querySelector('.editor-cursor'),
    spanInfo: HTMLSpanElement | null = container.querySelector('.editor-handle-info')
  ;(editorCursor as HTMLSpanElement).style.display = 'none'
  ;(spanInfo as HTMLSpanElement).style.display = 'none'
  ;(evt.target as HTMLCanvasElement).style.cursor = 'text'
}
