/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:34:53
 * @LastEditors: actor
 * @LastEditTime: 2025-05-23 14:15:13
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\event\incident\click.ts
 * @Description: 点击事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { popoverBox, EventAttr } from '../../../components/events/common'
import { IElement } from '../../../interface/IElementList'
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
export function click(evt: MouseEvent, host: CanvasEvent): void {}
