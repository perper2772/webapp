import { forEach } from 'lodash'
import Editor from '../Editor'
import { Size } from '../frame/Size'
import { Draw } from './Draw'
import { DrawBody } from './DrawBody'
import { EditorZone } from '../../dataset/enum/Editor'
import { BorderType, BorderPosition } from '../../dataset/enum/ElementType'
import { ElementType } from '../../dataset/enum/ElementType'

export class TableDraw {
  private editor: Editor
  private size: Size
  private position: any
  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
    this.position = this.editor.getPosition().startPosition() // 获取缩放比例
  }
  /**
   * 渲染表格数据到画布上。
   *
   * @param ctxCanvasList CanvasRenderingContext2D - 画布列表。
   * @param currentPage number - 画布当前页。
   * @param tableData any - 表格数据对象，包含行数组、列宽、列高等信息。
   * @param y number - 表格在画布上的起始Y坐标。
   * @param x number - 表格在画布上的起始X坐标。
   * @param drawText DrawText - 绘制文本的方法。
   */
  public render(payload: any) {
    let {
      ctxCanvasList,
      currentPage,
      tableData,
      renderHeight,
      renderWidth,
      pageFeedHeight,
      Draw,
      DrawBody,
      rowHeight,
      iMeasurementData,
    } = payload
    let rowList = tableData.rowList
    for (let index = 0; index < rowList.length; index++) {
      let rowHeightS = rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0
      rowHeight -= rowHeightS
      // 计算数据是否换页
      let whetherTable = rowList[index].elementLists.find((item: any) => item.type == ElementType.TABLE)
      if (whetherTable) {
        let postPlotData = DrawBody.tableHandling({
          ctxCanvasList,
          currentPage,
          renderHeight,
          rowList: whetherTable,
          renderWidth: renderWidth,
          pageFeedHeight,
        })
        // rowList[index].elementLists
        currentPage = postPlotData.currentPage
        renderHeight = postPlotData.renderHeight
      } else {
        if (pageFeedHeight > renderHeight + rowHeightS) {
          renderHeight += rowHeightS // 累计当前高度
        } else {
          //绘画换换页前下边框
          // if (index != 0) {
          //   this.drawSingleLine(ctxCanvasList[currentPage], renderHeight, iMeasurementData.initialWidth, renderHeight, iMeasurementData.initialWidth + iMeasurementData.sumWidth)
          // }
          renderHeight = this.position.minTopBottomMargin + this.position.headerHeight + rowHeightS
          currentPage++
          // 创建新的画布
          if (!ctxCanvasList[currentPage]) {
            this.editor.createCanvas(currentPage)
          }
          //绘画换页后上边框
          // this.drawSingleLine(ctxCanvasList[currentPage], renderHeight - rowHeightS, iMeasurementData.initialWidth, renderHeight - rowHeightS, iMeasurementData.initialWidth + iMeasurementData.sumWidth)
        }
        //绘画每个单元格上边框
        // if (index == 0) {
        //   this.drawSingleLine(ctxCanvasList[currentPage], renderHeight - rowHeightS, renderWidth, renderHeight - rowHeightS, renderWidth + tableData.innerWidth)
        // }
      }
      Draw.render({ ctx: ctxCanvasList[currentPage], renderHeight, rowList: rowList[index], renderWidth: renderWidth })
    }
    if (rowHeight > 0) {
      renderHeight += rowHeight
      if (renderHeight > pageFeedHeight) {
        // 超出高度小于最小高度，则等于20
        renderHeight =
          renderHeight - pageFeedHeight > iMeasurementData.minHeight ? renderHeight - pageFeedHeight : iMeasurementData.minHeight
        renderHeight = renderHeight + this.position.minTopBottomMargin + this.position.headerHeight
        currentPage++
        // 创建新的画布
        if (!ctxCanvasList[currentPage]) {
          this.editor.createCanvas(currentPage)
        }
      }
    }
    //如当前高度 与页面总高度 差值小于 最小高度，则高度为页面总高度
    if (pageFeedHeight < renderHeight + iMeasurementData.minHeight) {
      renderHeight = pageFeedHeight
    }

    return { currentPage, renderHeight }
  }

  /**
   * 绘制表格线方法
   *
   * 该方法用于根据提供的参数在画布上下文中绘制表格线它接受一个包含多个属性的对象作为参数，
   * 包括画布上下文列表、当前页码、测量数据、行列表和绘制高度这些属性用于在特定的画布上下文中
   * 绘制表格线
   *
   * @param payload 包含绘制所需数据的对象
   * @param payload.ctxCanvasList 画布上下文列表，用于绘制表格线
   * @param payload.currentPage 当前绘制的页码
   * @param payload.iMeasurementData 初始化的表格绘制坐标
   * @param payload.rowList 表格数据
   */
  public tabularLine(payload: any) {
    let { ctxCanvasList, iMeasurementData, rowList, pageFeedHeight } = payload,
      tableData: any = rowList.trArr, // 获取表格数据
      cols: any = rowList.cols, // 获取表格数据
      eachPage = this.position.minTopBottomMargin + this.position.headerHeight,
      DrawHeight: any = rowList.DrawHeight, //每行表格绘制坐标
      startCtx: CanvasRenderingContext2D = ctxCanvasList[1], // 当前画布
      endCtx: CanvasRenderingContext2D = ctxCanvasList[1], // 当前画布
      drawingData: any = {
        startX: 0,
        startY: 0,
        startPage: 0,
        endX: 0,
        endY: 0,
        endPage: 0,
      }

    for (let a = 0; a < tableData.length; a++) {
      //每行的起始startX坐标,同一行startX坐标相同
      if (a == 0) {
        drawingData.startY = iMeasurementData.initialHeight
        drawingData.startPage = iMeasurementData.currentPage
      } else {
        drawingData.startY = DrawHeight[a - 1].renderHeight
        drawingData.startPage = DrawHeight[a - 1].currentPage
      }
      for (let b = 0; b < tableData[a].length; b++) {
        let colIndex = tableData[a][b].colIndex.split('-')
        drawingData.startX = cols.reduce(
          (acc: any, currVal: any, idx: number) => (idx < colIndex[0] - 1 ? acc + currVal : acc),
          iMeasurementData.initialWidth
        )
        drawingData.endX = cols.reduce(
          (acc: any, currVal: any, idx: number) => (idx <= colIndex[colIndex.length - 1] - 1 ? acc + currVal : acc),
          iMeasurementData.initialWidth
        )
        if (tableData[a][b].row) {
          drawingData.endY = DrawHeight[a + tableData[a][b].row - 1].renderHeight
          drawingData.endPage = DrawHeight[a + tableData[a][b].row - 1].currentPage
        } else {
          drawingData.endY = DrawHeight[a].renderHeight
          drawingData.endPage = DrawHeight[a].currentPage
        }
        startCtx = ctxCanvasList[drawingData.startPage] // 当前画布
        endCtx = ctxCanvasList[drawingData.endPage] //终点画布 如换页

        this.drawSingleLine(startCtx, drawingData.startX, drawingData.startY, drawingData.endX, drawingData.startY)
        this.drawSingleLine(endCtx, drawingData.startX, drawingData.endY, drawingData.endX, drawingData.endY)
        if (drawingData.endPage > drawingData.startPage) {
          //上一页 结束横线
          this.drawSingleLine(
            startCtx,
            this.position.offsetX,
            pageFeedHeight,
            this.position.offsetX + rowList.metrics.width,
            pageFeedHeight
          )
          // 下一页 开始横线
          this.drawSingleLine(endCtx, this.position.offsetX, eachPage, this.position.offsetX + rowList.metrics.width, eachPage)
          //上一页 绘制竖线 左线
          this.drawSingleLine(startCtx, drawingData.startX, drawingData.startY, drawingData.startX, pageFeedHeight)
          //下一页绘制竖线 左线
          this.drawSingleLine(endCtx, drawingData.startX, eachPage, drawingData.startX, drawingData.endY)
          // 上一页绘制竖线 右线
          this.drawSingleLine(startCtx, drawingData.endX, drawingData.startY, drawingData.endX, pageFeedHeight)
          // 下一页绘制竖线 右线
          this.drawSingleLine(endCtx, drawingData.endX, eachPage, drawingData.endX, drawingData.endY)
          // 绘制特殊线
          if (tableData[a][b].specialLine === 'bias') {
            // 绘制斜线
            //上一页
            this.drawSingleLine(startCtx, drawingData.startX, drawingData.startY, drawingData.endX, pageFeedHeight)
            // 下一页
            this.drawSingleLine(endCtx, drawingData.startX, eachPage, drawingData.endX, drawingData.endY)
          } else if (tableData[a][b].specialLine === 'bias_reverse') {
            // 绘制反斜线
            //上一页
            this.drawSingleLine(startCtx, drawingData.endX, drawingData.startY, drawingData.startX, pageFeedHeight)
            // 下一页
            this.drawSingleLine(endCtx, drawingData.startX, drawingData.endY, drawingData.endX, eachPage)
          } else if (tableData[a][b].specialLine === 'vertical') {
            // 绘制竖线
            let middleX: number = (drawingData.endX - drawingData.startX) / 2 //单元格X轴中间点
            let middleXS: number = (drawingData.endX - drawingData.startX) / 2 //单元格X轴中间点
            this.drawSingleLine(
              startCtx,
              drawingData.startX + middleX,
              drawingData.startY,
              drawingData.startX + middleX,
              drawingData.endY
            )
          } else if (tableData[a][b].specialLine === 'horizontal') {
            // 绘制横线
            let middleY: number = (drawingData.endY - drawingData.startY) / 2 //单元格Y轴中间点
            let middleYS: number = (drawingData.endY - drawingData.startY) / 2 //单元格Y轴中间点
            this.drawSingleLine(
              startCtx,
              drawingData.startX,
              drawingData.startY + middleY,
              drawingData.endX,
              drawingData.startY + middleY
            )
          }
        } else {
          // 绘制竖线 左线
          this.drawSingleLine(startCtx, drawingData.startX, drawingData.startY, drawingData.startX, drawingData.endY)
          // 绘制竖线 右线
          this.drawSingleLine(startCtx, drawingData.endX, drawingData.startY, drawingData.endX, drawingData.endY)
          // 绘制特殊线
          if (tableData[a][b].specialLine === 'bias') {
            // 绘制斜线
            this.drawSingleLine(startCtx, drawingData.startX, drawingData.startY, drawingData.endX, drawingData.endY)
          } else if (tableData[a][b].specialLine === 'bias_reverse') {
            // 绘制反斜线
            this.drawSingleLine(startCtx, drawingData.startX, drawingData.endY, drawingData.endX, drawingData.startY)
          } else if (tableData[a][b].specialLine === 'vertical') {
            // 绘制竖线
            let middleX: number = (drawingData.endX - drawingData.startX) / 2 //单元格X轴中间点
            this.drawSingleLine(
              startCtx,
              drawingData.startX + middleX,
              drawingData.startY,
              drawingData.startX + middleX,
              drawingData.endY
            )
          } else if (tableData[a][b].specialLine === 'horizontal') {
            // 绘制横线
            let middleY: number = (drawingData.endY - drawingData.startY) / 2 //单元格Y轴中间点
            this.drawSingleLine(
              startCtx,
              drawingData.startX,
              drawingData.startY + middleY,
              drawingData.endX,
              drawingData.startY + middleY
            )
          }
        }
      }
    }
  }
  /**
   * 在画布上绘制单条线
   * 此函数通过控制CanvasRenderingContext2D对象来绘制一条线段
   * 通过translate方法调整坐标轴，beginPath方法开始新的绘制路径，
   * moveTo方法移动到起始点，lineTo方法绘制直线到终点，stroke方法描边
   *
   * @param ctx CanvasRenderingContext2D对象，用于绘制操作
   * @param moveToX 起始点X坐标
   * @param moveToY 起始点Y坐标
   * @param lineToX 终点X坐标
   * @param lineToY 终点Y坐标
   */
  public drawSingleLine(ctx: CanvasRenderingContext2D, moveToX: number, moveToY: number, lineToX: number, lineToY: number) {
    // 调整坐标轴，确保线条绘制在像素的中心
    ctx.translate(0.5, 0.5)
    // 开始一个新的绘制路径
    ctx.beginPath()
    // 移动到起始点，减去1个像素以调整位置
    ctx.moveTo(moveToX - 1, moveToY)
    // 从起始点到终点绘制一条直线
    ctx.lineTo(lineToX - 1, lineToY)
    // 描边，即实际绘制出直线
    ctx.stroke()
    // 恢复坐标轴到原始位置
    ctx.translate(-0.5, -0.5)
  }
}
