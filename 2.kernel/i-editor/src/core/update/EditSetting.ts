/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-18 16:16:54
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\EditSetting.ts
 * @Description: 编辑操作设置
 */
import { EditType } from '../../dataset/enum/EventType'
import { ICursorRecordData } from '../../interface/IEditor'
import { IElement } from '../../interface/IElementList'
import Editor from '../Editor'

export class EditSetting {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 外操作设置编辑器的内容
   * @param payload 对象
   */
  public render(payload: any) {
    if (!payload.action || !payload.editType) return

    console.log(77777, payload)

    let cursorRecordData: ICursorRecordData = this.editor.getcursorRecordData(),
      editorZone: string = this.editor.getEditorZone(),
      selectionELidArr: string[] = this.editor.getSelectionELidArr(),
      elementList = this.editor.getElementList()[editorZone].elementList

    // 设置上下标的时候， 如果选区的节点大于了1个的时候，直接返回
    if ((payload.editType == EditType.SUB || payload.editType == EditType.SUPER) && selectionELidArr.length > 1) return

    // 判断是不是设置表格里面的元素
    if (!!cursorRecordData.tableId) {
      console.log('设置表格')
    } else {
      elementList.forEach((element: IElement, index: number) => {
        if (!!element.id && selectionELidArr.includes(element.id)) {
          elementList[index] = {
            ...element,
            ...this.settingStyle({ element, style: payload }),
          }
        }
      })
    }

    // 开始渲染
    this.editor.render({
      isSetCursor: true,
      isSubmitHistory: true,
      isComputeRowAndPage: true,
    })
  }

  /**
   * 设置或者取消样式
   */
  public settingStyle(payload: any) {
    let newStyle: IElement = {},
      element: IElement = payload.element
    switch (payload.style.editType) {
      // 设置字体
      case EditType.FONT:
        newStyle.fontFamily = payload.style.label
        break
      // 设置字体大小
      case EditType.FONT_SIZE:
        newStyle.fontSize = payload.style.value
        break
      // 设置字体颜色
      case EditType.FONT_COLOR:
        newStyle.color = payload.style.value
        break
      // 设置背景颜色
      case EditType.FONT_BACKGROUND_COLOR:
        newStyle.backgroundColor = payload.style.value
        break
      // 设置行间距
      case EditType.LINE_SPACE:
        newStyle.lineSpace = payload.style.label
        break
      // 设置加粗
      case EditType.BOLD:
        newStyle.bold = !element.bold
        break
      // 设置斜体
      case EditType.ITALIC:
        newStyle.italic = !element.italic
        break
      // 设置下划线
      case EditType.UNDER_LINE:
        newStyle.underLine = !element.underLine
        break
      // 设置删除线
      case EditType.LINE_THROUTH:
        newStyle.lineThrough = !element.lineThrough
        break
      // 设置下标
      case EditType.SUB:
        newStyle.sub = !element.sub
        newStyle.super = false
        break
      // 设置上标
      case EditType.SUPER:
        newStyle.super = !element.super
        newStyle.sub = false
        break
    }

    return this.editor.getComputeElment().render({
      ...element,
      ...newStyle,
    })
  }
}
