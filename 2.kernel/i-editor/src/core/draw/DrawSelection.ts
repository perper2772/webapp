/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-25 16:04:29
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawSelection.ts
 * @Description: 绘制选区
 */
export class DrawSelection {
  /**
   * 渲染文字信息
   *
   * @param flag 绘制文字的信息
   * @param ctx 哪一个画布
   * @param renderWidth X轴的位置
   * @param renderHeight Y轴的位置
   * @param item 绘制的元素
   * @param rowList 行的数据
   */
  public render(flag: any) {
    // 初始化数据
    let { ctx, renderWidth, renderHeight, item, rowList, cellTable } = flag
    ctx.save()
    ctx.beginPath()
    ctx.fillStyle = 'rgba(0, 217, 255, 0.5)'

    // 绘制表格的整个单元格选区
    if (!!cellTable) {
      let drawRows: any = cellTable.drawRows
      ctx.fillRect(drawRows.startX, drawRows.startY, drawRows.endX - drawRows.startX, drawRows.endY - drawRows.startY)
    } else {
      ctx.fillRect(
        renderWidth,
        renderHeight - rowList.height - rowList.ascent / 2,
        item.metrics.width,
        rowList.height + rowList.ascent
      )
    }
    ctx.stroke()
    ctx.restore()
  }
}
