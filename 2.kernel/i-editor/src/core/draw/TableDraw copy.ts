import { forEach } from 'lodash'
import Editor from '../Editor'
import { Size } from '../frame/Size'
import { Draw } from './Draw'
import { EditorZone } from '../../dataset/enum/Editor'
import { BorderType, BorderPosition } from '../../dataset/enum/ElementType'
export class TableDraw {
  private editor: Editor
  private size: Size
  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }
  /**
   * 渲染表格数据到画布上。
   *
   * @param ctx CanvasRenderingContext2D - 画布渲染上下文。
   * @param tableData any - 表格数据对象，包含行数组、列宽、列高等信息。
   * @param y number - 表格在画布上的起始Y坐标。
   * @param x number - 表格在画布上的起始X坐标。
   * @param drawText DrawText - 绘制文本的方法。
   */
  public render(ctx: CanvasRenderingContext2D, tableData: any, y: number, x: number, Draw: Draw) {
    // 绘制单个单元格
    for (let i = 0; i < tableData.trArr.length; i++) {
      let cellY = y - tableData.height // 表格高度减去表格本身的y坐标，得到表格在画布上的起始Y坐标
      // 计算单元格的Y坐标
      for (let h = 0; h < i; h++) {
        cellY += tableData.columnHeights[h]
      }
      for (let j = 0; j < tableData.trArr[i].length; j++) {
        const cellX =
          j === 0 ? x : tableData.columnWidths.reduce((acc: any, currVal: any, idx: any) => (idx < j ? acc + currVal : acc), x)
        const cellWidth = tableData.columnWidths[j] // 当前单元格的宽度
        const tdArr = tableData.trArr[i][j] // 单元格内的内容

        // 绘制单元格边框
        ctx.lineJoin = 'bevel'
        ctx.setLineDash([0, 0]) // 默认设置边框样式为实线
        ctx.strokeStyle = '#000' // 设置边框颜色为黑色
        ctx.lineWidth = 0.5
        //是否在合并单元格
        let drawMergedCells = this.drawMergedCell(i, j, tableData.mergedCells)
        // 判断是否在合并单元格内
        if (drawMergedCells) {
          const [mergeCols, mergeRows] = drawMergedCells // 合并的单元格
          //单元格宽度计算
          const mergedWidth = tableData.columnWidths
            .slice(j, j + mergeRows + 1)
            .reduce((acc: any, currVal: any) => acc + currVal, 0)
          //单元格高度计算
          const mergedHeight = tableData.columnHeights
            .slice(i, i + mergeCols + 1)
            .reduce((acc: any, currVal: any) => acc + currVal, 0)
          // 绘制每个单元格内的文本
          const writings = tdArr.rowList
          let bodyOffsetY = 0 as number
          for (let x = 0; x < writings.length; x++) {
            bodyOffsetY += writings[x].height // 累加高度
            let startPosition = {
              bodyOffsetX: cellX,
              bodyOffsetY: bodyOffsetY,
            }
            // 绘制单元格内文本
            Draw.render({ ctx, renderHeight: cellY, rowList: writings[x], startPosition, zone: EditorZone.BODY })
          }
          ctx.translate(0.5, 0.5)
          // 绘制边框线
          if (tableData.borderType == BorderType.SOLID) {
            /* 绘制实线边框线 */
            ctx.strokeRect(cellX, cellY, mergedWidth, mergedHeight)
          } else if (tableData.borderType == BorderPosition.INSIDE_BORDER) {
            /* 绘制内边框 */
            //绘制上边框线
            if (i != 0) {
              this.drawSingleLine(ctx, cellX, cellY, cellX + mergedWidth, cellY)
            }
            if (j != 0) {
              //绘制左边框线
              this.drawSingleLine(ctx, cellX, cellY, cellX, cellY + mergedHeight)
            }
            if (j + 1 != tableData.trArr[i].length) {
              //绘制右边框线
              this.drawSingleLine(ctx, cellX + mergedWidth, cellY, cellX + mergedWidth, cellY + mergedHeight)
            }
            if (i + 1 != tableData.trArr.length) {
              //绘制下边框线
              this.drawSingleLine(ctx, cellX, cellY + mergedHeight, cellX + mergedWidth, cellY + mergedHeight)
            }
          } else if (tableData.borderType == BorderPosition.OUTSIDE_BORDER) {
            /* 绘制外边框 */
            //绘制上边框线
            if (i == 0) {
              this.drawSingleLine(ctx, cellX, cellY, cellX + mergedWidth, cellY)
            }
            if (j == 0) {
              //绘制左边框线
              this.drawSingleLine(ctx, cellX, cellY, cellX, cellY + mergedHeight)
            }
            if (j + 1 == tableData.trArr[i].length) {
              //绘制右边框线
              this.drawSingleLine(ctx, cellX + mergedWidth, cellY, cellX + mergedWidth, cellY + mergedHeight)
            }
            if (i + 1 == tableData.trArr.length) {
              //绘制下边框线
              this.drawSingleLine(ctx, cellX, cellY + mergedHeight, cellX + mergedWidth, cellY + mergedHeight)
            }
          } else if (tableData.borderType == BorderType.DASHED) {
            /*绘制虚线 */
            ctx.setLineDash([4, 2])
            //绘制上边框线
            this.drawSingleLine(ctx, cellX, cellY, cellX + mergedWidth, cellY)
            //绘制左边框线
            this.drawSingleLine(ctx, cellX, cellY, cellX, cellY + mergedHeight)
            if (j + 1 == tableData.trArr[i].length) {
              //绘制右边框线
              this.drawSingleLine(ctx, cellX + mergedWidth, cellY, cellX + mergedWidth, cellY + mergedHeight)
            }
            if (i + 1 == tableData.trArr.length) {
              //绘制下边框线
              this.drawSingleLine(ctx, cellX, cellY + mergedHeight, cellX + mergedWidth, cellY + mergedHeight)
            }
          } else if (tableData.borderType == BorderType.NONE || tableData.borderType == '') {
            //无边框
            tdArr.borderPosition.forEach((item: string) => {
              if (item === BorderPosition.TOP) {
                //绘制上边框线
                this.drawSingleLine(ctx, cellX, cellY, cellX + mergedWidth, cellY)
              } else if (item === BorderPosition.BOTTOM) {
                //绘制下边框线
                this.drawSingleLine(ctx, cellX, cellY + mergedHeight, cellX + mergedWidth, cellY + mergedHeight)
              } else if (item === BorderPosition.LEFT) {
                //绘制左边框线
                this.drawSingleLine(ctx, cellX, cellY, cellX, cellY + mergedHeight)
              } else if (item === BorderPosition.RIGHT) {
                //绘制右边框线
                this.drawSingleLine(ctx, cellX + mergedWidth, cellY, cellX + mergedWidth, cellY + mergedHeight)
              }
            })
          }
          // //绘制表格内线
          if (tdArr.style === 'bias') {
            this.drawDiagonalLineBias(ctx, cellX, cellY, mergedWidth, mergedHeight)
          } else if (tdArr.style === 'bias_reverse') {
            this.drawDiagonalLineBiasReverse(ctx, cellX, cellY, mergedWidth, mergedHeight)
          } else if (tdArr.style === 'vertical') {
            this.drawDiagonalLineVertical(ctx, cellX, cellY, mergedWidth, mergedHeight)
          } else if (tdArr.style === 'horizontal') {
            this.drawDiagonalLineHorizontal(ctx, cellX, cellY, mergedWidth, mergedHeight)
          }
          ctx.translate(-0.5, -0.5)
        } else if (!this.isInMergedCell(i, j, tableData.mergedCells)) {
          /* 检查当前单元格是否在合并单元格范围内,如果是则不绘制边框 */
          // 绘制单元格内容
          const writings = tdArr.rowList
          // 起始位置
          let bodyOffsetY = 0 as number
          for (let x = 0; x < writings.length; x++) {
            bodyOffsetY += writings[x].height // 累加高度
            let startPosition = {
              bodyOffsetX: cellX,
              bodyOffsetY: bodyOffsetY,
            }
            // 绘制单元格内文本
            Draw.render({ ctx, renderHeight: cellY, rowList: writings[x], startPosition, zone: EditorZone.BODY })
          }
          ctx.translate(0.5, 0.5)
          // 绘制边框线
          if (tableData.borderType == BorderType.SOLID) {
            //绘制边框线
            ctx.strokeRect(cellX, cellY, cellWidth, tableData.columnHeights[i])
          } else if (tableData.borderType == BorderPosition.INSIDE_BORDER) {
            //绘制内边框
            if (i != 0) {
              //绘制上边框线
              this.drawSingleLine(ctx, cellX, cellY, cellX + cellWidth, cellY)
            }
            if (j != 0) {
              //绘制左边框线
              this.drawSingleLine(ctx, cellX, cellY, cellX, cellY + tableData.columnHeights[i])
            }
            if (j + 1 != tableData.trArr[i].length) {
              //绘制右边框线
              this.drawSingleLine(ctx, cellX + cellWidth, cellY, cellX + cellWidth, cellY + tableData.columnHeights[i])
            }
            if (i + 1 != tableData.trArr.length) {
              //绘制下边框线
              this.drawSingleLine(
                ctx,
                cellX,
                cellY + tableData.columnHeights[i],
                cellX + cellWidth,
                cellY + tableData.columnHeights[i]
              )
            }
          } else if (tableData.borderType == BorderPosition.OUTSIDE_BORDER) {
            //绘制外边框

            if (i == 0) {
              //绘制上边框线
              this.drawSingleLine(ctx, cellX, cellY, cellX + cellWidth, cellY)
            }
            if (j == 0) {
              //绘制左边框线
              this.drawSingleLine(ctx, cellX, cellY, cellX, cellY + tableData.columnHeights[i])
            }
            if (j + 1 == tableData.trArr[i].length) {
              //绘制右边框线
              this.drawSingleLine(ctx, cellX + cellWidth, cellY, cellX + cellWidth, cellY + tableData.columnHeights[i])
            }
            if (i + 1 == tableData.trArr.length) {
              //绘制下边框线
              this.drawSingleLine(
                ctx,
                cellX,
                cellY + tableData.columnHeights[i],
                cellX + cellWidth,
                cellY + tableData.columnHeights[i]
              )
            }
          } else if (tableData.borderType == BorderType.DASHED) {
            //绘制虚线
            ctx.setLineDash([4, 2])
            //绘制上边框线
            this.drawSingleLine(ctx, cellX, cellY, cellX + cellWidth, cellY)
            //绘制左边框线
            this.drawSingleLine(ctx, cellX, cellY, cellX, cellY + tableData.columnHeights[i])
            if (j + 1 == tableData.trArr[i].length) {
              //绘制右边框线
              this.drawSingleLine(ctx, cellX + cellWidth, cellY, cellX + cellWidth, cellY + tableData.columnHeights[i])
            }
            if (i + 1 == tableData.trArr.length) {
              //绘制下边框线
              this.drawSingleLine(
                ctx,
                cellX,
                cellY + tableData.columnHeights[i],
                cellX + cellWidth,
                cellY + tableData.columnHeights[i]
              )
            }
          } else if (tableData.borderType == BorderType.NONE || tableData.borderType == '') {
            //无边框
            tdArr.borderPosition.forEach((item: string) => {
              if (item === BorderPosition.TOP) {
                //绘制上边框线
                this.drawSingleLine(ctx, cellX, cellY, cellX + cellWidth, cellY)
              } else if (item === BorderPosition.BOTTOM) {
                //绘制下边框线
                this.drawSingleLine(
                  ctx,
                  cellX,
                  cellY + tableData.columnHeights[i],
                  cellX + cellWidth,
                  cellY + tableData.columnHeights[i]
                )
              } else if (item === BorderPosition.LEFT) {
                //绘制左边框线
                this.drawSingleLine(ctx, cellX, cellY, cellX, cellY + tableData.columnHeights[i])
              } else if (item === BorderPosition.RIGHT) {
                //绘制右边框线
                this.drawSingleLine(ctx, cellX + cellWidth, cellY, cellX + cellWidth, cellY + tableData.columnHeights[i])
              }
            })
          }
          // //绘制表格内线
          if (tdArr.style === 'bias') {
            this.drawDiagonalLineBias(ctx, cellX, cellY, cellWidth, tableData.columnHeights[i])
          } else if (tdArr.style === 'bias_reverse') {
            this.drawDiagonalLineBiasReverse(ctx, cellX, cellY, cellWidth, tableData.columnHeights[i])
          } else if (tdArr.style === 'vertical') {
            this.drawDiagonalLineVertical(ctx, cellX, cellY, cellWidth, tableData.columnHeights[i])
          } else if (tdArr.style === 'horizontal') {
            this.drawDiagonalLineHorizontal(ctx, cellX, cellY, cellWidth, tableData.columnHeights[i])
          }
          ctx.translate(-0.5, -0.5)
        }
      }
    }
  }
  // 检查单元格是否在合并单元格范围内
  private isInMergedCell(row: number, col: number, mergedCells: any) {
    for (const [rowStart, colStart, rowEnd, colEnd] of mergedCells) {
      if (row >= rowStart && row <= rowEnd && col >= colStart && col <= colEnd) {
        return true //是合并单元格内
      }
    }
    return false
  }
  // 判断是否是合并单元格
  private drawMergedCell(row: number, col: number, mergedCells: any) {
    for (const [rowStart, colStart, rowEnd, colEnd] of mergedCells) {
      if (row == rowStart && col == colStart) {
        return [rowEnd, colEnd] //是合并单元格
      }
    }
    return false
  }

  // 绘制正斜线
  private drawDiagonalLineBias(
    ctx: CanvasRenderingContext2D,
    cellX: number,
    cellY: number,
    cellWidth: number,
    cellHeight: number
  ) {
    ctx.imageSmoothingEnabled = true // 启用抗锯齿
    ctx.beginPath()
    ctx.moveTo(cellX, cellY)
    ctx.lineTo(cellX + cellWidth, cellY + cellHeight)
    ctx.stroke()
  }
  // 绘制反斜线
  private drawDiagonalLineBiasReverse(
    ctx: CanvasRenderingContext2D,
    cellX: number,
    cellY: number,
    cellWidth: number,
    cellHeight: number
  ) {
    ctx.imageSmoothingEnabled = true // 启用抗锯齿
    ctx.beginPath()
    ctx.moveTo(cellX + cellWidth, cellY)
    ctx.lineTo(cellX, cellY + cellHeight)
    ctx.stroke()
  }
  // 绘制竖线
  private drawDiagonalLineVertical(
    ctx: CanvasRenderingContext2D,
    cellX: number,
    cellY: number,
    cellWidth: number,
    cellHeight: number
  ) {
    ctx.beginPath()
    ctx.moveTo(cellX + cellWidth / 2, cellY)
    ctx.lineTo(cellX + cellWidth / 2, cellY + cellHeight)
    ctx.stroke()
  }
  // 绘制横向线
  private drawDiagonalLineHorizontal(
    ctx: CanvasRenderingContext2D,
    cellX: number,
    cellY: number,
    cellWidth: number,
    cellHeight: number
  ) {
    ctx.beginPath()
    ctx.moveTo(cellX, cellY + cellHeight / 2)
    ctx.lineTo(cellX + cellWidth, cellY + cellHeight / 2)
    ctx.stroke()
  }
  /**
   * 绘制一条直线
   *
   * 此函数负责在Canvas上下文中绘制一条从一点到另一点的直线它首先开始一个新的路径，
   * 然后移动到起始点，最后绘制直线到结束点，并通过stroke方法渲染出来
   *
   * @param ctx Canvas绘图上下文，提供了绘制直线所需的方法和属性
   * @param moveToX 起始点的X坐标，指定了直线开始的位置
   * @param moveToY 起始点的Y坐标，与moveToX一起确定了直线的起点
   * @param lineToX 结束点的X坐标，指定了直线结束的位置
   * @param lineToY 结束点的Y坐标，与lineToX一起确定了直线的终点
   */
  private drawSingleLine(ctx: CanvasRenderingContext2D, moveToX: number, moveToY: number, lineToX: number, lineToY: number) {
    ctx.beginPath()
    ctx.moveTo(moveToX, moveToY)
    ctx.lineTo(lineToX, lineToY)
    ctx.stroke()
  }
}
