/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-24 15:57:14
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\MarginLine.ts
 * @Description: 设置纸张边界辅助线
 */
import Editor from '../Editor'
import { Size } from './Size'
import { IPaperOption } from '../../interface/IPaperConfig'

export class MarginLine {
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
  public setMarginLine(ctx: CanvasRenderingContext2D, pageNo?: number) {
    const { marginIndicatorColor, currentPaper, marginIndicatorSize } = this.size.getScaleEditorOption(),
      width: number = this.size.getWidth(),
      // height: number = this.editor.getIsPagingMode() ? this.size.getHeight() : this.editor.getCanvasHeight(pageNo),
      // height: number = this.editor.getCanvasHeight(pageNo),
      height: number = this.editor.getSize().getHeight(),
      margins: IPaperOption = currentPaper?.margin!,
      leftTopPoint: [number, number] = [margins.marginLeft!, margins.marginTop!],
      rightTopPoint: [number, number] = [width - margins.marginRight!, margins.marginTop!],
      leftBottomPoint: [number, number] = [margins.marginLeft!, height - margins.marginBottom!],
      rightBottomPoint: [number, number] = [width - margins.marginRight!, height - margins.marginBottom!]
    ctx.save()
    ctx.beginPath()
    ctx.setLineDash([])
    ctx.translate(0.5, 0.5)
    ctx.strokeStyle = marginIndicatorColor!
    ctx.lineWidth = 0.5
    // 左上辅助线
    ctx.moveTo(leftTopPoint[0] - marginIndicatorSize!, leftTopPoint[1])
    ctx.lineTo(...leftTopPoint)
    ctx.lineTo(leftTopPoint[0], leftTopPoint[1] - marginIndicatorSize!)
    // 右上辅助线
    ctx.moveTo(rightTopPoint[0] + marginIndicatorSize!, rightTopPoint[1])
    ctx.lineTo(...rightTopPoint)
    ctx.lineTo(rightTopPoint[0], rightTopPoint[1] - marginIndicatorSize!)
    // 左下辅助线
    ctx.moveTo(leftBottomPoint[0] - marginIndicatorSize!, leftBottomPoint[1])
    ctx.lineTo(...leftBottomPoint)
    ctx.lineTo(leftBottomPoint[0], leftBottomPoint[1] + marginIndicatorSize!)
    // 右下辅助线
    ctx.moveTo(rightBottomPoint[0] + marginIndicatorSize!, rightBottomPoint[1])
    ctx.lineTo(...rightBottomPoint)
    ctx.lineTo(rightBottomPoint[0], rightBottomPoint[1] + marginIndicatorSize!)
    ctx.translate(-0.5, -0.5)
    ctx.stroke()
    ctx.restore()
  }
}
