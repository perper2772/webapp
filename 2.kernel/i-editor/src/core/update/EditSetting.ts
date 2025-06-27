/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-06-06 10:00:38
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\update\EditSetting.ts
 * @Description: 编辑操作设置
 */
import { WRAP } from '../../dataset/constant/Common'
import { EditType, EventType } from '../../dataset/enum/EventType'
import { ICursorRecordData } from '../../interface/IEditor'
import { IElement } from '../../interface/IElementList'
import Editor from '../Editor'
import { Clipboard } from '../../core/clipboard/Clipboard'

export class EditSetting {
  private editor: Editor
  private clipboard: Clipboard
  constructor(editor: Editor) {
    this.editor = editor
    this.clipboard = new Clipboard(this.editor) // 剪切板
  }

  /**
   * 外操作设置编辑器的内容
   * @param payload 对象
   */
  public render(payload: any) {
    let selectionELidArr: string[] | EditType.SELECT_ALL = this.editor.getSelectionELidArr(),
      editType_textAlgin =
        !!payload.editType &&
        (payload.editType == EditType.LEFT ||
          payload.editType == EditType.RIGHT ||
          payload.editType == EditType.CENTER ||
          payload.editType == EditType.END ||
          payload.editType == EditType.SPACE_AROUND), // 对齐方式
      editType_superOrSub = !!payload.editType && (payload.editType == EditType.SUB || payload.editType == EditType.SUPER), // 上下标
      editType_clearAll = !!payload.editType && payload.editType == EditType.CLEAR_ALL, // 清空
      editType_clipboard =
        !!payload.editType &&
        (payload.editType == EditType.PASTE ||
          payload.editType == EditType.COPY ||
          payload.editType == EditType.SHEAR ||
          payload.editType == EditType.SELECT_ALL), // 剪切板功能
      tableSelection: any = this.editor.getTableSelection(),
      isEdit: Boolean = false

    // 判断是否可以进入编辑操作设置
    if (!!editType_superOrSub) {
      isEdit = !!editType_superOrSub && !!selectionELidArr.length && selectionELidArr.length == 1
    } else if (
      !!editType_textAlgin ||
      !!editType_clearAll ||
      !!editType_clipboard ||
      (!!tableSelection && !!Object.keys(tableSelection).length) ||
      (!!selectionELidArr.length && (!!payload.action || !!payload.editType))
    ) {
      isEdit = true
    }

    if (!isEdit) return

    let cursorRecordData: ICursorRecordData = this.editor.getCursorRecordData(),
      editorZone: string = this.editor.getEditorZone(),
      elementList: IElement[] = this.editor.getElementList()[editorZone].elementList,
      newElementList: IElement[] = elementList

    // 如果是清空的时候，直接清空内容(清空内容只是清除当前编辑区域的所有内容)
    if (payload.editType == EditType.CLEAR_ALL) {
      let newElement: IElement = [this.editor.getComputeElment().render({ value: WRAP })],
        clearElementList = this.editor.getElementList()
      clearElementList[editorZone].elementList = newElement
      this.editor.setElementList(clearElementList)
    } else if (payload.editType == EditType.SELECT_ALL) {
      // 全选操作
      this.clipboard.selectAll()
    } else if (payload.editType == EditType.COPY) {
      // 复制操作
      this.clipboard.copy()
    } else if (payload.editType == EditType.PASTE) {
      // 粘贴操作
      this.clipboard.paste()
    } else if (payload.editType == EditType.SHEAR) {
      // 剪切操作
      this.clipboard.shear()
    } else {
      // 设置上下标的时候， 如果选区的节点大于了1个的时候，直接返回
      if ((payload.editType == EditType.SUB || payload.editType == EditType.SUPER) && selectionELidArr.length > 1) return

      // 判断是不是设置表格里面的元素(不是选择了多个单元格， 只是某一个单元格里面的元素)
      if (!!cursorRecordData.tableId && !Object.keys(tableSelection).length) {
        let curTableElment: any = elementList.filter((item: IElement) => item.id === cursorRecordData.tableId)
        newElementList = curTableElment[0].trArr[cursorRecordData.rowIndex!][cursorRecordData.colIndex!].elementList
      }

      // 设置表格多个选区的里面元素的样式
      if (!!tableSelection && !!Object.keys(tableSelection).length && !!tableSelection.tableId) {
        let startEl: any = tableSelection.startEl,
          endEl: any = tableSelection.endEl

        for (let itemElement of newElementList) {
          if (!!itemElement.id && itemElement.id == tableSelection.tableId) {
            for (let trI: number = 0; trI < itemElement.trArr.length; trI++) {
              if (startEl.rowIndex <= trI && endEl.rowIndex >= trI) {
                for (let tdI: number = 0; tdI < itemElement.trArr[trI].length; tdI++) {
                  if (startEl.colIndex <= tdI && endEl.colIndex >= tdI) {
                    for (let eI: number = 0; eI < itemElement.trArr[trI][tdI].elementList.length; eI++) {
                      itemElement.trArr[trI][tdI].elementList[eI] = {
                        ...itemElement.trArr[trI][tdI].elementList[eI],
                        ...this.settingStyle({ element: itemElement.trArr[trI][tdI].elementList[eI], style: payload }),
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } else if (editType_textAlgin) {
        // 对齐操作设置
        // 设置被选中的元素的对齐方式
        // 设置对齐方式
        let { paragraphStartIndex, paragraphEndIndex } = this.editor
            .getComputeParagraphStartEndElement()
            .render({ cursorRecordData, selectionELidArr, elementList: newElementList }),
          paragraphEndElment: IElement = newElementList[paragraphEndIndex + 1],
          endIndex = paragraphEndIndex

        if (!!paragraphEndElment.value && paragraphEndElment.value == WRAP) {
          endIndex = paragraphEndIndex + 1
        }

        for (let i = paragraphStartIndex; i <= endIndex; i++) {
          newElementList[i] = {
            ...newElementList[i],
            ...this.settingStyle({ element: newElementList[i], style: payload }),
          }
        }
      } else {
        // 字体相关的样式
        newElementList.forEach((element: IElement, i: number) => {
          if (!!element.id && (selectionELidArr.includes(element.id) || selectionELidArr == EditType.SELECT_ALL)) {
            // 清空格式
            if (payload.editType == EditType.CLEAR_STYLE) {
              newElementList[i] = this.editor.getComputeElment().render({ value: element.value, id: element.id })
            } else {
              newElementList[i] = {
                ...element,
                ...this.settingStyle({ element, style: payload }),
              }
            }
          }
        })
      }
    }

    // 开始渲染
    this.editor.render({
      isSetCursor: true,
      isSubmitHistory: true,
      isComputeRowAndPage: true,
      evtType: EventType.INPUT,
    })
  }

  /**
   * 设置或者取消样式
   */
  public settingStyle(payload: any) {
    let newStyle: IElement = {},
      element: IElement = payload.element,
      { defaultFontSize } = this.editor.getSize().getScaleEditorOption()

    switch (payload.style.editType) {
      // 设置字体
      case EditType.FONT:
        newStyle.fontFamily = payload.style.label
        break
      // 设置字体大小
      case EditType.FONT_SIZE:
        newStyle.fontSize = Number(payload.style.value)
        break
      // 增大字号
      case EditType.FONT_SIZE_ADD:
        let addfontSize: number = Number(defaultFontSize)
        if (!!element?.fontSize) {
          addfontSize = Number(element?.fontSize)
        }
        if (addfontSize >= 72) return

        addfontSize++
        newStyle.fontSize = addfontSize
        break
      // 较小字号
      case EditType.FONT_SIZE_SUBTRACT:
        let subtractfontSize: number = Number(defaultFontSize)
        if (!!element?.fontSize) {
          subtractfontSize = Number(element?.fontSize)
        }
        if (subtractfontSize <= 6) return
        subtractfontSize--
        newStyle.fontSize = subtractfontSize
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
      // 居左
      case EditType.LEFT:
        newStyle.textAlign = EditType.LEFT
        break
      // 居右
      case EditType.RIGHT:
        newStyle.textAlign = EditType.RIGHT
        break
      // 居中
      case EditType.CENTER:
        newStyle.textAlign = EditType.CENTER
        break
      // 两端对齐
      case EditType.END:
        newStyle.textAlign = EditType.END
        break
      // 分散对齐
      case EditType.SPACE_AROUND:
        newStyle.textAlign = EditType.SPACE_AROUND
        break
    }

    return this.editor.getComputeElment().render({
      ...element,
      ...newStyle,
    })
  }
}
