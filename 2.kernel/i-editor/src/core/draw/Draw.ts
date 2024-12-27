/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-27 13:41:06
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
      offsetX: number = startPosition.bodyOffsetX,
      offsetY: number = 0
    // renderHeight: number = 0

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

    // 绘制文本
    rowList.elementList.forEach((item: any) => {
      // 跳过换行符
      if (item.value === '\n') return

      // 绘制内容
      if (item.type && item.type === 'image') {
        const img: HTMLImageElement = new Image()
        img.src = item.url!
        img.onload = (): void => ctx.drawImage(img, renderWidth, renderHeight - item.height, item.width, item.height)
      } else if (item.type && item.type === 'table') {
        console.log(item.metrics, 'table')

        // 绘制表格
        this.tableDraw.render(ctx, renderHeight - item.metrics.height, item, startPosition)
      } else {
        ctx.save()
        // 渲染文字
        ctx.font = item.style
        ctx.fillStyle = item.color || defaultFontColor
        ctx.fillText(item.value, renderWidth, renderHeight)

        // 更新当前行绘制到的宽度
        renderWidth += item.metrics.width
        ctx.restore()
      }
    })
    // // 测试辅助线
    // ctx.moveTo(0, renderHeight)
    // ctx.lineTo(2000, renderHeight)
    // ctx.stroke()
  }
}
