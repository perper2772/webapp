/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-09 10:47:54
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\draw\DrawHeadFooter.ts
 * @Description: 绘制页眉和页脚
 */
import Editor from '../Editor'
import { Draw } from './Draw'
import { MarginLine } from '../frame/MarginLine'
import { PageNumber } from '../frame/PageNumber'
import { DrawHeadFooterSubline } from './DrawHeadFooterSubline'
import { IElementList, IRowList } from '../../interface/IElementList'
import { EditorZone } from '../../dataset/enum/Editor'

export class DrawHeadFooter {
  private editor: Editor
  private draw: Draw
  private marginLine: MarginLine
  private pageNumber: PageNumber
  private drawHeadFooterSubline: DrawHeadFooterSubline

  constructor(editor: Editor) {
    ;(this.editor = editor), // 编辑器
      (this.draw = new Draw(this.editor)), // 绘制元素
      (this.marginLine = new MarginLine(this.editor)), // 绘制边界辅助线
      (this.pageNumber = new PageNumber(this.editor)), // 绘制页码
      (this.drawHeadFooterSubline = new DrawHeadFooterSubline(this.editor)) // 绘制页眉和页脚的辅助线
  }

  /**
   * @param payload 绘制的数据
   * @param ctx 那个画布
   * @param renderHeight 绘制Y轴元素的位置
   * @param rowList 绘制每一行的数据
   * @param startPosition 初始化对应页眉，正文，页脚相关的位置信息
   * @param zone 那个区域
   */
  public render(ctx: CanvasRenderingContext2D, page: number) {
    let elementList: IElementList = this.editor.getElementList(),
      { offsetX, minTopBottomMargin, headerHeight, bodyHeight } = this.editor.getPosition().startPosition(),
      headElementList: IRowList[] | undefined = elementList.header?.rowList,
      footerElementList: IRowList[] | undefined = elementList.footer?.rowList,
      renderHeight: number = minTopBottomMargin,
      renderCoordinate = {
        startPage: page + 1,
        endPage: page + 1,
      }

    // 绘制页眉
    if (!!headElementList && headElementList.length > 0) {
      for (let row of headElementList) {
        let curHeight: number = row.height! > 0 ? row.height! + row.ascent! : 0
        renderHeight += curHeight
        row.renderCoordinate = {
          ...renderCoordinate,
          startY: renderHeight - curHeight,
          endY: renderHeight,
        }
        this.draw.render({ ctx, renderHeight, rowList: row, renderWidth: offsetX, zone: EditorZone.HEADER })
      }
    }

    // 绘制页眉
    if (!!footerElementList && footerElementList.length > 0) {
      renderHeight = minTopBottomMargin + headerHeight + bodyHeight
      for (let row of footerElementList) {
        let curHeight: number = row.height! > 0 ? row.height! + row.ascent! : 0
        renderHeight += curHeight
        row.renderCoordinate = {
          ...renderCoordinate,
          startY: renderHeight - curHeight,
          endY: renderHeight,
        }
        this.draw.render({ ctx, renderHeight, rowList: row, renderWidth: offsetX, zone: EditorZone.FOOTER })
      }
    }

    // 绘制边界辅助线
    this.marginLine.setMarginLine(ctx)

    // 绘制页码
    this.pageNumber.setPageNumber(ctx, page)

    // 绘制页眉页脚的辅助线
    this.drawHeadFooterSubline.render(ctx)
  }
}
