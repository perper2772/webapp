/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-29 15:32:22
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\frame\PageNumber.ts
 * @Description: 页码
 */
import Editor from '../Editor'

export class PageNumber {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 设置纸张边界辅助线
   *
   * @param ctx 哪一个画布
   * @param pageNo 页码
   */
  public setPageNumber(ctx: CanvasRenderingContext2D, pageNo: number) {
    const { defaultFontSize, defaultFontFamily, minTopBottomMargin } = this.editor.getSize().getScaleEditorOption(),
      width: number = this.editor.getSize().getWidth(),
      height: number = this.editor.getSize().getHeight(),
      value: string = `第 ${pageNo + 1} 页`,
      style: string = `${Number(defaultFontSize) - 2}px ${defaultFontFamily}`

    ctx.save()
    ctx.beginPath()
    ctx.font = style
    const measureText = this.editor.getSize().measureText(ctx, { style, value })
    ctx.fillText(
      value,
      Math.floor((width - measureText.width!) / 2),
      Math.floor(height - minTopBottomMargin!) + defaultFontSize! / 2
    )
    ctx.stroke()
    ctx.restore()
  }
}
