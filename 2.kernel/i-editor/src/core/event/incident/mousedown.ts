/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:39:07
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2024-12-18 14:50:29
 * @FilePath: \webapp\2.kernel\i-editor\src\event\incident\mousedown.ts
 * @Description: 鼠标按下事件，用于鼠标按下时触发
 */
import { CanvasEvent } from '../CanvasEvent'
export function mousedown(evt: MouseEvent, host: CanvasEvent) {
  console.log(evt, host, '鼠标按下事件')
}
