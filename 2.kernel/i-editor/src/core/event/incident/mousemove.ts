/*
 * @Date: 2024-12-18 10:50:50
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-07 14:38:03
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\mousemove.ts
 * @Description: 处理鼠标移动事件
 */
import { CanvasEvent } from '../CanvasEvent'
/**
 * 处理鼠标移动事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function mousemove(evt: MouseEvent, host: CanvasEvent) {
  //鼠标是否按下
  if (host.isPressed()) {
    console.log('mousemove', evt)
  }
}
