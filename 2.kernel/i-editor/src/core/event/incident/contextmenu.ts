/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-19 16:44:43
 * @LastEditors: actor
 * @LastEditTime: 2025-01-13 18:32:39
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\contextmenu.ts
 * @Description: 右键点击事件
 */
import { CanvasEvent } from '../CanvasEvent'

import { alterDropDownBoxs } from '../../../dataset/constant/PopupData'

/**
 * 右键事件
 * @param evt MouseEvent - 鼠标事件对象
 * @param host CanvasEvent - 画布事件对象
 */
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
