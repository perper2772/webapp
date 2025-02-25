/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-25 12:02:48
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawBody.ts
 * @Description: 绘制信息
 */
import Editor from '../Editor'
import { TableDraw } from './TableDraw'
import { Draw } from './Draw'
import { DrawHeadFooter } from './DrawHeadFooter'
import { IEditorOption } from '../../interface/IEditor'
import { nextTick } from 'process'
import { initializePage } from '../../dataset/enum/Editor'

export class DrawBody {
  private editor: Editor
  private draw: Draw
  private drawHeadFooter: DrawHeadFooter
  constructor(editor: Editor) {
    this.editor = editor
    this.draw = new Draw(this.editor) // 绘制元素
    this.drawHeadFooter = new DrawHeadFooter(this.editor) // 绘制页眉页脚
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
    // innerWidth 可绘制区宽度
    //position //眉，正文，页脚 开始绘制的起点位置
    let { rowList, drawCoordX } = payload,
      position: any = this.editor.getPosition().startPosition(), //
      currentPage: number = 0,
      ctxCanvasList: any = this.editor.getCtxCanvas(), //
      option: IEditorOption = this.editor.getSize().getScaleEditorOption(), // 获取缩放比例
      renderHeight: number = position.minTopBottomMargin + position.headerHeight, //绘画总高度,初始化 绘制的Y轴位置 上边框+页眉高度
      renderHeights: number = position.minTopBottomMargin + position.headerHeight, // 初始化每页高度
      //换页数据
      distanceHeight: number =
        position.footerHeight +
        position.minTopBottomMargin +
        option.pageGap +
        position.minTopBottomMargin +
        position.headerHeight, //换页后，正文距离正文高度， 页尾+下边距+间隔+上边距+页眉高度
      pageFeedHeight: number = position.minTopBottomMargin + position.headerHeight + position.bodyHeight, //换页高度 每次换页后累加 下一页高度， 上边距+页眉高度+正文高度
      PageHeight: number = this.editor.getSize().getHeight() + option.pageGap!, // 一页高度 ---页尾高度 + 下边框 +间隔高度+上边框+页眉高度 + 正文高度
      offsetX: number = position.offsetX, //
      ctx: CanvasRenderingContext2D = ctxCanvasList[currentPage],
      preloadHeight: number = drawCoordX + PageHeight * initializePage.initializePages // 预加载高度
    //循环每行数据
    for (let index = 0; index < rowList.length; index++) {
      // 计算数据是否换页
      if (pageFeedHeight > renderHeights + rowList[index].height + rowList[index].ascent) {
        renderHeights += rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0 // 累计总高度
        renderHeight += rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0 // 累计当前高度
      } else {
        if (renderHeights < preloadHeight) {
          //累加总高度
          renderHeights +=
            distanceHeight +
            (pageFeedHeight - renderHeights) +
            (rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0)
          //累加换页高度
          pageFeedHeight += PageHeight
          //换页
          currentPage++
          //每页绘画节点初始
          renderHeight = position.minTopBottomMargin + position.headerHeight
          if (!ctxCanvasList[currentPage]) {
            this.editor.createCanvas(currentPage)
          }
          ctx = ctxCanvasList[currentPage]
        }
      }
      console.log('坐标:', drawCoordX)
      console.log('绘画:', renderHeights)
      console.log('总绘画:', preloadHeight)

      if (drawCoordX < renderHeights && renderHeights < preloadHeight) {
        this.drawHeadFooter.render(ctx)
        this.draw.render({ ctx, renderHeight, rowList: rowList[index], renderWidth: offsetX })
      } else {
        break
      }
    }
  }
}
