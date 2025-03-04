/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-04 17:01:09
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
   * 渲染方法
   *
   * @param payload 传递给渲染函数的数据负载，包含绘制所需的行列表和初始绘制的X坐标
   */
  public render(payload: any) {
    // 解构负载参数，获取行列表和绘制的起始X坐标
    let { rowList, drawCoordX } = payload,
      currentPage: number = 0, // 当前页面索引，从0开始
      ctxCanvasList: any = this.editor.getCtxCanvas(), // 获取所有画布的上下文列表
      renderHeight: number = this.position.minTopBottomMargin + this.position.headerHeight, // 每页绘制的高度，包括最小的上下边距和页眉高度
      pageFeedHeight: number = this.position.minTopBottomMargin + this.position.headerHeight + this.position.bodyHeight, // 一页的可用绘制高度，包括边距、页眉和正文高度
      PageHeight: number = this.editor.getSize().getHeight() + this.option.pageGap!, // 一页的总高度，包括页面间隔
      offsetX: number = this.position.offsetX, // 画布的偏移量
      ctx: CanvasRenderingContext2D = ctxCanvasList[currentPage], // 当前页面的画布上下文
      coordPage: number = Math.ceil(drawCoordX / PageHeight) ? Math.ceil(drawCoordX / PageHeight) : 0, // 根据绘制坐标计算应该从第几页开始绘制
      preloadPage: number = coordPage + initializePage.initializePages // 预加载的总页数

    // 如果是第一页，绘制页眉和页脚
    if (coordPage == 0) this.drawHeadFooter.render(ctx, currentPage)

    // 循环遍历每一行数据进行绘制
    for (let index = 0; index < rowList.length; index++) {
      let rowHeight = rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0 // 计算当前行的高度

      // 检查当前行是否包含表格元素，以确定是否需要换页
      let whetherTable = rowList[index].elementList.find((item: any) => item.type == ElementType.TABLE)
      if (whetherTable) {
        // 如果当前页剩余空间不足以绘制表格的最小高度，则换页
        if (pageFeedHeight < renderHeight + whetherTable.minHeight) {
          currentPage++ // 页数自增
          this.editor.createCanvass(currentPage) // 创建新的画布
          renderHeight = this.position.minTopBottomMargin + this.position.headerHeight // 重新初始化绘制高度
        }

        // 记录当前行的绘制页面和Y坐标
        rowList[index].renderCoordinate = {
          drawPage: `${currentPage + 1}`,
          drawY: renderHeight,
        }

        // 如果当前页数超过了预加载页数，停止绘制
        if (currentPage > preloadPage) {
          break
        }

        // 处理表格绘制，包括分页逻辑
        let postPlotData = this.tableHandling({
          ctxCanvasList,
          currentPage,
          renderHeight,
          rowList: whetherTable,
          renderWidth: offsetX,
          pageFeedHeight,
          preloadPage,
          coordPage,
        })

        // 更新当前页数和绘制高度
        currentPage = postPlotData.currentPage
        renderHeight = postPlotData.renderHeight
        ctx = ctxCanvasList[currentPage] // 更新当前画布上下文

        // 记录时开始绘制结束的坐标
        rowList[index].renderCoordinate = {
          ...rowList[index].renderCoordinate,
          endPage: String(currentPage + 1),
          endY: renderHeight,
        }
      } else {
        // 如果当前行不是表格，检查是否需要换页
        if (pageFeedHeight > renderHeight + rowHeight) {
          renderHeight += rowHeight // 累加当前行高度到绘制高度
        } else {
          if (currentPage < preloadPage) {
            renderHeight = this.position.minTopBottomMargin + this.position.headerHeight + rowHeight // 重新初始化绘制高度并加上当前行高度
            currentPage++ // 页数自增
            this.editor.createCanvass(currentPage) // 创建新的画布
            ctx = ctxCanvasList[currentPage] // 更新当前画布上下文
          } else {
            break // 如果超过了预加载页数，停止绘制
          }
        }

        rowList[index].renderCoordinate = {
          startPage: String(currentPage + 1),
          startY: renderHeight - rowHeight,
          endPage: String(currentPage + 1),
          endY: renderHeight,
        }
        // 绘制当前行，如果当前页大于预加载页数，则不绘制
        if (coordPage < currentPage || coordPage == 0) {
          this.draw.render({ ctx, renderHeight, rowList: rowList[index], renderWidth: offsetX })
        }
      }
    }
  }

  /**
   * 处理表格渲染逻辑
   * @param payload 包含渲染所需的各种参数和数据
   * @returns 返回当前页数和渲染高度
   */
  public tableHandling(payload: any) {
    // 从payload中解构出所需的数据

    let { ctxCanvasList, currentPage, renderHeight, rowList, renderWidth, pageFeedHeight, preloadPage, coordPage } = payload,
      tableData: any = rowList.trArr, // 获取表格数据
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

    // 初始化行列表的绘制高度
    rowList.DrawHeight = []
    rowList.rows.forEach(() => {
      rowList.DrawHeight.push({ currentPage: 0, renderHeight: 0 })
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
          preloadPage,
          coordPage,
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
      }
    }

    // 绘制表格线
    this.tableDraw.tabularLine({ ctxCanvasList, iMeasurementData, rowList, pageFeedHeight, coordPage })
    currentPage = rowList.DrawHeight[rowList.DrawHeight.length - 1].currentPage
    renderHeight = rowList.DrawHeight[rowList.DrawHeight.length - 1].renderHeight

    return { currentPage, renderHeight }
  }
}
