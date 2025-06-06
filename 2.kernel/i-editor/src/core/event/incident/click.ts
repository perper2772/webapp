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
      // 如果当前元素是表格元素，则更新表格数据
      if (cursorRecordData.tableId && cursorRecordData.tableConfigAttr) {
        const {
          colIndex = 0, // 列索引
          rowIndex = 0, // 行索引
          tableConfigAttr: { columns, curTrJson }, // 表格配置属性
        } = cursorRecordData

        if (rowIndex) {
          const colAttr = columns[colIndex] // 获取当前列的属性
          let json = JSON.parse(JSON.stringify(curTrJson))
          if (typeof data === 'object') {
            // 替换当前行的对应列数据
            json[colAttr.prop] = colAttr.isCode ? data.code : data.name

            // 如果当前列有关联字段，则更新关联字段
            if (!colAttr.associatedField) return

            const associatedFields = colAttr.associatedField.split(',')

            // 遍历关联字段，查找对应的列并更新数据
            for (const associatedProp of associatedFields) {
              // 查找关联字段的列属性
              const associatedCol = columns.find((col: any) => col.prop === associatedProp)
              if (!associatedCol) continue // 如果关联字段为空，则跳过
              json[associatedProp] = associatedCol?.isCode ? data.code : data.name
            }
          } else {
            json[colAttr.prop] = data // 替换当前行的对应列数据
          }
          console.log('替换表格行数据', json)
          editor.getInsertNewData().replaceTableRowData(json)
        }
      } else {
        // 如果当前元素存在 code 或 controlId，则替换数据
        if (!!currentEl && (currentEl?.code || currentEl?.controlId)) {
          editor.getInsertNewData().replaceELData(currentEl, data)
        }
      }
    })
  }
}
