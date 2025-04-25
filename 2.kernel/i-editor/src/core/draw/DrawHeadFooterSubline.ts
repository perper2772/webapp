/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-25 17:25:19
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawHeadFooterSubline.ts
 * @Description: 绘制页眉和页脚的辅助线
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { EditorZone } from '../../dataset/enum/Editor'

export class DrawHeadFooterSubline {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor // 编辑器
  }

  /**
   * @param payload 绘制的数据
   * @param ctx 那个画布
   */
  public render(ctx: CanvasRenderingContext2D) {
    let elementList: IElementList = this.editor.getElementList(),
      { minTopBottomMargin, headerHeight, bodyHeight } = this.editor.getPosition().startPosition(),
      headElementList: IElement[] | undefined = elementList.header?.elementList,
      footerElementList: IElement[] | undefined = elementList.footer?.elementList,
      width: number = this.editor.getSize().getWidth()

    // 绘制页眉辅助线
    if (!!headElementList && headElementList.length > 0) {
      this.drawDashedLine(ctx, 0, headerHeight + minTopBottomMargin, width, headerHeight + minTopBottomMargin, 5, 5, '#ccc')
      this.drawSupportingText(ctx, 0, headerHeight + minTopBottomMargin, EditorZone.HEADER)
    }

    // 绘制页脚辅助线
    if (!!footerElementList && footerElementList.length > 0) {
      this.drawDashedLine(
        ctx,
        0,
        headerHeight + minTopBottomMargin + bodyHeight,
        width,
        headerHeight + minTopBottomMargin + bodyHeight,
        5,
        5,
        '#ccc'
      )
      this.drawSupportingText(ctx, 0, headerHeight + minTopBottomMargin + bodyHeight, EditorZone.FOOTER)
    }
  }

  // 绘制辅助线
  public drawDashedLine(
    ctx: CanvasRenderingContext2D,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLength: number,
    gapLength: number,
    color: string = 'black'
  ) {
    ctx.translate(0.5, 0.5)
    ctx.beginPath()
    ctx.setLineDash([])
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.strokeStyle = color // 设置线条颜色
    ctx.lineWidth = 0.5 // 设置线条宽度
    // 设置虚线模式，例如[dashLength, gapLength]
    // dashLength: 虚线每一节的宽度； gapLength：虚线与虚线之间的间隔
    ctx.setLineDash([dashLength, gapLength])
    ctx.translate(-0.5, -0.5)
    ctx.stroke()
    ctx.restore()
  }

  public drawSupportingText(ctx: CanvasRenderingContext2D, x: number, y: number, zone: string) {
    let value: string = zone == EditorZone.HEADER ? '页眉' : '页脚',
      textInfo = this.editor.getComputeElment().render({ value, fontSize: 13 }),
      w: number = textInfo.metrics!.width! + textInfo.metrics!.ascent!,
      h: number = textInfo.metrics!.height! + textInfo.metrics!.ascent! / 2,
      fr_y: number = y - h,
      ft_x: number = x + textInfo.metrics!.ascent! / 2,
      ft_y: number = y - textInfo.metrics!.ascent! / 2

    if (zone == EditorZone.FOOTER) {
      fr_y = y + 1
      ft_y += h
    }

    ctx.save()
    // 渲染背景色
    ctx.beginPath()
    ctx.fillStyle = '#aeaeae'
    ctx.fillRect(x + 2, fr_y, w, h)
    ctx.font = textInfo.style!
    ctx.fillStyle = '#fff'
    ctx.fillText(value, ft_x + 2, ft_y)
    ctx.stroke()
    ctx.restore()
  }
}
