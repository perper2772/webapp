/*
 * @Date: 2024-12-18 10:50:50
 * @LastEditors: actor
 * @LastEditTime: 2025-03-17 15:59:55
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\mouseleave.ts
 * @Description: 处理鼠标移动事件
 */
import { CanvasEvent } from '../CanvasEvent'
/**
 * 处理鼠标移出事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function mouseleave(evt: MouseEvent, host: CanvasEvent) {
  let editor: any = (host as any).editor,
    container: HTMLElement = editor.getContainerParentNode(),
    spanInfo: HTMLSpanElement | null = container.querySelector('.editor-handle-info')

  // 鼠标离开画布，隐藏编辑提示
  if (!!spanInfo) {
    ;(spanInfo as HTMLSpanElement).style.display = 'none'
  }

  //鼠标是否按下
  if (host.getMouseDownState()) {
    console.log('mousemove', evt)
  }
}
