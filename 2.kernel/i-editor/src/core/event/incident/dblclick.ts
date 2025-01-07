/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:17:25
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-06 11:43:49
 * @FilePath: \webapp\2.kernel\i-editor\src\event\incident\dblclick.ts
 * @Description: 双击事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { alterpopUp } from '../../../dataset/constant/PopupData'
/**
 * 处理双击事件
 *
 * @param evt MouseEvent - 鼠标双击事件对象
 * @param host CanvasEvent - 画布事件对象
 */
export function dblclick(evt: MouseEvent, host: CanvasEvent) {
  console.log(evt, host, '双击事件')
  alterpopUp({ visible: true })
  /* 
    点击时间需求：
    1.点击画布，原光标位置清除，点击处光标位置显示（计算当前是否有文字，并在文字后面显示光标）
    2.点击文字，光标位置显示在文字上
    */
}
