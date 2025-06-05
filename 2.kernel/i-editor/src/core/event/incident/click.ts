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
export function click(evt: MouseEvent, host: CanvasEvent): void {
  const editor: Editor = host.getEditor(), // 获取编辑器实例
    cursorRecordData = editor.getCursorRecordData(), // 获取当前光标记录数据
    currentEl: IElement | undefined = cursorRecordData.currentElement, // 当前元素
    eventType: string | string[] = currentEl?.eventAttr || currentEl?.type || '' // 获取当前元素的事件属性或类型

  if (Object.values(EventAttr).includes(eventType as EventAttr)) {
    // 如果当前元素存在事件属性，则处理事件
    popoverBox(editor, currentEl, eventType as EventAttr).then((data: { name: string; code: string } | string) => {
      // 如果当前元素存在代码属性，则替换元素数据
      if (!!currentEl && (currentEl?.code || currentEl?.controlId)) {
        // 如果是手术列表，且存在表格ID和表格配置属性
        if (cursorRecordData.tableId && cursorRecordData.tableConfigAttr) {
          /*需等待配置完善*/
          const {
            colIndex = 0, // 列索引
            rowIndex = 0, // 行索引
            tableConfigAttr: { columns, curTrJson }, // 表格配置属性
          } = cursorRecordData

          if (rowIndex) {
            const prop = columns[colIndex]
            let json = JSON.parse(JSON.stringify(curTrJson))
            let text = ''
            if (typeof data === 'object') {
              // 判断使用code作为显示值，还是name作为显示值
              text = currentEl?.isCode ? data.code : data.name
              if (prop == 'operationName') json['operationCode'] = data.code
              if (prop == 'operationCode') json['operationName'] = data.name
            } else {
              text = data // 如果是字符串，直接赋值
            }
            json[prop] = text
            console.log(json)
          }
        } else {
          editor.getInsertNewData().replaceELData(currentEl, data)
        }
      }
    })
  }
}
