/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-17 18:31:55
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\pageNumber.ts
 * @Description: 页码
 */
import Editor from '../Editor'
import { Size } from './Size'

export class PageNumber {
  private editor: Editor
  private size: Size

  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }

  /**
   * 设置纸张边界辅助线
   *
   * @param ctx 哪一个画布
   * @param pageNo 页码
   */
  public setPageNumber(ctx: CanvasRenderingContext2D, pageNo: number, totalNumber: number) {
    const { defaultFontSize, defaultFontFamily, minTopBottomMargin } = this.size.getScaleEditorOption(),
      width: number = this.size.getWidth(),
      height: number = this.editor.getCanvasHeight(pageNo),
      value: string = `第${pageNo + 1}页，共${totalNumber}页`,
      style: string = `${Number(defaultFontSize) - 2}px ${defaultFontFamily}`

    ctx.font = style
    const measureText = this.size.measureText(ctx, { style, value })
    ctx.fillText(value, (width - measureText.width!) / 2, height - minTopBottomMargin!)
  }
}
