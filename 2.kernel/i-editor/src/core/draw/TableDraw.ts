import Editor from '../Editor'
import { ElementType, textAlign } from '../../dataset/enum/ElementType'
import { DrawSelection } from './DrawSelection'
import { TableBorders, TableLine } from '../../dataset/enum/ElementType'
import { EditType } from '../../dataset/enum/EventType'

export class TableDraw {
  private editor: Editor
  private drawSelection: DrawSelection
  constructor(editor: Editor) {
    this.editor = editor
    this.drawSelection = new DrawSelection(this.editor) // 绘制选区
  }

  /**
   * 渲染方法，根据给定的数据更新当前页面的渲染状态
   * @param payload 包含渲染所需的各种数据和配置
   * @returns 返回更新后的当前页面号和渲染高度
   */
  public render(payload: any) {
    // 从payload中解构出所需的变量和数据
    let { minTopBottomMargin, headerHeight } = this.editor.getPosition().startPosition()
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
      preloadPage,
      coordPage,
      zone,
    } = payload
    let rowList = tableData.rowList

    // 遍历行列表，处理每一行的数据
    for (let index = 0; index < rowList.length; index++) {
      // 计算当前行的高度
      let rowHeightS = rowList[index].height > 0 ? rowList[index].height + rowList[index].ascent : 0
      rowHeight -= rowHeightS

      // 检查数据是否需要换页
      let whetherTable = rowList[index].elementList.find((item: any) => item.type == ElementType.TABLE)
      if (whetherTable) {
        // 如果当前页大于预加载页，则停止渲染
        if (currentPage >= preloadPage) {
          break
        }
        // 处理表格数据的渲染
        let postPlotData = DrawBody.tableHandling({
          ctxCanvasList,
          currentPage,
          renderHeight,
          rowList: whetherTable,
          renderWidth: renderWidth,
          pageFeedHeight,
          coordPage,
          preloadPage,
        })
        currentPage = postPlotData.currentPage
        renderHeight = postPlotData.renderHeight
      } else {
        // 如果当前行的高度加上渲染高度超过了页面剩余高度，则进行换页处理
        if (pageFeedHeight > renderHeight + rowHeightS) {
          renderHeight += rowHeightS // 累计当前高度
        } else {
          if (currentPage >= preloadPage) {
            break
          } else {
            // 每页绘画节点初始化
            renderHeight = minTopBottomMargin + headerHeight + rowHeightS
            currentPage++ // 页数自增
            this.editor.createCanvass(currentPage)
          }
        }
        rowList[index].renderCoordinate = {
          startPage: currentPage + 1,
          startY: renderHeight - rowHeightS,
          endPage: currentPage + 1,
          endY: renderHeight,
        }

        // 表格中的文字内容，如果没有设置对齐方式，默认居左对齐
        if (!rowList[index].textAlign) {
          rowList[index].textAlign = textAlign.LEFT
        }

        // 根据当前页和坐标页的关系，决定是否进行渲染
        if (coordPage <= currentPage) {
          Draw.render({
            ctx: ctxCanvasList[currentPage],
            renderHeight,
            rowList: rowList[index],
            renderWidth: renderWidth + 1,
            elementList: tableData.elementList,
            zone,
          })
        }
      }
    }

    // 处理剩余高度，确保渲染高度不超过页面总高度
    if (rowHeight > 0) {
      renderHeight += rowHeight
      if (renderHeight > pageFeedHeight) {
        if (currentPage < preloadPage) {
          // 超出高度小于最小高度，则等于20
          renderHeight =
            renderHeight - pageFeedHeight > iMeasurementData.minHeight
              ? renderHeight - pageFeedHeight
              : iMeasurementData.minHeight
          renderHeight = renderHeight + minTopBottomMargin + headerHeight
          currentPage++
          this.editor.createCanvass(currentPage)
        }
      }
    }

    // 确保最终的渲染高度不小于页面总高度减去最小高度
    if (pageFeedHeight < renderHeight + iMeasurementData.minHeight) {
      renderHeight = pageFeedHeight
    }

    // 返回更新后的当前页面号和渲染高度
    return { currentPage, renderHeight }
  }

  /**
   * 绘制表格线数据坐标计算方法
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
    let { ctxCanvasList, iMeasurementData, rowList, pageFeedHeight, coordPage } = payload,
      { offsetX, minTopBottomMargin, headerHeight } = this.editor.getPosition().startPosition(),
      tableData: any = rowList.trArr, // 获取表格数据
      cols: any = rowList.cols, // 获取表格数据
      eachPage = minTopBottomMargin + headerHeight, // 页眉高度，正本开始位置
      DrawHeight: any = rowList.DrawHeight, //每行表格绘制坐标
      ctx: CanvasRenderingContext2D = ctxCanvasList[iMeasurementData.currentPage], // 当前画布
      startX = 0,
      startY = 0,
      endX = 0,
      endY = 0,
      drawingData: any = {
        startX: 0,
        startY: 0,
        startPage: 0,
        endX: 0,
        endY: 0,
        endPage: 0,
      },
      selectionELidArr: string[] | EditType.SELECT_ALL = !!this && !!this.editor ? this.editor.getSelectionELidArr() : [],
      tableSelection: any = this.editor.getTableSelection()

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
        let col = tableData[a][b].col ? tableData[a][b].col - 1 : 0
        // 起始位置
        drawingData.startX = cols.reduce(
          (acc: any, currVal: any, idx: number) => (idx < b ? acc + currVal : acc),
          iMeasurementData.initialWidth
        )
        // 结束位置
        drawingData.endX = cols.reduce(
          (acc: any, currVal: any, idx: number) => (idx <= b + col ? acc + currVal : acc),
          iMeasurementData.initialWidth
        )
        // 被合并的行，结束位置为合并行数之和
        if (tableData[a][b].row) {
          drawingData.endY = DrawHeight[a + tableData[a][b].row - 1]?.renderHeight
          drawingData.endPage = DrawHeight[a + tableData[a][b].row - 1]?.currentPage
        } else {
          drawingData.endY = DrawHeight[a].renderHeight
          drawingData.endPage = DrawHeight[a].currentPage
        }
        tableData[a][b].drawRows = JSON.parse(JSON.stringify(drawingData)) //保存单元位置
        //本行跨越的页数
        for (let pageIndex = drawingData.startPage; pageIndex <= drawingData.endPage; pageIndex++) {
          ctx = ctxCanvasList[pageIndex]
          let horizontalLineState = true, // 横线状态
            verticalLineState = true, // 竖线状态
            endingHorizontalLine = false, // 结束横线状态
            endingVerticalLine = false // 结束竖线状态
          //已被合并的数据不绘制
          if (tableData[a][b].merged) {
            horizontalLineState = false
            verticalLineState = false
            endingHorizontalLine = false
            endingVerticalLine = false
          }
          if (a == tableData.length - 1 && rowList.borderType != TableBorders.TABLE_INSIDE_BORDER) {
            // 最后一行 绘制结束横线
            endingHorizontalLine = true
          }
          if (b == tableData[a].length - 1 && rowList.borderType != TableBorders.TABLE_INSIDE_BORDER) {
            // 最后一列 绘制结束竖线
            endingVerticalLine = true
          }

          //处理边框类型
          if (rowList.borderType == TableBorders.TABLE_All_BORDER) {
          } else if (rowList.borderType == TableBorders.TABLE_OUTSIDE_BORDER) {
            // 外边框
            // 绘制  第一行 第一列 上横线和左竖线
            horizontalLineState = a == 0
            verticalLineState = b == 0
          } else if (rowList.borderType == TableBorders.TABLE_INSIDE_BORDER) {
            // 内部线
            //不绘制 第一条横线和第一条竖线
            horizontalLineState = a != 0
            verticalLineState = b != 0
            if (tableData[a][b].merged) {
              horizontalLineState = false
              verticalLineState = false
            }
          } else if (rowList.borderType == TableBorders.TABLE_NO_BORDER) {
            // 无边框，不绘制
            horizontalLineState = false
            verticalLineState = false
            endingHorizontalLine = false
            endingVerticalLine = false
          }
          if (pageIndex == drawingData.startPage && pageIndex == drawingData.endPage) {
            //当前在开始页和最后一页
            startX = drawingData.startX
            startY = drawingData.startY
            endX = drawingData.endX
            endY = drawingData.endY
          } else if (pageIndex == drawingData.startPage && pageIndex != drawingData.endPage) {
            //当前在开始页，不是最后一页
            startX = drawingData.startX
            startY = drawingData.startY
            endX = drawingData.endX
            endY = pageFeedHeight
            //本页结束横线
            this.drawSingleLine(ctx, offsetX, pageFeedHeight, offsetX + rowList.metrics.width, pageFeedHeight)
          } else if (pageIndex != drawingData.startPage && pageIndex == drawingData.endPage) {
            horizontalLineState = false
            //当前不是开始页，是最后一页
            startX = drawingData.startX
            startY = eachPage
            endX = drawingData.endX
            endY = drawingData.endY
            // 本页头部横线
            this.drawSingleLine(ctx, offsetX, eachPage, offsetX + rowList.metrics.width, eachPage)
          } else if (pageIndex != drawingData.startPage && pageIndex != drawingData.endPage) {
            horizontalLineState = false
            //当前不是开始页，也不是最后一页  中间页
            startX = drawingData.startX
            startY = eachPage
            endX = drawingData.endX
            endY = pageFeedHeight
            // 本页头部横线
            this.drawSingleLine(ctx, offsetX, eachPage, offsetX + rowList.metrics.width, eachPage)
            //本页结束横线
            this.drawSingleLine(ctx, offsetX, pageFeedHeight, offsetX + rowList.metrics.width, pageFeedHeight)
          }
          // 设置绘制表格线初始化
          ctx.setLineDash([])
          // 绘制表格上横线
          if (horizontalLineState) {
            this.drawSingleLine(ctx, startX, startY, endX, startY) //上横线
          }
          // 绘制表格左竖线
          if (verticalLineState) {
            this.drawSingleLine(ctx, startX, startY, startX, endY) //左竖线
          }
          // 绘制表格结束横线
          if (endingHorizontalLine) {
            this.drawSingleLine(ctx, startX, endY, endX, endY) //结束横线
          }
          // 绘制表格结束竖线
          if (endingVerticalLine) {
            this.drawSingleLine(ctx, endX, startY, endX, endY) //结束竖线
          }
          if (tableData[a][b].merged) {
            continue
          }
          // 绘制单元格内部特殊线
          this.drawTableLines(ctx, startX, startY, endX, endY, tableData[a][b].specialLine)
        }
        if (tableData[a][b].merged) {
          continue
        }
        // 绘制表格单元格的选区
        if (selectionELidArr.includes(rowList.id)) {
          this.drawSelection.render({ ctx: ctxCanvasList[drawingData.startPage], cellTable: tableData[a][b] })
        }

        if (Object.keys(tableSelection).length > 0 && rowList.id == tableSelection.tableId) {
          let start = {
            colIndex: tableSelection.startEl.colIndex,
            rowIndex: tableSelection.startEl.rowIndex,
          }
          let end = {
            colIndex: tableSelection.endEl.colIndex,
            rowIndex: tableSelection.endEl.rowIndex,
          }
          if (this.inTheRange(start, end, { rowIndex: a, colIndex: b })) {
            this.drawSelection.render({ ctx: ctxCanvasList[drawingData.startPage], cellTable: tableData[a][b] })
          }
        }
      }
    }
  }
  public inTheRange(start: any, end: any, present: any) {
    //  判断present当前单元格是否在start，end坐标中
    return (
      present.rowIndex >= start.rowIndex &&
      present.rowIndex <= end.rowIndex &&
      present.colIndex >= start.colIndex &&
      present.colIndex <= end.colIndex
    )
  }

  /**
   * 绘制表格线条
   *
   * 该方法主要用于在canvas上下文中绘制表格的线条，包括普通的竖线以及特殊的线条（斜线、反斜线、竖线和横线）
   * 它通过调用`drawSingleLine`方法来绘制具体的线条
   *
   * @param ctx Canvas绘图上下文
   * @param startX 起始点的X坐标
   * @param startY 起始点的Y坐标
   * @param endX 结束点的X坐标
   * @param endY 结束点的Y坐标
   * @param specialLine 特殊线条的类型，包括'bias'（斜线）、'bias_reverse'（反斜线）、'vertical'（竖线）和'horizontal'（横线）
   */
  public drawTableLines(
    ctx: CanvasRenderingContext2D,
    startX: number,
    startY: number,
    endX: number,
    endY: number,
    specialLine: string
  ) {
    if (!specialLine) return
    // 绘制特殊线
    if (specialLine === TableLine.TABLE_FORWARD_SLASH_LINE) {
      // 绘制斜线
      this.drawSingleLine(ctx, startX, endY, endX, startY)
    } else if (specialLine === TableLine.TABLE_BACK_SLASH_LINE) {
      // 绘制反斜线
      this.drawSingleLine(ctx, startX, startY, endX, endY)
    } else if (specialLine === TableLine.TABLE_MIDDLE_FORWARD_SLASH_LINE) {
      // 绘制正中斜线
      let middleY: number = (endY - startY) / 3
      this.drawSingleLine(ctx, startX, startY + middleY * 2, endX, endY - middleY * 2)
    } else if (specialLine === TableLine.TABLE_MIDDLE_BACKSLASH_LINE) {
      // 绘制反中斜线
      let middleY: number = (endY - startY) / 3
      this.drawSingleLine(ctx, startX, startY + middleY, endX, endY - middleY)
    } else if (specialLine === TableLine.TOP_LEFT_DOUBLE_LINE) {
      // 左上双斜线
      let middleY: number = (endY - startY) / 2 //单元格Y轴中间点
      let middleX: number = (endX - startX) / 2 //单元格X轴中间点
      this.drawSingleLine(ctx, startX, startY, endX, endY - middleY)
      this.drawSingleLine(ctx, startX, startY, endX - middleX, endY)
    } else if (specialLine === TableLine.BOTTOM_LEFT_DOUBLE_LINE) {
      // 左下双斜线
      let middleY: number = (endY - startY) / 2 //单元格Y轴中间点
      let middleX: number = (endX - startX) / 2
      this.drawSingleLine(ctx, startX, endY, endX - middleX, startY)
      this.drawSingleLine(ctx, startX, endY, endX, endY - middleY)
    } else if (specialLine === TableLine.TOP_RIGHT_DOUBLE_LINE) {
      // 右上双斜线
      let middleY: number = (endY - startY) / 2 //单元格Y轴中间点
      let middleX: number = (endX - startX) / 2
      this.drawSingleLine(ctx, endX, startY, startX, endY - middleY)
      this.drawSingleLine(ctx, endX, startY, endX - middleX, endY)
    } else if (specialLine === TableLine.BOTTOM_RIGHT_DOUBLE_LINE) {
      // 右下双斜线
      let middleY: number = (endY - startY) / 2 //单元格Y轴中间点
      let middleX: number = (endX - startX) / 2
      this.drawSingleLine(ctx, endX, endY, endX - middleX, startY)
      this.drawSingleLine(ctx, endX, endY, startX, endY - middleY)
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
    ctx.save()
    // 调整坐标轴，确保线条绘制在像素的中心
    ctx.translate(0.5, 0.5)
    // 开始一个新的绘制路径
    ctx.beginPath()
    ctx.strokeStyle = '#000'
    ctx.lineWidth = 0.5
    // 移动到起始点，减去1个像素以调整位置
    ctx.moveTo(moveToX, moveToY)
    // 从起始点到终点绘制一条直线
    ctx.lineTo(lineToX, lineToY)
    // 恢复坐标轴到原始位置
    ctx.translate(-0.5, -0.5)
    // 描边，即实际绘制出直线
    ctx.stroke()
    ctx.restore()
    ctx.setLineDash([])
  }
}
