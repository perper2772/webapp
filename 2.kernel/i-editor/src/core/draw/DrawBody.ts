/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-03 11:22:30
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
  private tableDraw: TableDraw
  constructor(editor: Editor) {
    this.editor = editor
    this.draw = new Draw(this.editor) // 绘制元素
    this.drawHeadFooter = new DrawHeadFooter(this.editor) // 绘制页眉页脚
    this.tableDraw = new TableDraw(this.editor) // 绘制页眉页脚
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
      let rowHeight = rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0
      // 计算数据是否换页
      let whetherTable = rowList[index].elementList.find((item: any) => item.type == ElementType.TABLE)
      if (whetherTable) {
        // 判断是否换页
        if (pageFeedHeight < renderHeight + whetherTable.minHeight) {
          currentPage++ // 页数自增
          // 创建新的画布
          if (!ctxCanvasList[currentPage]) {
            this.editor.createCanvas(currentPage)
          }
          // 每页绘画节点初始化
          renderHeight = this.position.minTopBottomMargin + this.position.headerHeight
        }
        let postPlotData = this.tableHandling({
          ctxCanvasList,
          currentPage,
          renderHeight,
          rowList: whetherTable,
          renderWidth: offsetX,
          pageFeedHeight,
        })
        currentPage = postPlotData.currentPage
        renderHeight = postPlotData.renderHeight
        ctx = ctxCanvasList[currentPage]
        // rowList[index].elementLists
      } else if (pageFeedHeight > renderHeight + rowHeight) {
        renderHeights += rowHeight // 累计总高度
        renderHeight += rowHeight // 累计当前高度
      } else {
        if (renderHeights < preloadHeight) {
          renderHeights += pageFeedHeight - renderHeight // 累计总高度 差值
          renderHeights += distanceHeight + rowHeight
          // 每页绘画节点初始化
          renderHeight = this.position.minTopBottomMargin + this.position.headerHeight + rowHeight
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
      if (drawCoordX < renderHeights) {
        this.draw.render({ ctx, renderHeight, rowList: rowList[index], renderWidth: offsetX })
      }
    }
  }

  /**
   * 处理表格渲染的函数
   *
   * 该函数主要用于处理表格的渲染逻辑它接收一个payload作为参数，其中包含了渲染表格所需的各种数据
   * 包括canvas上下文列表、当前页码、渲染高度、行列表和渲染宽度这些数据被用于计算和渲染表格
   *
   * @param payload 包含表格渲染所需数据的对象
   * - ctxCanvasList: Canvas上下文列表，用于在表格中绘制图形或文本
   * - currentPage: 当前页码，用于确定渲染哪一页的表格
   * - renderHeight: 渲染高度，用于计算表格的布局起始高度
   * - rowList: 行列表，包含了表格每一行的数据
   * - renderWidth: 渲染宽度，用于计算表格的布局起始宽度
   */
  public tableHandling(payload: any) {
    // 从payload中解构出所需的数据
    let { ctxCanvasList, currentPage, renderHeight, rowList, renderWidth, pageFeedHeight } = payload,
      tableData: any = rowList.trArr, // 获取表格数据
      currentPages: number = currentPage, //最高的页数
      page: number = currentPage, //当前页数初始值 0
      height: number = renderHeight, //当前绘画高度初始值0
      iMeasurementData: any = {
        initialHeight: renderHeight,
        initialWidth: renderWidth,
        currentPage: currentPage,
        sumWidth: rowList.metrics.width,
        minWidth: rowList.minWidth,
        minHeight: rowList.minHeight,
      }
    rowList.DrawHeight = []
    rowList.rows.forEach((col: number) => {
      rowList.DrawHeight.push({ currentPage: currentPage, renderHeight: renderHeight })
    })
    // 打印Canvas上下文列表，用于调试目的
    for (let a = 0; a < tableData.length; a++) {
      page = a == 0 ? page : rowList.DrawHeight[a - 1].currentPage //上一行结束的页数   第一页时 为初始化的页码
      height = a == 0 ? height : rowList.DrawHeight[a - 1].renderHeight //上一行结束的高度  第一页时 为初始化的高度
      for (let b = 0; b < tableData[a].length; b++) {
        let colIndex = tableData[a][b].colIndex.split('-')
        let renderWidths = renderWidth // 获取当前单元格开始绘画宽度
        //大约1不是第一个单元格
        if (colIndex[0] > 1) {
          //计算之前占用宽度
          for (let index = 0; index < rowList.cols.length; index++) {
            if (index < colIndex[0] - 1) {
              renderWidths += rowList.cols[index] //
            } else {
              break
            }
          }
        }
        //传入单元格数据，进行渲染
        let postPlotData = this.tableDraw.render({
          ctxCanvasList,
          currentPage: page,
          tableData: tableData[a][b],
          renderHeight: height,
          renderWidth: renderWidths,
          pageFeedHeight,
          Draw: this.draw,
          DrawBody: this,
          rowHeight: rowList.rows[a],
          iMeasurementData,
        })
        // 渲染完成，更新表格的度量数据
        //单元格是否跨行
        if (tableData[a][b].row) {
          //是否大于当前页数
          if (rowList.DrawHeight[a + tableData[a][b].row - 1].currentPage < postPlotData.currentPage) {
            rowList.DrawHeight[a + tableData[a][b].row - 1].currentPage = postPlotData.currentPage
            rowList.DrawHeight[a + tableData[a][b].row - 1].renderHeight = postPlotData.renderHeight
          } else if (rowList.DrawHeight[a + tableData[a][b].row - 1].renderHeight < postPlotData.renderHeight) {
            //
            rowList.DrawHeight[a + tableData[a][b].row - 1].renderHeight = postPlotData.renderHeight
          }
        } else {
          if (rowList.DrawHeight[a].currentPage < postPlotData.currentPage) {
            rowList.DrawHeight[a].currentPage = postPlotData.currentPage
            rowList.DrawHeight[a].renderHeight = postPlotData.renderHeight
          } else if (
            rowList.DrawHeight[a].currentPage == postPlotData.currentPage &&
            rowList.DrawHeight[a].renderHeight < postPlotData.renderHeight
          ) {
            rowList.DrawHeight[a].renderHeight = postPlotData.renderHeight
          }
        }
        //如果当前页码大于 保存页码，则绘画页眉及页脚
        if (currentPages < postPlotData.currentPage) {
          this.drawHeadFooter.render(ctxCanvasList[postPlotData.currentPage], postPlotData.currentPage)
          currentPages = postPlotData.currentPage
        }
      }
    }

    this.tableDraw.tabularLine({ ctxCanvasList, iMeasurementData, rowList, pageFeedHeight })
    currentPage = rowList.DrawHeight[rowList.DrawHeight.length - 1].currentPage
    renderHeight = rowList.DrawHeight[rowList.DrawHeight.length - 1].renderHeight

    return { currentPage, renderHeight }
  }
}
