/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-19 16:44:43
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-06 10:09:40
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\contextmenu.ts
 * @Description: 右键点击事件
 */
import { CanvasEvent } from '../CanvasEvent'

import { alterpopUp, alterDropDownBoxs } from '../../../dataset/constant/PopupData'
export function contextmenu(evt: MouseEvent, host: CanvasEvent) {
  let dropDownShow = {
    modelValue: true,
    mousePosition: evt,
    data: [
      { label: '复制', icon: 'mdi:content-copy' },
      { label: '粘贴', icon: 'mdi:content-paste' },
      { label: '删除', icon: 'mdi:delete' },
      { label: '撤销', icon: 'mdi:undo' },
      { label: '重做', icon: 'mdi:redo' },
    ],
  }
  alterDropDownBoxs(dropDownShow)
}
