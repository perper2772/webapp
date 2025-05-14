/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:34:53
 * @LastEditors: actor
 * @LastEditTime: 2025-05-12 16:39:25
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\event\incident\click.ts
 * @Description: 点击事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { conceal } from '../../../core/module/popup'
import { eventModal } from '../../../components/events/common'
import { IElement } from '../../../interface/IElementList'
import { SHOW_KEY_VAL } from '../../../dataset/constant/Common'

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
export function click(evt: MouseEvent, host: CanvasEvent) {
  const editor = host.getEditor()
  const cursorRecordData = editor.getCursorRecordData()
  const currentEl: IElement | undefined = cursorRecordData.currentElement
  const sourceType: string = currentEl?.eventAttr || currentEl?.type || ''
  // 如果当前元素存在事件属性，则处理事件
  eventModal(sourceType, {}).then((res: { name: string; value: string } | string) => {
    let str: string = ''
    if (typeof res === 'object') {
      if (currentEl?.showKeyVal == SHOW_KEY_VAL.valKey) str = res.name
      if (currentEl?.showKeyVal == SHOW_KEY_VAL.codeKey) str = res.value
    } else {
      str = res
    }

    if (currentEl?.code) {
      editor.getInsertNewData().replaceELData(currentEl.code, str)
    }
  })
}
