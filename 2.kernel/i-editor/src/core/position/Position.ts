/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-24 11:29:37
 * @FilePath: \webapp\2.kernel\i-editor\src\core\position\Position.ts
 * @Description: 计算相关的位置
 */
import Editor from '../Editor'
import { Size } from '../frame/Size'
import { IElementList, IRowList } from '../../interface/IElementList'
import { IPaperOption } from '../../interface/IPaperConfig'
import { IPosition } from '../../interface/IPosition'
import { EditorZone } from '../../dataset/enum/Editor'

export class Position {
  private editor: Editor
  private elementList: IElementList
  private size: Size

  constructor(editor: Editor) {
    ;(this.editor = editor), (this.elementList = this.editor.getElementList())
    this.size = editor.getSize()
  }

  /**
   * 页眉，正文，页脚 开始绘制的起点位置
   */
  public startPosition() {
    let { minTopBottomMargin, currentPaper, scale } = this.editor.getEditorOption(),
      elementList: IElementList = this.elementList,
      margin: IPaperOption = currentPaper?.margin!,
      height: number = this.size.getHeight(),
      offsetX: number = margin.marginLeft! * scale!,
      position: IPosition = {
        headerOffsetX: offsetX,
        headerOffsetY: minTopBottomMargin! * scale!,
        headerHeight: 0,
        bodyOffsetX: offsetX,
        bodyOffsetY: 0,
        bodyHeight: 0,
        footerOffsetX: offsetX,
        footerOffsetY: 0,
        footerHeight: 0,
      }

    if (elementList && Object.keys(elementList).length > 0) {
      // 计算页眉，正文，页脚占用的高度(指对应所有的容所占的高度)
      for (let key in elementList) {
        let rowList: IRowList[] = elementList[key]?.rowList
        if (!!rowList && rowList.length > 0) {
          for (let row of rowList) {
            switch (key) {
              case EditorZone.HEADER:
                position.headerHeight += row.height!
                break
              case EditorZone.BODY:
                position.bodyHeight += row.height!
                break
              case EditorZone.FOOTER:
                position.footerHeight += row.height!
                break
            }
          }
        }
      }

      // 不管分页还是连页，页眉和页脚占用的高度原则都是一样的, 有没有超过上下设置的边界值， 没有超过则使用上下对应的边界值, 超过则使用本身的高度
      // 不管分页还是连页，页眉和正文绘制的起始点Y轴都一样的
      if (margin.marginTop! * scale! - minTopBottomMargin! * scale! > position.headerHeight) {
        position.headerHeight = margin.marginTop! * scale! - minTopBottomMargin! * scale!
      }
      if (margin.marginBottom! * scale! - minTopBottomMargin! * scale! > position.footerHeight) {
        position.footerHeight = margin.marginBottom! * scale! - minTopBottomMargin! * scale!
      }
      position.bodyOffsetY = position.headerHeight + minTopBottomMargin! * scale!

      // 分页和连页的情况， 正文的高度也是不一样
      if (this.editor.getIsPagingMode()) {
        // 分页情况
        position.bodyHeight = height - minTopBottomMargin! * scale! * 2 - position.headerHeight - position.footerHeight
      } else {
        // 连页情况
        position.bodyHeight = position.bodyHeight < height ? height : position.bodyHeight
      }

      // 分页和连页，页脚绘制的起始点Y轴逻辑原则都是一样
      position.footerOffsetY = height - margin.marginBottom! * scale!
    }
    return position
  }
}
