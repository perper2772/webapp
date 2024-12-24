/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-19 17:31:29
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\MarginLine.ts
 * @Description: 设置纸张边界辅助线
 */
import Editor from '../Editor'
import { Size } from './Size'
import { IEditorConfig } from '../../interface/IEditor'
import { IPaperOption } from '../../interface/IPaperConfig'

export class MarginLine {
  private editor: Editor
  private editorOption: IEditorConfig
  private size: Size

  constructor(editor: Editor) {
    this.editor = editor
    this.editorOption = editor.getEditorOption()
    this.size = editor.getSize()
  }

  /**
   * 设置纸张边界辅助线
   */
  public setMarginLine(ctx: CanvasRenderingContext2D, pageNo: number) {
    const { marginIndicatorColor, currentPaper, scale } = this.editorOption,
      marginIndicatorSize: number = this.size.getMarginIndicatorSize(),
      width: number = this.size.getWidth(),
      height: number = this.editor.getIsPagingMode() ? this.size.getHeight() : this.editor.getCanvasHeight(pageNo),
      margins: IPaperOption = currentPaper?.margin!,
      leftTopPoint: [number, number] = [margins.marginLeft! * scale!, margins.marginTop! * scale!],
      rightTopPoint: [number, number] = [width - margins.marginRight! * scale!, margins.marginTop! * scale!],
      leftBottomPoint: [number, number] = [margins.marginLeft! * scale!, height - margins.marginBottom! * scale!],
      rightBottomPoint: [number, number] = [width - margins.marginRight! * scale!, height - margins.marginBottom! * scale!]

    ctx.save()
    ctx.translate(0.5, 0.5)
    ctx.strokeStyle = marginIndicatorColor!
    ctx.beginPath()
    // 左上辅助线
    ctx.moveTo(leftTopPoint[0] - marginIndicatorSize, leftTopPoint[1])
    ctx.lineTo(...leftTopPoint)
    ctx.lineTo(leftTopPoint[0], leftTopPoint[1] - marginIndicatorSize)
    // 右上辅助线
    ctx.moveTo(rightTopPoint[0] + marginIndicatorSize, rightTopPoint[1])
    ctx.lineTo(...rightTopPoint)
    ctx.lineTo(rightTopPoint[0], rightTopPoint[1] - marginIndicatorSize)
    // 左下辅助线
    ctx.moveTo(leftBottomPoint[0] - marginIndicatorSize, leftBottomPoint[1])
    ctx.lineTo(...leftBottomPoint)
    ctx.lineTo(leftBottomPoint[0], leftBottomPoint[1] + marginIndicatorSize)
    // 右下辅助线
    ctx.moveTo(rightBottomPoint[0] + marginIndicatorSize, rightBottomPoint[1])
    ctx.lineTo(...rightBottomPoint)
    ctx.lineTo(rightBottomPoint[0], rightBottomPoint[1] + marginIndicatorSize)
    ctx.stroke()
    ctx.restore()
  }
}
