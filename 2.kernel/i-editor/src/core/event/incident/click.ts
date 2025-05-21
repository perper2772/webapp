/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:34:53
 * @LastEditors: actor
 * @LastEditTime: 2025-05-20 16:59:28
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\event\incident\click.ts
 * @Description: 点击事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { popperBox, EventAttr } from '../../../components/events/common'
import { IElement } from '../../../interface/IElementList'
import { SHOW_KEY_VAL } from '../../../dataset/constant/Common'
import Editor from '../../../core/Editor'

/**
 * 处理点击事件
 *
 * @param evt MouseEvent - 鼠标事件对象
 * @param host CanvasEvent - 画布事件对象
 *
 * @description
 * 点击事件处理函数。
 *
 * 1. 当点击画布时，清除原光标位置，在点击处显示新的光标位置（计算当前是否有文字，并在文字后面显示光标）。
 * 2. 当点击文字时，光标位置显示在文字上。
 */
// 点击事件
export function click(evt: MouseEvent, host: CanvasEvent): void {
  const editor: Editor = host.getEditor(), // 获取编辑器实例
    cursorRecordData = editor.getCursorRecordData(), // 获取当前光标记录数据
    currentEl: IElement | undefined = cursorRecordData.currentElement, // 当前元素
    eventType: string = currentEl?.eventAttr || currentEl?.type || '' // 获取当前元素的事件属性或类型

  if (Object.values(EventAttr).includes(eventType as EventAttr)) {
    // 如果当前元素存在事件属性，则处理事件
    popperBox(editor, currentEl, eventType as EventAttr).then((data: { name: string; code: string } | string) => {
      let str: string = ''
      // 根据返回结果类型处理字符串
      if (typeof data === 'object') {
        if (currentEl?.showKeyVal === SHOW_KEY_VAL.NAME_KEY) str = data.name // 使用名称作为显示值
        if (currentEl?.showKeyVal === SHOW_KEY_VAL.CODE_KEY) str = data.code // 使用编码作为显示值
      } else {
        str = data // 如果是字符串，直接赋值
      }
      // 如果当前元素存在代码属性，则替换元素数据
      if (!!currentEl && (currentEl?.code || currentEl?.controlId)) {
        editor.getInsertNewData().replaceELData(currentEl, str)
      }
    })
  }
}
