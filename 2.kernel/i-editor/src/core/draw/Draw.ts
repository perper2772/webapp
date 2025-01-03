/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-03 16:41:57
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\Draw.ts
 * @Description: 绘制信息
 */
import Editor from '../Editor'
import { Size } from '../frame/Size'
import { TableDraw } from './TableDraw'
import { EditorZone } from '../../dataset/enum/Editor'

export class Draw {
  private editor: Editor
  private size: Size
  private tableDraw: TableDraw

  constructor(editor: Editor) {
    ;(this.editor = editor), (this.size = editor.getSize())
    this.tableDraw = new TableDraw(this.editor) // 绘制页面元素
  }

  public render(payload: any) {
    let { ctx, renderHeight, rowList, startPosition, zone } = payload

    // 判断是否有渲染的面板
    if (!ctx) return

    // 初始化设置数据
    let { defaultFontColor, scale } = this.size.getScaleEditorOption(),
      offsetX: number = startPosition.bodyOffsetX, // X轴的位置
      offsetY: number = 0, // Y轴的位置
      lineSkew: boolean = false // 画线X方向是否居右偏移

    // 判断是绘制的页眉，正文， 还是页脚， 对应的起点Y轴位置是不一样的
    switch (zone) {
      case EditorZone.HEADER:
        // renderHeight = headerRenderHeight
        offsetY = startPosition.headerOffsetY
        break
      case EditorZone.BODY:
        // renderHeight = bodyRenderHeight
        offsetY = startPosition.bodyOffsetY
        break
      case EditorZone.FOOTER:
        // renderHeight = footerRenderHeight
        offsetY = startPosition.footerOffsetY
        break
    }

    // 当前行绘制到的宽度
    let renderWidth = offsetX
    renderHeight += offsetY

    // console.log(888888888888, rowList)
    // 绘制文本
    rowList.elementList.forEach((item: any, index: number) => {
      // 跳过换行符
      if (item.value === '\n') return

      // 绘制内容
      if (item.type && item.type === 'image') {
        let x: number = JSON.parse(JSON.stringify(renderWidth)),
          y: Number = JSON.parse(JSON.stringify(renderHeight - item.height)),
          w: Number = JSON.parse(JSON.stringify(item.width)),
          h: Number = JSON.parse(JSON.stringify(item.height))
        const img: HTMLImageElement = new Image()
        img.src = item.url!
        img.onload = (): void => ctx.drawImage(img, x, y, w, h)
      } else if (item.type && item.type === 'table') {
        // 绘制表格
        this.tableDraw.render(ctx, item, renderHeight - item.metrics.height, renderWidth)
      } else {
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
      }
      // 更新当前行绘制到的宽度
      renderWidth += item.metrics.width
      // ctx.restore()
    })
    // // 测试辅助线
    // ctx.moveTo(0, renderHeight)
    // ctx.lineTo(2000, renderHeight)
    // ctx.stroke()
  }
}
