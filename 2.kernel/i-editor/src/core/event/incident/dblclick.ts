/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:17:25
 * @LastEditors: actor
 * @LastEditTime: 2025-03-14 11:18:30
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\dblclick.ts
 * @Description: 双击事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { EditorZone } from '../../../dataset/enum/Editor'
import { popoverBox, EventAttr } from '../../../components/events/common'
import { IElement } from '../../../interface/IElementList'
import Editor from '../../../core/Editor'
/**
 * 处理双击事件
 *
 * @param evt MouseEvent - 鼠标双击事件对象
 * @param host CanvasEvent - 画布事件对象
 */
export function dblclick(evt: MouseEvent, host: CanvasEvent) {
  console.log(evt, host, '双击事件')
  let editor: any = (host as any).editor,
    { minTopBottomMargin, headerHeight, bodyHeight } = editor.getPosition().startPosition(),
    { scale } = editor.getSize().getScaleEditorOption(),
    loc: any = editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement),
    page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string)

  // 判断双击的是哪一个区域，并把当前操作区域设置为当前双击的区域
  if (loc.y <= (minTopBottomMargin + headerHeight) * scale! && loc.y >= 0) {
    editor.setEditorZone(EditorZone.HEADER)
  } else if (
    loc.y <= (minTopBottomMargin + headerHeight + bodyHeight) * scale! &&
    loc.y > (minTopBottomMargin + headerHeight) * scale!
  ) {
    editor.setEditorZone(EditorZone.BODY)
  } else {
    editor.setEditorZone(EditorZone.FOOTER)
  }
  editor.setPageNo(page)

  // 设置编辑区域，并移除弹层提示和光标
  let container: HTMLDivElement = editor.getContainerParentNode(),
    editorCursor: any = container.querySelector('.editor-cursor'),
    spanInfo: HTMLSpanElement | null = container.querySelector('.editor-handle-info')
  ;(editorCursor as HTMLSpanElement).style.display = 'none'
  ;(spanInfo as HTMLSpanElement).style.display = 'none'
  ;(evt.target as HTMLCanvasElement).style.cursor = 'text'

  eventPopup(host)
}

/**
 * 处理弹出事件（如弹窗选择等），根据当前元素类型和表格配置进行数据更新
 * @param host CanvasEvent - 画布事件对象
 */
const eventPopup = (host: CanvasEvent) => {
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
          tableConfigAttr: { columns, curTrJson }, // 表格配置属性
        } = cursorRecordData

        const colAttr = columns[colIndex] // 获取当前列的属性
        let json = JSON.parse(JSON.stringify(curTrJson))
        if (typeof data === 'object') {
          // 替换当前行的对应列数据
          json[colAttr.prop] = colAttr.isCode ? data.code : data.name

          // 如果当前列有关联字段，则更新关联字段
          if (colAttr.associatedField) {
            // 分割关联字段字符串为数组
            const associatedFields = colAttr.associatedField.split(',')

            // 遍历关联字段，查找对应的列并更新数据
            for (const associatedProp of associatedFields) {
              // 查找关联字段的列属性
              const associatedCol = columns.find((col: any) => col.prop === associatedProp)
              // 如果关联字段为空，则跳过
              if (!associatedCol) continue
              // 更新关联字段的值
              json[associatedProp] = associatedCol?.isCode ? data.code : data.name
            }
          }
        } else {
          // 替换当前行的对应列数据
          json[colAttr.prop] = data
        }
        // 替换表格行数据
        editor.getInsertNewData().replaceTableRowData(json)
      } else {
        // 如果当前元素不是表格元素，则直接替换当前元素的数据
        if (currentEl) editor.getInsertNewData().replaceELData(currentEl, data)
      }
    })
  }
}
