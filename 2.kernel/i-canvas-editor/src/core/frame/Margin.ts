/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-05 11:16:26
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\core\frame\Margin.ts
 * @Description: 设置纸张边界辅助线
 */
import { IEditorConfig } from '../../interface/IEditor'
import { IPaperOption } from '../../interface/IPaperConfig'
import { getWidth, getHeight, getMarginIndicatorSize } from './PaperSize'

export const Margin = (flag: IEditorConfig, ctx: CanvasRenderingContext2D) => {
  let { marginIndicatorColor, currentPaper } = flag,
    marginIndicatorSize: number = getMarginIndicatorSize(flag),
    width: number = getWidth(flag),
    height: number = getHeight(flag),
    margins: IPaperOption = currentPaper?.margin!,
    leftTopPoint: [number, number] = [margins.marginLeft!, margins.marginTop!],
    rightTopPoint: [number, number] = [width - margins.marginRight!, margins.marginTop!],
    leftBottomPoint: [number, number] = [margins.marginLeft!, height - margins.marginBottom!],
    rightBottomPoint: [number, number] = [width - margins.marginRight!, height - margins.marginBottom!]

  ctx.save()
  ctx.translate(0.5, 0.5)
  ctx.strokeStyle = marginIndicatorColor!
  ctx.beginPath()
  // 上左
  ctx.moveTo(leftTopPoint[0] - marginIndicatorSize, leftTopPoint[1])
  ctx.lineTo(...leftTopPoint)
  ctx.lineTo(leftTopPoint[0], leftTopPoint[1] - marginIndicatorSize)
  // 上右
  ctx.moveTo(rightTopPoint[0] + marginIndicatorSize, rightTopPoint[1])
  ctx.lineTo(...rightTopPoint)
  ctx.lineTo(rightTopPoint[0], rightTopPoint[1] - marginIndicatorSize)
  // 下左
  ctx.moveTo(leftBottomPoint[0] - marginIndicatorSize, leftBottomPoint[1])
  ctx.lineTo(...leftBottomPoint)
  ctx.lineTo(leftBottomPoint[0], leftBottomPoint[1] + marginIndicatorSize)
  // 下右
  ctx.moveTo(rightBottomPoint[0] + marginIndicatorSize, rightBottomPoint[1])
  ctx.lineTo(...rightBottomPoint)
  ctx.lineTo(rightBottomPoint[0], rightBottomPoint[1] + marginIndicatorSize)
  ctx.stroke()
  ctx.restore()
}
