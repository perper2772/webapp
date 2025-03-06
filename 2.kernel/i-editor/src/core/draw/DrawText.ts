/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-13 10:15:46
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawText.ts
 * @Description: 绘制文字信息
 */
import Editor from '../Editor'
import { CONTROL_SYMBOL } from '../../dataset/constant/Common'

export class DrawText {
  private editor: Editor
  private textMetricsCache: { [key: string]: TextMetrics } = {}

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 渲染文字信息
   *
   * @param flag 绘制文字的信息
   * @param ctx 哪一个画布
   * @param renderWidth X轴的位置
   * @param renderHeight Y轴的位置
   * @param item 绘制的元素
   * @param rowList 行的数据
   * @param index 绘制元素的索引
   * @param lineSkew 画线X方向是否居右偏移（主要是下画线或者删除线）
   */
  public render(flag: any) {
    // 初始化数据
    let { defaultFontColor, controlBackGroundColor, controlColor } = this.editor.getSize().getScaleEditorOption(),
      { ctx, renderWidth, renderHeight, item, rowList, index, lineSkew = false } = flag,
      isControlSymbol: boolean =
        item.controlId &&
        (CONTROL_SYMBOL.CONTROL_TYPE_1.includes(item.value) || CONTROL_SYMBOL.CONTROL_TYPE_2.includes(item.value))

    ctx.save()

    // 渲染背景色 和 控件标记背景色
    if (item.controlId) {
      ctx.beginPath()
      ctx.fillStyle = controlBackGroundColor
      ctx.fillRect(renderWidth, renderHeight - rowList.height, item.metrics.width, rowList.height)
    }
    if (item.backgroundColor) {
      ctx.beginPath()
      ctx.fillStyle = item.backgroundColor
      ctx.fillRect(
        renderWidth,
        renderHeight - rowList.height - rowList.ascent / 2,
        item.metrics.width,
        rowList.height + rowList.ascent
      )
    }

    // 渲染文字
    if (isControlSymbol) item.style += ' bold'
    ctx.font = item.style + (isControlSymbol ? ' bold' : '')
    ctx.fillStyle = isControlSymbol ? controlColor : item.color || defaultFontColor
    ctx.textBaseline = 'bottom'

    // 使用缓存的文本度量
    const textKey = `${item.value}-${item.style}-${item.color}`
    if (!this.textMetricsCache[textKey]) {
      this.textMetricsCache[textKey] = ctx.measureText(item.value)
    }
    const metrics = this.textMetricsCache[textKey]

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
      ctx.beginPath()
      ctx.imageSmoothingEnabled = false
      ctx.translate(0.5, 0.5)
      ctx.lineWidth = 1
      ctx.strokeStyle = item.color

      // 不管是下划线还是删除线， lineSkew为true， 起点在X轴的位置都向负方向偏移5个像素（防止绘制每一个信息的线连接处又空隙的问题）
      // 渲染下划线
      if (item.underLine) {
        ctx.moveTo(Math.floor(renderWidth - (!lineSkew ? 0 : 5)), Math.floor(renderHeight))
        ctx.lineTo(Math.floor(renderWidth + metrics.width), Math.floor(renderHeight))
      }
      // 渲染删除线
      if (item.lineThrough) {
        ctx.moveTo(Math.floor(renderWidth - (!lineSkew ? 0 : 5)), Math.floor(renderHeight - rowList.height / 2))
        ctx.lineTo(Math.floor(renderWidth + metrics.width), Math.floor(renderHeight - rowList.height / 2))
      }

      lineSkew = true
      ctx.stroke()
    }
    ctx.restore()
    return lineSkew
  }
}
