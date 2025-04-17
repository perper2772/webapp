/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-27 15:12:06
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\Draw.ts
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
import { CONTROL_SYMBOL, PAGE } from '../../dataset/constant/Common'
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
    let { ctx, renderHeight, rowList, renderWidth, elementList } = payload,
      lineSkew: boolean = false, // 画线X方向是否居右偏移
      selectionELidArr: string[] = !!this && !!this.editor ? this.editor.getSelectionELidArr() : []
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
      if (!item.metrics) return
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
      if (!!item.type && item.type === ElementType.IMAGE) {
        let { scale } = this.editor.getSize().getScaleEditorOption()
        curElementWidth = curElementWidth * scale!
      }

      // 绘制选区
      if (selectionELidArr.includes(item.id)) {
        this.drawSelection.render({ ctx, renderWidth, renderHeight, item, rowList })
      }

      // 更新当前行绘制到的宽度
      renderWidth += curElementWidth
    })
  }
}
