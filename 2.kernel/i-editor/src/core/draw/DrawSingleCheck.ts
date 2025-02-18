/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-18 17:35:14
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawImage.ts
 * @Description: 绘制分隔线
 */
import { ElementType } from '../../dataset/enum/ElementType'

export class DrawSingleCheck {
  /**
   * 渲染图片
   *
   * @param flag 绘制图片的信息
   * @param ctx 哪一个画布
   * @param renderWidth X轴的位置
   * @param renderHeight Y轴的位置
   * @param item 绘制的元素
   */
  public render(flag: any) {
    let { ctx, renderWidth, renderHeight, item } = flag
    if (item.type == ElementType.RADIO) {
      // 单选框绘制逻辑
      this.drawRadio(ctx, renderWidth, renderHeight, item)
    } else if (item.type == ElementType.CHECKBOX) {
      // 多选框绘制逻辑
    }
  }

  /**
   * 绘制单选框及其描述值
   *
   * @param ctx 画布上下文
   * @param x X轴位置
   * @param y Y轴位置
   * @param item 单选框元素信息
   */
  private drawRadio(ctx: CanvasRenderingContext2D, x: number, y: number, item: any) {
    const radius = 8 // 单选框半径
    const textPadding = 10 // 文本与单选框之间的间距

    // 绘制单选框圆圈
    ctx.beginPath()
    ctx.arc(x + radius, y - item.metrics.height / 2, radius, 0, Math.PI * 2, false)
    ctx.lineWidth = 2
    ctx.strokeStyle = '#000'
    ctx.stroke()

    // 如果单选框被选中，绘制填充圆点
    if (item.value) {
      ctx.beginPath()
      ctx.arc(x + radius, y - item.metrics.height / 2, radius - 3, 0, Math.PI * 2, false)
      ctx.fillStyle = '#000'
      ctx.fill()
    }

    // 绘制描述值文本
    if (item.label) {
      ctx.font = '14px Arial'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = '#000'
      ctx.fillText(item.label, x + radius + textPadding, y)
    }
  }
}
