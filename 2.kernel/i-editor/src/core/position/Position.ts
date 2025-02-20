/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-17 15:11:42
 * @FilePath: \webapp\2.kernel\i-editor\src\core\position\Position.ts
 * @Description: 计算相关的位置以及配置变化
 */
import Editor from '../Editor'
import { Size } from '../frame/Size'
import { IElementList, IRowList } from '../../interface/IElementList'
import { IEditorOption } from '../../interface/IEditor'
import { IPaperOption } from '../../interface/IPaperConfig'
import { IPosition } from '../../interface/IPosition'
import { EditorZone } from '../../dataset/enum/Editor'

export class Position {
  private editor: Editor
  private elementList: IElementList
  private size: Size

  constructor(editor: Editor) {
    ;(this.editor = editor), (this.elementList = this.editor.getElementList()), (this.size = editor.getSize())
  }

  /**
   * 页眉，正文，页脚 开始绘制的起点位置
   */
  public startPosition(): any {
    let elementList: IElementList = this.elementList,
      editorOption: IEditorOption = this.size.getScaleEditorOption(),
      { minTopBottomMargin, currentPaper } = editorOption,
      margin: IPaperOption = currentPaper?.margin!,
      height: number = this.size.getHeight(),
      offsetX: number = margin.marginLeft!,
      position: IPosition = {
        headerOffsetX: offsetX,
        headerOffsetY: minTopBottomMargin!,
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
          for (let i: number = 0; i < rowList.length; i++) {
            // 注意: 当前行高度为0，代表不占位置的换行符(\n)，不计算到页面高度之中
            let row: IRowList = rowList[i],
              rowHeight: number = row.height! > 0 ? row.height! + row.ascent! : 0
            switch (key) {
              case EditorZone.HEADER:
                position.headerHeight += rowHeight!
                break
              case EditorZone.BODY:
                position.bodyHeight += rowHeight!
                break
              case EditorZone.FOOTER:
                position.footerHeight += rowHeight!
                break
            }
          }
        }
      }

      // 不管分页还是连页，页眉和页脚占用的高度原则都是一样的, 有没有超过上下设置的边界值， 没有超过则使用上下对应的边界值, 超过则使用本身的高度
      // 不管分页还是连页，页眉和正文绘制的起始点Y轴都一样的
      if (margin.marginTop! - minTopBottomMargin! > position.headerHeight) {
        position.headerHeight = margin.marginTop! - minTopBottomMargin!
      }
      if (margin.marginBottom! - minTopBottomMargin! > position.footerHeight) {
        position.footerHeight = margin.marginBottom! - minTopBottomMargin!
      }
      position.bodyOffsetY = position.headerHeight + minTopBottomMargin!

      // 分页情况
      position.bodyHeight = height - minTopBottomMargin! * 2 - position.headerHeight - position.footerHeight
      // // 分页和连页的情况， 正文的高度也是不一样
      // if (this.editor.getIsPagingMode()) {
      //   // 分页情况
      //   position.bodyHeight = height - minTopBottomMargin! * 2 - position.headerHeight - position.footerHeight
      // } else {
      //   // 连页情况
      //   position.bodyHeight = position.bodyHeight < height ? height : position.bodyHeight
      // }

      // 分页和连页，页脚绘制的起始点Y轴逻辑原则都是一样
      position.footerOffsetY = height - margin.marginBottom!
    }
    return position
  }

  /**
   * 将相对于浏览器窗口的坐标转换成相对于页面canvas
   *
   * @param e
   * @param canvas canvas元素节点
   * */
  public toCanvas(e: any, canvas: HTMLCanvasElement) {
    let { left, top } = canvas.getBoundingClientRect()
    return {
      x: e.clientX - left,
      y: e.clientY - top,
    }
  }
}
