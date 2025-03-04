/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:39:07
 * @LastEditors: actor
 * @LastEditTime: 2025-03-03 14:30:57
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\mousedown.ts
 * @Description: 鼠标按下事件，用于鼠标按下时触发
 */
import { CanvasEvent } from '../CanvasEvent'
import { EventType } from '../../../dataset/enum/EventType'
import { sideConfigFormUp } from '../../../core/module/popup'
/**
 * 处理鼠标按下事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function mousedown(evt: MouseEvent, host: CanvasEvent) {
  if (evt.button === 0) {
    console.log('鼠标左键按下')
    let editor: any = (host as any).editor,
      container: HTMLDivElement = editor.getContainerParentNode(),
      editorCursor: any = container.querySelector('.editor-cursor'),
      loc: any = editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement),
      page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string),
      curLoc: any

    // 设置页码
    editor.setPageNo(page)
    // 获取当前页码的鼠标的位置
    curLoc = editor.getCursor().getCursorPosition({ x: loc.x, y: loc.y, evtType: EventType.MOUSE_DOWN })

    console.log(editorCursor, curLoc)

    // let editor: any = (host as any).editor,
    //   container: HTMLDivElement = editor.getContainerParentNode(),
    //   editorCursor: any = container.querySelector('.editor-cursor'),
    //   loc: any = editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement),
    //   page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string),
    //   curLoc: any =
    //     // 设置页码以及获取鼠标位置
    //     editor.setPageNo(page)
    // curLoc = editor.getCursor().getCursorPosition({ x: loc.x, y: loc.y, evtType: EventType.MOUSE_DOWN })

    // if (!!editorCursor && !!curLoc && Object.keys(curLoc).length > 0) {
    //   editorCursor.style.display = 'block'
    //   editorCursor.style.top = curLoc.y + 'px'
    //   editorCursor.style.left = curLoc.x + 'px'
    //   editorCursor.style.height = curLoc.h + 'px'

    //   // 通过textarea输入框来聚焦
    //   setTimeout(() => {
    //     editor.getCursor().getTextareaFocus(curLoc.x, curLoc.y, curLoc.h)
    //   })
    // } else {
    //   editorCursor.style.display = 'none'
    // }
    // let curElmentArr = editor.getCursorElement()
    // if (curElmentArr[0].type == curElmentArr[1].type && curElmentArr[0].controlId) {
    //   //点击文本框
    //   sideConfigFormUp({
    //     modelValue: true,
    //     data: { ...curElmentArr[0] },
    //   })
    // } else {
    //   sideConfigFormUp({
    //     modelValue: false,
    //     data: {},
    //   })
    // }
  } else if (evt.button === 1) {
    console.log('鼠标中键按下')
  } else if (evt.button === 2) {
    console.log('鼠标右键按下')
  }
}
