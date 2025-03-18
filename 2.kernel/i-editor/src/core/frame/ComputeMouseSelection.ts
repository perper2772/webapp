/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-18 17:35:24
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeMouseSelection.ts
 * @Description: 计算鼠标选区的内容
 */
import { IMouseDowanStartData } from '../../interface/IEditor'
import { IElement, IElementList, IRowList } from '../../interface/IElementList'
import Editor from '../Editor'

export class ComputeMouseSelection {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 计算鼠标移动选区的元素
   */
  public render(payload: any): any {
    let startMouseData: IMouseDowanStartData = this.editor.getMouseDowanStartData(),
      endMouseData: IMouseDowanStartData = payload,
      elementList: IElementList = this.editor.getElementList(),
      zone: string = this.editor.getEditorZone(),
      curZoneRowlist: IRowList[] = elementList[zone].rowList,
      selectionRowlist: IRowList[] = [],
      selectionELidArr: string[] = [],
      locCategory: any = {},
      bol: boolean = true

    if (!curZoneRowlist.length) return

    // 判罚哪一个位置作为起点计算光标区域的起点
    if (startMouseData.page != endMouseData.page) {
      bol = startMouseData.page! < endMouseData.page!
    } else {
      bol = startMouseData.loc.y <= endMouseData.loc.y
    }
    locCategory = {
      startLoc: bol ? startMouseData : endMouseData,
      endLoc: bol ? endMouseData : startMouseData,
    }

    // 计算被选中的行
    for (let itemRow of curZoneRowlist) {
      if (itemRow.renderCoordinate.endY <= locCategory.startLoc.loc.y) {
        continue
      } else if (itemRow.renderCoordinate.startY >= locCategory.endLoc.loc.y) {
        break
      } else {
        selectionRowlist.push(JSON.parse(JSON.stringify(itemRow)))
      }
    }

    // 从选中的行中，找到具体的元素
    console.log('计算选区的元素内容', selectionRowlist)
    if (!!selectionRowlist.length) {
      let maxX: number = Math.max(locCategory.startLoc.loc.x, locCategory.endLoc.loc.x),
        minX: number = Math.min(locCategory.startLoc.loc.x, locCategory.endLoc.loc.x),
        width: number = 0

      for (let rowIndex: number = 0; rowIndex < selectionRowlist.length; rowIndex++) {
        width = 0

        let curRowElementList: IElement[] = selectionRowlist[rowIndex].elementList!
        if (!!curRowElementList.length) {
          for (let i: number = 0; i < curRowElementList.length; i++) {
            let itemEl: IElement = curRowElementList[i]

            // 元素id不存在，返回执行下一次循环
            if (!itemEl.hasOwnProperty('id') || !itemEl.id) {
              continue
            }

            // 选区第一行
            if (rowIndex == 0) {
              width += itemEl.metrics!.width!
              if (width > minX) selectionELidArr.push(itemEl.id)
            } else if (rowIndex == selectionRowlist.length - 1) {
              width += itemEl.metrics!.width!
              if (width < maxX) selectionELidArr.push(itemEl.id)
            } else {
              selectionELidArr.push(itemEl.id)
            }
          }
        }
      }
      console.log('计算选区的元素内容', selectionELidArr)
      this.editor.setSelectionELidArr(selectionELidArr)
    }

    // 开始渲染
    this.editor.render({
      isSetCursor: true,
    })
  }
}
