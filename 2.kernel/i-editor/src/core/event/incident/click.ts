/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:34:53
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-18 14:36:09
 * @FilePath: \webapp\2.kernel\i-editor\src\event\incident\click.ts
 * @Description: 点击事件
 */
import { CanvasEvent } from '../CanvasEvent'
export function click(evt: MouseEvent, host: CanvasEvent) {
  console.log(evt, host, '点击事件')
  // 点击事件
  /* 
    点击时间需求：
    1.点击画布，原光标位置清除，点击处光标位置显示（计算当前是否有文字，并在文字后面显示光标）
    2.点击文字，光标位置显示在文字上
    */
}
