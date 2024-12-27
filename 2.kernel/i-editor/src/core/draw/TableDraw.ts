import Editor from '../Editor'
import { Size } from '../frame/Size'
export class TableDraw {
  private editor: Editor
  private size: Size
  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }
  public render(ctx: any, renderHeight: any, tableData: any, startPosition: any) {
    // 绘制单个单元格
    for (let i = 0; i < tableData.tableData.length; i++) {
      let cellY = renderHeight // 单元格的Y坐标
      // 计算单元格的Y坐标
      for (let h = 0; h < i; h++) {
        cellY += tableData.columnHeights[h]
      }

      for (let j = 0; j < tableData.tableData[i].inline.length; j++) {
        const cellX =
          j === 0
            ? startPosition.bodyOffsetX
            : tableData.columnWidths.reduce(
                (acc: any, currVal: any, idx: any) => (idx < j ? acc + currVal : acc),
                startPosition.bodyOffsetX
              )

        const cellWidth = tableData.columnWidths[j] // 当前单元格的宽度
        const inline = tableData.tableData[i].inline[j] // 单元格内的内容

        // 绘制单元格边框
        ctx.lineJoin = 'bevel'
        ctx.strokeStyle = '#000' // 设置边框颜色为黑色
        ctx.lineWidth = tableData.borderWidth
        let textX = 0 // 文本的X坐标
        let textY = 0 //文本的y坐标
        let whichRow = 0
        let measureText = {} as any
        //是否在合并单元格
        let drawMergedCells = this.drawMergedCell(i, j, tableData.mergedCells)
        if (drawMergedCells) {
          const [mergeCols, mergeRows] = drawMergedCells // 合并的单元格
          const mergedWidth = tableData.columnWidths
            .slice(j, j + mergeRows + 1)
            .reduce((acc: any, currVal: any) => acc + currVal, 0)
          const mergedHeight = tableData.columnHeights
            .slice(i, i + mergeCols + 1)
            .reduce((acc: any, currVal: any) => acc + currVal, 0)
          const heightPerRow = this.heightPerRow(inline.interiorcasing, mergedWidth)
          textY = heightPerRow[whichRow]
          // 绘制每个单元格内的文本
          const writings = inline.interiorcasing
          for (let x = 0; x < writings.length; x++) {
            ctx.font =
              writings[x].fontSize && writings[x].fontFamily
                ? `${writings[x].fontSize}px ${writings[x].fontFamily}`
                : tableData.style // 设置字体样式
            ctx.fillStyle = writings[x].color ? writings[x].color : '#000' // 设置字体颜色
            ctx.fillText(writings[x].value, cellX + textX, cellY + textY)
            measureText = this.size.measureText(ctx, writings[x])
            textX = textX + measureText.width // 下一个字符的X坐标
            if (textX + measureText.width > mergedWidth || writings[x].value == '\n') {
              textX = 0 // 重置文本的X坐标
              whichRow = whichRow + 1
              textY += heightPerRow[whichRow]
              if (textY + heightPerRow[whichRow] > mergedHeight) {
                tableData.columnHeights[i] = textY + 8
              } else if (tableData.columnHeights[i] < heightPerRow[whichRow]) {
                tableData.columnHeights[i] = heightPerRow[whichRow]
              }
            }
          }
          ctx.strokeRect(cellX, cellY, mergedWidth, mergedHeight)
          //绘制表格内线
          if (inline.style === 'bias') {
            this.drawDiagonalLineBias(ctx, cellX, cellY, mergedWidth, mergedHeight)
          } else if (inline.style === 'bias_reverse') {
            this.drawDiagonalLineBiasReverse(ctx, cellX, cellY, mergedWidth, mergedHeight)
          } else if (inline.style === 'vertical') {
            this.drawDiagonalLineVertical(ctx, cellX, cellY, mergedWidth, mergedHeight)
          } else if (inline.style === 'horizontal') {
            this.drawDiagonalLineHorizontal(ctx, cellX, cellY, mergedWidth, mergedHeight)
          }
        } else if (!this.isInMergedCell(i, j, tableData.mergedCells)) {
          /* 检查当前单元格是否在合并单元格范围内,如果是则不绘制边框 */
          // 绘制单元格内容
          // 绘制每个单元格内的文本
          const writings = inline.interiorcasing
          const heightPerRow = this.heightPerRow(inline.interiorcasing, cellWidth)
          textY = heightPerRow[whichRow]
          for (let x = 0; x < writings.length; x++) {
            ctx.font =
              writings[x].fontSize && writings[x].fontFamily
                ? `${writings[x].fontSize}px ${writings[x].fontFamily}`
                : tableData.style // 设置字体样式
            ctx.fillStyle = writings[x].color ? writings[x].color : '#000' // 设置字体颜色
            ctx.fillText(writings[x].value, cellX + textX, cellY + textY)
            measureText = this.size.measureText(ctx, writings[x]) // 测量文本信息
            textX = textX + measureText.width // 下一个字符的Y坐标
            // 判断是否需要换行，如果超出单元格宽度则换行
            if ((x + 1 < writings.length && textX + measureText.width > cellWidth) || writings[x].value == '\n') {
              textX = 0 // 重置文本的X坐标
              whichRow = whichRow + 1 // 计算文本第几行
              textY += heightPerRow[whichRow] // 计算文本的Y坐标
              // 判断是否需要调整单元格高度
              if (textY + heightPerRow[whichRow] > tableData.columnHeights[i]) {
                tableData.columnHeights[i] = textY + 8
                console.log(tableData.columnHeights[i])
              } else if (tableData.columnHeights[i] < heightPerRow[whichRow]) {
                tableData.columnHeights[i] = heightPerRow[whichRow]
              }
            }
          }
          ctx.strokeRect(cellX, cellY, cellWidth, tableData.columnHeights[i])
          //绘制表格内线
          if (inline.style === 'bias') {
            this.drawDiagonalLineBias(ctx, cellX, cellY, cellWidth, tableData.columnHeights[i])
          } else if (inline.style === 'bias_reverse') {
            this.drawDiagonalLineBiasReverse(ctx, cellX, cellY, cellWidth, tableData.columnHeights[i])
          } else if (inline.style === 'vertical') {
            this.drawDiagonalLineVertical(ctx, cellX, cellY, cellWidth, tableData.columnHeights[i])
          } else if (inline.style === 'horizontal') {
            this.drawDiagonalLineHorizontal(ctx, cellX, cellY, cellWidth, tableData.columnHeights[i])
          }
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
  private heightPerRow(inline: any, width: number) {
    let heightPerRow = []
    let maximal = 14 // 最大字体，默认14px
    let accumulativeTotal = 0 // 单行累计值
    for (let i = 0; i < inline.length; i++) {
      accumulativeTotal += inline[i].fontSize || maximal
      maximal = maximal < inline[i].fontSize ? inline[i].fontSize : maximal
      console.log(accumulativeTotal, width)

      // 判断是否需要换行
      if (accumulativeTotal + (inline[i].fontSize || maximal) > width || inline[i].value == '\n') {
        heightPerRow.push(maximal) // 存储当前行最大高度
        maximal = 14
        accumulativeTotal = 0
      } else if (i + 1 == inline.length) {
        heightPerRow.push(maximal) // 存储当前行最大高度
      }
    }

    return heightPerRow ? heightPerRow : [maximal]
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
}
