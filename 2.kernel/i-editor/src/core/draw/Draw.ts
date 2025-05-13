/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-13 14:57:12
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\draw\Draw.ts
 * @Description: 绘制信息
 */
import Editor from '../Editor'
import { TableDraw } from './TableDraw'
import { DrawImage } from './DrawImage'
import { DrawSeparator } from './DrawSeparator'
import { DrawText } from './DrawText'
import { DrawSelection } from './DrawSelection'
import { DrawTextControl } from './DrawTextControl'
import { DrawSingleCheck } from './DrawSingleCheck'
import { ElementType } from '../../dataset/enum/ElementType'
import { CONTROL_SYMBOL, PAGE, WRAP } from '../../dataset/constant/Common'
import { textAlign } from '../../dataset/enum/ElementType'
import { IElement } from '../../interface/IElementList'
import { EditType } from '../../dataset/enum/EventType'

export class Draw {
  private editor: Editor
  private tableDraw: TableDraw
  private drawImage: DrawImage
  private drawSeparator: DrawSeparator
  private drawText: DrawText
  private drawSelection: DrawSelection
  private drawTextControl: DrawTextControl
  private drawSingleCheck: DrawSingleCheck

  constructor(editor: Editor) {
    ;(this.editor = editor), (this.tableDraw = new TableDraw(this.editor)) // 绘制表格
    this.drawImage = new DrawImage(this.editor) // 绘制图片
    this.drawSeparator = new DrawSeparator() // 绘制分割线
    this.drawSingleCheck = new DrawSingleCheck(this.editor) // 绘制单选复选
    this.drawText = new DrawText(this.editor) // 绘制文字信息
    this.drawSelection = new DrawSelection(this.editor) // 绘制选区
    this.drawTextControl = new DrawTextControl(this.editor) // 绘制控件
  }

  /**
   *
   * @param ctx 那个画布
   * @param renderHeight 绘制Y轴元素的位置
   * @param rowList 绘制每一行的数据
   * @param startPosition x轴的位置
   *
   */
  public render(payload: any) {
    let { ctx, renderHeight, rowList, renderWidth, elementList, zone } = payload,
      lineSkew: boolean = false, // 画线X方向是否居右偏移
      selectionELidArr: string[] | EditType.SELECT_ALL = !!this && !!this.editor ? this.editor.getSelectionELidArr() : [],
      editZone: string = !!this && !!this.editor ? this.editor.getEditorZone() : ''
    // { isDrawSelection }= this.editor.getDrawOption()

    // 判断是否有渲染的面板
    if (!ctx) return
    // 绘制文本
    renderHeight = renderHeight - rowList.ascent / 2
    // rowList.renderCoordinate = {
    //   drawPage: ctx.canvas.getAttribute('page'),
    //   drawY: renderHeight,
    // }
    rowList.elementList.forEach((item: any, index: number) => {
      // 跳过换行符 ElementType.PAGE_BREAK换页符
      // if (item.value === '\n' || item.value === PAGE || !item.metrics) return
      if (!item.metrics || !!item.metrics.isZeroWidth) return

      // 针对对齐方式设置每个元素绘制的点（居左可以忽略）
      if (!!rowList && rowList.hasOwnProperty('textAlign')) {
        switch (rowList.textAlign) {
          case textAlign.CENTER:
            if (item.id == rowList.elementList[0].id) {
              renderWidth += rowList.surplusWidth / 2
            }
            break
          case textAlign.RIGHT:
            if (item.id == rowList.elementList[0].id) {
              renderWidth += rowList.surplusWidth
            }
            break
          case textAlign.END:
            if (rowList.surplusWidth <= rowList.height && item.id != rowList.elementList[0].id) {
              let diffNum: number = this.componentElmentDiffNum(rowList, item)
              renderWidth += diffNum
            }
            break
          case textAlign.SPACE_AROUND:
            if (item.id != rowList.elementList[0].id) {
              let diffNum: number = this.componentElmentDiffNum(rowList, item)
              renderWidth += diffNum
            }
            break
        }
      } else {
        // 默认的时候以两端对齐的方式
        if (!!rowList && rowList.surplusWidth <= rowList.height && item.id != rowList.elementList[0].id) {
          let diffNum: number = this.componentElmentDiffNum(rowList, item)
          renderWidth += diffNum
        }
      }

      // 如果当前元素的上一个元素时控件元素的结束（}）, 并且控件元素的所有内容小于最小宽度的时候，当前元素绘制需要加上差值
      if (index > 0 && !!rowList.elementList[index - 1].diffMinWidth) {
        renderWidth += rowList.elementList[index - 1].diffMinWidth
      }

      // 绘制内容
      if (
        item.type &&
        (item.type === ElementType.IMAGE ||
          item.type === ElementType.BAR_CODE ||
          item.type === ElementType.QR_CODE ||
          item.type === ElementType.SIGNATURE)
      ) {
        // 绘制图片
        this.drawImage.render({ ctx, renderWidth, renderHeight, item })
        window.requestAnimationFrame(this.render)
      } else if (item.type && item.type === ElementType.TABLE) {
        // 绘制表格
        // this.tableDraw.render(ctx, item, renderHeight, renderWidth, this)
      } else if (
        item.type &&
        (item.type === ElementType.DROP_DOWN_BOX || item.type === ElementType.INPUT || item.type === ElementType.DATE)
      ) {
        // 控件
        this.drawTextControl.render({ ctx, renderWidth, renderHeight, item, rowList, index, elementList })
      } else if (item.type && (item.type === ElementType.SEPARATOR || item.type === ElementType.PAGE_BREAK)) {
        // 分割线
        this.drawSeparator.render({ ctx, renderWidth, renderHeight, item, rowList, index })
      } else if (item.type && (item.type === ElementType.RADIO || item.type === ElementType.CHECKBOX)) {
        console.log('item.type', item.type)
        //单选复选
        let isControlSymbol: boolean =
          item.controlId &&
          (CONTROL_SYMBOL.CONTROL_TYPE_1.includes(item.value) || CONTROL_SYMBOL.CONTROL_TYPE_2.includes(item.value))
        if (isControlSymbol) {
          //绘制 [{}]
          this.drawTextControl.render({ ctx, renderWidth, renderHeight, item, rowList, index, elementList })
        } else {
          this.drawSingleCheck.render({ ctx, renderWidth, renderHeight, item, rowList, index })
          // if (!!item.value) lineSkew = this.drawText.render({ ctx, renderWidth, renderHeight, item, rowList, index, lineSkew })
        }
      } else {
        // 绘制文字信息
        if (!!item.value) lineSkew = this.drawText.render({ ctx, renderWidth, renderHeight, item, rowList, index, lineSkew })
      }

      // 图片，选择框等等的宽度要随着scale的缩放大小而改变
      let curElementWidth: number = item.metrics.width
      // if (!!item.type && item.type === ElementType.IMAGE) {
      //   curElementWidth = curElementWidth
      // }

      // 绘制选区
      if ((selectionELidArr === EditType.SELECT_ALL && editZone == zone) || selectionELidArr.includes(item.id)) {
        this.drawSelection.render({ ctx, renderWidth, renderHeight, item, rowList })
      }

      // 更新当前行绘制到的宽度
      renderWidth += curElementWidth
    })
  }

  /**
   * 计算对齐方式后的差值
   */
  public componentElmentDiffNum(rowList: any, item: IElement): number {
    let diffNum: number =
        !!rowList.surplusWidth && rowList.surplusWidth > 0 ? rowList.surplusWidth / (rowList.elementList.length - 2) : 0,
      itemAddWidth: number = diffNum
    if (item.value == WRAP) {
      itemAddWidth -= diffNum
    }
    return itemAddWidth
  }
}
