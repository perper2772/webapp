/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-31 18:27:09
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeRowList.ts
 * @Description: 计算文本信息每一行的数据
 */
import Editor from '../Editor'
import { Size } from './Size'
import { IComputeRowList } from '../../interface/IDraw'
import { IElement, IRowList, IMetrics } from '../../interface/IElementList'

export class ComputeRowList {
  private editor: Editor
  private size: Size

  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }

  /**
   * 计算每行的数据
   */
  public computedRowData(payload: IComputeRowList) {
    let { innerWidth, elementList, rowList } = payload,
      { defaultFontlineSpace, defaultFontSize, defaultFontlineHeight, scale } = this.size.getScaleEditorOption()

    // 创建一个临时canvas用来测量文本信息
    const canvas: HTMLCanvasElement = document.createElement('canvas'),
      cWidth: number = this.size.getWidth(),
      cHeight: number = this.size.getHeight(),
      dpr: number = this.size.getPagePixelRatio()
    canvas.width = cWidth * dpr
    canvas.height = cHeight * dpr
    const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!

    // 如果没有处理的数据，则直接返回
    if (!elementList || elementList.length <= 0) return

    // 初始化每一行的数据
    rowList.push({
      width: 0, // 行的宽度
      height: 0, // 行的高度（高度以当前行最大文本信息测量的高度为准）
      ascent: 0, // 上升的值
      descent: 0, // 下降的值
      elementList: [], // 行对应的文本信息
    })

    // 循环文本信息进行计算处理
    for (let i: number = 0; i < elementList!.length; i++) {
      let element: IElement = elementList[i],
        curRow: IRowList = rowList[rowList.length - 1], // 需要计算设置当前行的文本信息
        fontSize: number = (element.fontSize! || element.actualSize!) * scale! || defaultFontSize!, // 当前元素的字体大小(actualSize为上下标的字体大小)
        rowHeight: number = Math.floor((fontSize || defaultFontlineHeight!) * (element.lineSpace || defaultFontlineSpace!)), // 初次为默认行高值与行高距得到的整行所占用的高度(每一行会根据当前行里的字体大小和行间距有关)
        style: string = this.editor.getFontStr(element) // 当前元素的样式

      // 设置文本样式
      ctx.font = style

      // 需要放大处理的元素
      // if (element.type && element.type === 'image') {
      //   element.width = element.width!*scale!
      //   element.height = element.height!*scale!
      // }

      // 获取测量的文本信息
      let measureText: IMetrics = this.size.measureText(ctx, element), // 返回的是scale放大或者缩小下行间距为1测量的文本信息
        ascentOrDescent: number = Math.floor((rowHeight - measureText.height!) / 4), // 上升和下降的值
        metrics: IMetrics = {
          ...measureText,
          width: measureText.width!,
          height: measureText.height!,
          ascent: ascentOrDescent,
          descent: ascentOrDescent,
        }
      element.metrics = metrics
      element.style = style
      if (element.type && element.type === 'table') {
        let tableHeights = element.columnHeights.reduce((acc: any, currVal: any) => acc + currVal, 0)
        let tableWidths = element.columnWidths.reduce((acc: any, currVal: any) => acc + currVal, 0)
        element.metrics.width = tableWidths
        element.metrics.height = tableHeights
      }

      // 计算纯文本
      // 判断当前行是否能容纳
      if ((curRow.width! + metrics.width! <= innerWidth && element.value !== '\n') || !!element.sub || !!element.super) {
        curRow.elementList!.push(element)
        curRow.width! += metrics.width!
        curRow.height = Math.max(curRow.height!, metrics.height!)
        curRow.ascent = Math.max(curRow.ascent!, metrics.ascent!)
        curRow.descent = Math.max(curRow.descent!, metrics.descent!)
      } else {
        rowList.push({
          width: metrics.width,
          height: rowHeight! - ascentOrDescent * 4,
          ascent: ascentOrDescent,
          descent: ascentOrDescent,
          elementList: [element],
        })
      }
    }
  }
}
