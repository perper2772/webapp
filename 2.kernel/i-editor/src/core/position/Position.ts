/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-04 17:37:00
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
      position: IPosition = {
        offsetX: margin.marginLeft!,
        minTopBottomMargin: minTopBottomMargin!,
        headerHeight: 0,
        bodyHeight: 0,
        footerHeight: 0,
      }

    if (elementList && Object.keys(elementList).length > 0) {
      for (let key in elementList) {
        // 计算页眉, 页脚占用的高度(指对应所有的容所占的高度)
        if (key === EditorZone.HEADER || key === EditorZone.FOOTER) {
          let rowList: IRowList[] = elementList[key]?.rowList!
          if (!!rowList && rowList.length > 0) {
            for (let i: number = 0; i < rowList.length; i++) {
              let row: IRowList = rowList[i],
                rowHeight: number = row.height! > 0 ? row.height! + row.ascent! : 0
              switch (key) {
                case EditorZone.HEADER:
                  position.headerHeight += rowHeight!
                  break
                case EditorZone.FOOTER:
                  position.footerHeight += rowHeight!
                  break
              }
            }
          }
        }
      }

      // 页眉和页脚占用的高度原则都是一样的, 有没有超过上下设置的边界值， 没有超过则使用上下对应的边界值, 超过则使用本身的高度
      if (margin.marginTop! - minTopBottomMargin! > position.headerHeight) {
        position.headerHeight = margin.marginTop! - minTopBottomMargin!
      }
      if (margin.marginBottom! - minTopBottomMargin! > position.footerHeight) {
        position.footerHeight = margin.marginBottom! - minTopBottomMargin!
      }
      position.bodyHeight = height - minTopBottomMargin! * 2 - position.headerHeight - position.footerHeight
    }
    console.log(22, position)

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
