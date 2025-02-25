/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-25 16:06:34
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawBody.ts
 * @Description: 绘制信息
 */
import Editor from '../Editor'
import { TableDraw } from './TableDraw'
import { Draw } from './Draw'
import { DrawHeadFooter } from './DrawHeadFooter'
import { IEditorOption } from '../../interface/IEditor'
import { initializePage } from '../../dataset/enum/Editor'
import { ElementType } from '../../dataset/enum/ElementType'

export class DrawBody {
  private editor: Editor
  private draw: Draw
  private drawHeadFooter: DrawHeadFooter
  private option: IEditorOption
  private position: any
  constructor(editor: Editor) {
    this.editor = editor
    this.draw = new Draw(this.editor) // 绘制元素
    this.drawHeadFooter = new DrawHeadFooter(this.editor) // 绘制页眉页脚
    this.option = this.editor.getSize().getScaleEditorOption() // 获取缩放比例
    this.position = this.editor.getPosition().startPosition() // 获取缩放比例
  }

  public distanceHeight(): number {
    //换页数据
    let distanceHeight: number =
      this.position.footerHeight +
      this.position.minTopBottomMargin +
      this.option.pageGap +
      this.position.minTopBottomMargin +
      this.position.headerHeight //换页后，正文距离正文高度， 页尾+下边距+间隔+上边距+页眉高度
    return distanceHeight
  }
  /**
   * @param payload 绘制的数据
   * @param ctx 那个画布
   * @param renderHeight 绘制Y轴元素的位置
   * @param rowList 绘制每一行的数据
   */
  public render(payload: any) {
    // innerWidth 可绘制区宽度
    //position //眉，正文，页脚 开始绘制的起点位置
    let { rowList, drawCoordX } = payload,
      currentPage: number = 0, //当前页面，初始页码为0
      ctxCanvasList: any = this.editor.getCtxCanvas(), // ctx列表
      distanceHeight: number = this.distanceHeight(), // 正文距离正文高度
      renderHeight: number = this.position.minTopBottomMargin + this.position.headerHeight, //每页绘画高度
      renderHeights: number = this.position.minTopBottomMargin + this.position.headerHeight, //绘画总高度
      pageFeedHeight: number = this.position.minTopBottomMargin + this.position.headerHeight + this.position.bodyHeight, //一页可绘画高度
      PageHeight: number = this.editor.getSize().getHeight() + this.option.pageGap!, // 一页总高度
      offsetX: number = this.position.offsetX, // 画布偏移量
      ctx: CanvasRenderingContext2D = ctxCanvasList[currentPage], // 当前画布
      preloadHeight: number = drawCoordX + PageHeight * initializePage.initializePages // 预加载高度

    // 第一次进来开始绘制第一页的页眉和页脚
    if (drawCoordX == 0) this.drawHeadFooter.render(ctx, currentPage)

    //循环每行数据
    for (let index = 0; index < rowList.length; index++) {
      // 计算数据是否换页
      let whetherTable = rowList[index].elementList.find((item: any) => item.type == ElementType.TABLE)
      if (whetherTable) {
      } else if (pageFeedHeight > renderHeight + rowList[index].height + rowList[index].ascent) {
        renderHeights += rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0 // 累计总高度
        renderHeight += rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0 // 累计当前高度
      } else {
        if (renderHeights < preloadHeight) {
          renderHeights += pageFeedHeight - renderHeight // 累计总高度 差值
          renderHeights += distanceHeight + (rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0)
          // 每页绘画节点初始化
          renderHeight =
            this.position.minTopBottomMargin +
            this.position.headerHeight +
            (rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0)
          currentPage++ // 页数自增
          // 创建新的画布
          if (!ctxCanvasList[currentPage]) {
            this.editor.createCanvas(currentPage)
          }
          ctx = ctxCanvasList[currentPage]
          if (drawCoordX < renderHeights) {
            this.drawHeadFooter.render(ctx, currentPage)
          }
        } else {
          break
        }
      }
      if (drawCoordX < renderHeights && renderHeights < preloadHeight) {
        this.draw.render({ ctx, renderHeight, rowList: rowList[index], renderWidth: offsetX })
      }
    }
  }
}
