/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-06 13:10:22
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawText.ts
 * @Description: 绘制文字信息
 */
import Editor from '../Editor'
import { Size } from '../frame/Size'
export class DrawText {
  private editor: Editor
  private size: Size
  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }

  // 渲染文字信息
  public render(flag: any) {
    // ctx: 绘制的画布
    // renderWidth： x轴的位置
    // renderHeight: y轴绘制的位置
    // item: 绘制的元素
    // rowList: 绘制当前行的信息
    // index： 绘制的元素的索引
    // lineSkew: 画线X方向是否居右偏移（主要是下画线或者删除线）

    // 初始化数据
    let { defaultFontColor } = this.size.getScaleEditorOption(),
      { ctx, renderWidth, renderHeight, item, rowList, index, lineSkew = false } = flag

    ctx.save()

    // 渲染背景色
    if (item.backgroundColor) {
      // ctx.save()
      ctx.beginPath()
      ctx.fillStyle = item.backgroundColor
      ctx.fillRect(
        renderWidth,
        renderHeight - rowList.height - rowList.ascent,
        item.metrics.width,
        rowList.height + rowList.ascent + rowList.descent
      )
      // ctx.restore()
    }

    // 渲染文字
    ctx.font = item.style
    ctx.fillStyle = item.color || defaultFontColor
    ctx.textBaseline = 'bottom'

    // 判断当前的文本信息是上标还是小标
    // 如果是上标或下标，位置以前一个文本信息的高度来控制位置， 如果前一个文本不存在，则以下一个文本信息为准
    if (item.sub || item.super) {
      let j: number = index + (index > 0 ? -1 : 1),
        prevValue: any = rowList.elementList[j]
      // 下标
      if (item.sub) {
        ctx.fillText(item.value, renderWidth, renderHeight + prevValue.metrics.height / 2)
      }
      // 上标
      if (item.super) {
        ctx.fillText(item.value, renderWidth, renderHeight - prevValue.metrics.height / 2)
      }
    } else {
      ctx.fillText(item.value, renderWidth, renderHeight)
    }

    // 渲染下划线 或者 渲染删除线
    if (item.underLine || item.lineThrough) {
      // ctx.save()
      ctx.beginPath()
      ctx.imageSmoothingEnabled = false
      ctx.translate(0.5, 0.5)
      ctx.lineWidth = 1
      ctx.strokeStyle = item.color

      // 不管是下划线还是删除线， lineSkew为true， 起点在X轴的位置都向负方向偏移5个像素（防止绘制每一个信息的线连接处又空隙的问题）
      // 渲染下划线
      if (item.underLine) {
        ctx.moveTo(Math.floor(renderWidth - (!lineSkew ? 0 : 5)), Math.floor(renderHeight))
        ctx.lineTo(Math.floor(renderWidth + item.metrics.width), Math.floor(renderHeight))
      }
      // 渲染删除线
      if (item.lineThrough) {
        ctx.moveTo(Math.floor(renderWidth - (!lineSkew ? 0 : 5)), Math.floor(renderHeight - rowList.height / 2))
        ctx.lineTo(Math.floor(renderWidth + item.metrics.width), Math.floor(renderHeight - rowList.height / 2))
      }

      lineSkew = true
      ctx.stroke()
      // ctx.restore()
    }
    ctx.restore()
    return lineSkew
  }
}
