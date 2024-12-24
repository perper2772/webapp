/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-24 11:10:42
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeRowList.ts
 * @Description: 计算文本信息每一行的数据
 */
import Editor from '../Editor'
import { Size } from './Size'
import { IEditorConfig } from '../../interface/IEditor'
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
      editorOption: IEditorConfig = this.editor.getEditorOption(), // 配置项
      { defaultFontlineSpace, defaultFontSize, scale } = editorOption,
      defaultFontlineHeight: number = this.size.getDefaultFontlineHeight() // 默认行高值

    // 创建一个临时canvas用来测量文本信息
    let canvas: HTMLCanvasElement = document.createElement('canvas'),
      cWidth: number = this.size.getWidth(),
      cHeight: number = this.size.getHeight(),
      dpr: number = this.size.getPagePixelRatio()
    canvas.width = cWidth * dpr
    canvas.height = cHeight * dpr
    let ctx: CanvasRenderingContext2D = canvas.getContext('2d')!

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
        rowHeight: number = defaultFontlineHeight * (element.lineSpace || defaultFontlineSpace!), // 当前元素的高度(记录计算比较，以当前行最大的元素计算出来的高度为当前行的高度)
        fontSize: number = element.fontSize! || defaultFontSize!, // 当前元素的字体大小
        style: string = this.editor.getFontStr(element) // 当前元素的样式

      // 设置文本样式
      ctx.font = style

      // 获取测量的文本信息
      let measureText: IMetrics = this.size.measureText(ctx, element),
        { width, height } = measureText, // 返回的是scale放大或者缩小下行间距为1的宽高度
        ascentOrDescent: number = (rowHeight - defaultFontlineHeight) / 2 // 上升和下降的值

      console.log(11111111, element, measureText)
      let metrics: IMetrics = {
        ...measureText,
        width: measureText.width!,
        height: measureText.height!,
        ascent: ascentOrDescent,
        descent: ascentOrDescent,
      }
      element.metrics = metrics
      element.style = style

      // 计算纯文本
      // 判断当前行是否能容纳
      if (curRow.width! + metrics.width! <= innerWidth && element.value !== '\n') {
        curRow.elementList!.push(element)
        curRow.width! += metrics.width!
        curRow.height = Math.max(curRow.height!, metrics.height!)
      } else {
        rowList.push({
          width: metrics.width,
          height: rowHeight!,
          elementList: [element],
        })
      }
    }
  }
}
