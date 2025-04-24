/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-24 16:01:02
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawSeparator.ts
 * @Description: 绘制分隔线
 */
import { BorderType } from '../../dataset/enum/ElementType'
import { PAGE } from '../../dataset/constant/Common'
export class DrawSeparator {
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
    console.log(7777777777, item)
    // 设置线条样式
    ctx.lineWidth = (item.borderWidth ? item.borderWidth : 1) * 0.5 // 线条宽度
    ctx.strokeStyle = item.borderColor ? item.borderColor : 'blue' // 线条颜色
    if (item.borderType == BorderType.SOLID) {
      // 绘制实线
      ctx.translate(0.5, 0.5)
      ctx.setLineDash([]) // 清除虚线设置
      ctx.beginPath()
      ctx.moveTo(renderWidth, renderHeight - item.metrics.height / 2)
      ctx.lineTo(renderWidth + item.metrics.width, renderHeight - item.metrics.height / 2)
      ctx.stroke()
      ctx.translate(-0.5, -0.5)
    } else if (item.borderType == BorderType.DASHED) {
      ctx.translate(0.5, 0.5)
      // 绘制虚线
      ctx.setLineDash([8, 4]) // [线段长度, 间隔长度]
      ctx.beginPath()
      ctx.moveTo(renderWidth, renderHeight - item.metrics.height / 2)
      ctx.lineTo(renderWidth + item.metrics.width, renderHeight - item.metrics.height / 2)
      ctx.stroke()
      ctx.translate(-0.5, -0.5)
    } else if (item.borderType == BorderType.DOTTED) {
      ctx.translate(0.5, 0.5)
      // 绘制点线
      ctx.setLineDash([2, 2]) // [点长度, 间隔长度]
      ctx.beginPath()
      ctx.moveTo(renderWidth, renderHeight - item.metrics.height / 2)
      ctx.lineTo(renderWidth + item.metrics.width, renderHeight - item.metrics.height / 2)
      ctx.stroke()
      ctx.translate(-0.5, -0.5)
    } else if (item.borderType == BorderType.DOUBLE) {
      ctx.translate(0.5, 0.5)
      // 绘制双线
      ctx.setLineDash([]) // 清除虚线设置
      ctx.beginPath()
      ctx.moveTo(renderWidth, renderHeight - item.metrics.height / 2)
      ctx.lineTo(renderWidth + item.metrics.width, renderHeight - item.metrics.height / 2)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(renderWidth, renderHeight - item.metrics.height / 2 + item.borderWidth * 3)
      ctx.lineTo(renderWidth + item.metrics.width, renderHeight - item.metrics.height / 2 + item.borderWidth * 3)
      ctx.stroke()
      ctx.translate(-0.5, -0.5)
    } else if (item.value == PAGE) {
      // 绘制换页符
      ctx.beginPath()
      ctx.translate(0.5, 0.5)
      ctx.strokeStyle = '#555' // 设置线条颜色
      ctx.setLineDash([])
      ctx.setLineDash([8, 5]) // [线段长度, 间隔长度]
      ctx.moveTo(renderWidth, renderHeight - item.metrics.height / 3)
      ctx.lineTo(renderWidth + item.metrics.width, renderHeight - item.metrics.height / 3)
      ctx.translate(-0.5, -0.5)

      // 绘制“换页符”文字
      ctx.font = item.metrics.height + 'px Arial' // 设置字体
      ctx.fillStyle = '#555' // 设置文字颜色
      ctx.fillText('换页符', renderWidth + item.metrics.width / 2 - 40, renderHeight)
      ctx.stroke()
    }
  }
}
