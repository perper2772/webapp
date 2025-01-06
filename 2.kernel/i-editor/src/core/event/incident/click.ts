/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:34:53
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-06 11:34:26
 * @FilePath: \webapp\2.kernel\i-editor\src\event\incident\click.ts
 * @Description: 点击事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { alterpopUp, alterDropDownBoxs } from '../../../dataset/constant/PopupData'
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
export function click(evt: MouseEvent, host: CanvasEvent) {
  alterDropDownBoxs({ modelValue: false }) // 隐藏下拉框
  console.log(evt, host, '点击事件')
  // 点击事件
  /* 
    点击时间需求：
    1.点击画布，原光标位置清除，点击处光标位置显示（计算当前是否有文字，并在文字后面显示光标）
    2.点击文字，光标位置显示在文字上
    */
}
