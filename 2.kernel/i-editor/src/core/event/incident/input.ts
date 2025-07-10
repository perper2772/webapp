/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:39:07
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-11 15:25:51
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\input.ts
 * @Description: 输入事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { EventType } from '../../../dataset/enum/EventType'
/**
 * 处理鼠标输入事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function input(data: string, host: CanvasEvent) {
  let editor: any = (host as any).editor
  // inputData = data.split('').map((value: string) => {
  //   return { value }
  // })
  // editor.getInsertNewData().insertAfterData(inputData, EventType.INPUT)
  editor.getInsertNewData().insertAfterData(data, EventType.INPUT)
}
