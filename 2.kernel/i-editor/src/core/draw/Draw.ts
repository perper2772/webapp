/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-10 15:12:09
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\Draw.ts
 * @Description: 绘制信息
 */
import Editor from '../Editor'
import { TableDraw } from './TableDraw'
import { DrawImage } from './DrawImage'
import { DrawText } from './DrawText'
import { DrawTextDropDown } from './DrawTextDropDown'
import { EditorZone } from '../../dataset/enum/Editor'
import { ElementType } from '../../dataset/enum/ElementType'
export class Draw {
  private editor: Editor
  private tableDraw: TableDraw
  private drawImage: DrawImage
  private drawText: DrawText
  private drawTextDropDown: DrawTextDropDown

  constructor(editor: Editor) {
    ;(this.editor = editor), (this.tableDraw = new TableDraw(this.editor)) // 绘制表格
    this.drawImage = new DrawImage() // 绘制图片
    this.drawText = new DrawText(this.editor) // 绘制文字信息
    this.drawTextDropDown = new DrawTextDropDown(this.editor) // 绘制文字信息
  }

  /**
   * @param payload 绘制的数据
   * @param ctx 那个画布
   * @param renderHeight 绘制Y轴元素的位置
   * @param rowList 绘制每一行的数据
   * @param startPosition 初始化对应页眉，正文，页脚相关的位置信息
   * @param zone 那个区域
   */
  public render(payload: any) {
    let { ctx, renderHeight, rowList, startPosition, zone } = payload

    // 判断是否有渲染的面板
    if (!ctx) return

    // 初始化设置数据
    let offsetX: number = startPosition.bodyOffsetX, // X轴的位置
      offsetY: number = 0, // Y轴的位置
      offsetRowY: number = rowList.ascent! / 2, // 绘制每一行向Y轴上方移动的偏移值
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
    renderHeight += offsetY - offsetRowY

    // 绘制文本
    rowList.elementList.forEach((item: any, index: number) => {
      // 跳过换行符
      if (item.value === '\n' || !item.metrics) return

      // 绘制内容
      if (
        item.type &&
        (item.type === ElementType.IMAGE ||
          item.type === ElementType.BAR_CODE ||
          item.type === ElementType.QR_CODE ||
          item.type === ElementType.SIGNATURE)
      ) {
        // 绘制图片
        this.drawImage.render({ ctx, renderWidth, renderHeight, item })
        window.requestAnimationFrame(this.render)
      } else if (item.type && item.type === ElementType.TABLE) {
        // 绘制表格
        // this.tableDraw.render(ctx, item, renderHeight, renderWidth, this)
      } else if (item.type && item.type === ElementType.DROP_DOWN_BOX) {
        // 绘制下拉框
        console.log('绘制下拉框', item)
        this.drawTextDropDown.render({ ctx, renderWidth, renderHeight, item, rowList, index })
      } else {
        // 绘制文字信息
        if (!!item.value) lineSkew = this.drawText.render({ ctx, renderWidth, renderHeight, item, rowList, index, lineSkew })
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
