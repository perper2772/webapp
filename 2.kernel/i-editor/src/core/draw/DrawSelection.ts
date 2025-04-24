/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-24 11:07:38
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawSelection.ts
 * @Description: 绘制选区
 */
import { EditorZone } from '../../dataset/enum/Editor'
import Editor from '../Editor'
import { textAlign } from '../../dataset/enum/ElementType'
import { IElement } from '../../interface/IElementList'
import { WRAP } from '../../dataset/constant/Common'
export class DrawSelection {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }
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
    let { ctx, renderWidth, renderHeight, item, rowList, cellTable } = flag,
      selectionCorlor = 'rgba(0, 217, 255, 0.5)'
    ctx.save()
    ctx.beginPath()
    ctx.fillStyle = selectionCorlor

    // // 针对对齐方式设置每个元素绘制的点（居左可以忽略）
    // if (!!rowList && rowList.hasOwnProperty('textAlign')) {
    //   switch (rowList.textAlign) {
    //     case textAlign.CENTER:
    //       renderWidth += rowList.surplusWidth / 2
    //       break
    //     case textAlign.RIGHT:
    //       renderWidth += rowList.surplusWidth
    //       break
    //     case textAlign.END:
    //       if (rowList.surplusWidth <= rowList.height && item.id != rowList.elementList[0].id) {
    //         let i: number = rowList.elementList.findIndex((element: IElement) => element.id === item.id),
    //           diffNum: number = rowList.surplusWidth / (rowList.elementList.length - 2),
    //           itemAddWidth: number = diffNum * i
    //         if (item.value == WRAP) {
    //           itemAddWidth -= diffNum
    //         }
    //         renderWidth += itemAddWidth
    //       }
    //       break
    //     case textAlign.SPACE_AROUND:
    //       if (item.id != rowList.elementList[0].id) {
    //         let i: number = rowList.elementList.findIndex((element: IElement) => element.id === item.id),
    //           diffNum: number = rowList.surplusWidth / (rowList.elementList.length - 2),
    //           itemAddWidth: number = diffNum * i
    //         if (item.value == WRAP) {
    //           itemAddWidth -= diffNum
    //         }
    //         renderWidth += itemAddWidth
    //       }
    //       break
    //   }
    // } else {
    //   // 默认的时候以两端对齐的方式
    //   if (!!rowList && rowList.surplusWidth <= rowList.height && item.id != rowList.elementList[0].id) {
    //     let i: number = rowList.elementList.findIndex((element: IElement) => element.id === item.id),
    //       diffNum: number = rowList.surplusWidth / (rowList.elementList.length - 2),
    //       itemAddWidth: number = diffNum * i
    //     if (item.value == WRAP) {
    //       itemAddWidth -= diffNum
    //     }
    //     renderWidth += itemAddWidth
    //   }
    // }

    // 绘制表格的整个单元格选区
    if (!!cellTable) {
      let drawRows: any = cellTable.drawRows
      // 判断当前单元格在不在一页
      if (drawRows.startPage != drawRows.endPage) {
        let diffPageNum: number = drawRows.endPage - drawRows.startPage + 1,
          zone: string = this.editor.getEditorZone(),
          height: number = this.editor.getSize().getHeight(),
          { minTopBottomMargin, headerHeight, bodyHeight } = this.editor.getPosition().startPosition(),
          ctxCanvasList = this.editor.getCtxCanvas(),
          y1: number = minTopBottomMargin + headerHeight,
          y2: number = y1 + bodyHeight

        if (zone == EditorZone.HEADER) {
          y1 = minTopBottomMargin
          y2 = minTopBottomMargin + headerHeight
        }
        if (zone == EditorZone.FOOTER) {
          y1 = minTopBottomMargin + headerHeight + bodyHeight
          y2 = height - minTopBottomMargin
        }

        for (let n: number = 0; n < diffPageNum; n++) {
          let curCtx: CanvasRenderingContext2D = ctxCanvasList[drawRows.startPage + n]
          curCtx.save()
          curCtx.beginPath()
          curCtx.fillStyle = selectionCorlor
          if (n == 0) {
            // 第一个
            curCtx.fillRect(drawRows.startX, drawRows.startY, drawRows.endX - drawRows.startX, y2 - drawRows.startY)
          } else if (n + 1 == diffPageNum) {
            // 最后一个
            curCtx.fillRect(drawRows.startX, y1, drawRows.endX - drawRows.startX, drawRows.endY - y1)
          } else {
            // 中间的
            curCtx.fillRect(drawRows.startX, y1, drawRows.endX - drawRows.startX, y2 - y1)
          }
          curCtx.stroke()
          curCtx.restore()
        }
      } else {
        ctx.fillRect(drawRows.startX, drawRows.startY, drawRows.endX - drawRows.startX, drawRows.endY - drawRows.startY)
      }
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
