/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:39:07
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-19 16:41:38
 * @FilePath: \webapp\2.kernel\i-editor\src\event\incident\mousedown.ts
 * @Description: 鼠标按下事件，用于鼠标按下时触发
 */
import { CanvasEvent } from '../CanvasEvent'
/**
 * 处理鼠标按下事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function mousedown(evt: MouseEvent, host: CanvasEvent) {
  if (evt.button === 0) {
    console.log('鼠标左键按下')
  } else if (evt.button === 1) {
    console.log('鼠标中键按下')
  } else if (evt.button === 2) {
    console.log('鼠标右键按下')
  }
}
