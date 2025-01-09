/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-06 17:41:47
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeRowList.ts
 * @Description: 计算文本信息每一行的数据
 */
import Editor from '../Editor'
import { Size } from './Size'
import { IComputeRowList } from '../../interface/IDraw'
import { IElement, IRowList, IMetrics, IElementList } from '../../interface/IElementList'
import { ElementType } from '../../dataset/enum/ElementType'
import { WRAP } from '../../dataset/constant/Common'

export class ComputeRowList {
  private editor: Editor
  private size: Size

  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }

  /**
   * 计算每行的数据
   * 注意：
   * 1、在计算每一行的数据，每一个字，图片，表格等看作一个元素来计算，没有超过一行的宽度则放在一起
   * 2、计算表格中的文字，图片信息等等， 计算每行的数据是看有没有超过列的宽度，超高列的高度后，则需要改变列高
   * 3、如果是固定列高，信息超过列高需要动态生成一列跟随其后，超过的信息放到生成列中
   * 3、遇到换行符， 每一个换行符占用一行的数据（需要主要的是换行符占不占用高度的问题）
   */
  public computedRowData(payload: IComputeRowList) {
    let { innerWidth, elementList, rowList = [] } = payload,
      { defaultFontlineSpace, defaultFontSize, defaultFontlineHeight, scale } = this.size.getScaleEditorOption()

    // 如果没有处理的数据，则直接返回
    if (!elementList || elementList.length <= 0) return

    // 创建一个临时canvas用来测量文本信息
    const canvas: HTMLCanvasElement = document.createElement('canvas'),
      cWidth: number = this.size.getWidth(),
      cHeight: number = this.size.getHeight(),
      dpr: number = this.size.getPagePixelRatio()
    canvas.width = cWidth * dpr
    canvas.height = cHeight * dpr
    const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!
    let isElementListStart: boolean = elementList[0].value! == WRAP // 传入进来的元素数据第一个是不是换行符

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
        style: string = this.editor.getFontStr(element), // 当前元素的样式
        nextElement: IElement | null = elementList[i + 1], // 下一个元素
        nextElementIsSubOrSuper: boolean | undefined = !!nextElement && (nextElement.sub || nextElement.super), // 判断下一个元素是不是上标或者下标
        nextElementMeasureText: IMetrics = {} // 存放下一个元素是上标或者下标测出来的文本信息

      // 设置文本样式
      ctx.font = style

      // 如果第一个元素是换行符，后面只要出现不是换行符的值，isElementListStart都为false, 不在改变状态
      if (isElementListStart) isElementListStart = element.value == WRAP

      /**
       * 注意：如有元素本身就有高度或者需要先计算高度的，先获取本身就有的高度和计算好之后，再去通过measureText获取测量的信息
       * */
      // 获取并计算表格表格的宽高度
      if (element.type && element.type === ElementType.TABLE) {
        element.height = element.columnHeights.reduce((acc: number, currVal: number) => acc + currVal, 0)
        element.width = element.columnWidths.reduce((acc: number, currVal: number) => acc + currVal, 0)
        for (let i = 0; i < element.trArr!.length; i++) {
          for (let j = 0; j < element.trArr[i].length; j++) {
            //计算当前单元格宽度
            let drawMergedCells = this.drawMergedCell(i, j, element.mergedCells) as number[]
            let mergedWidth = 0
            if (drawMergedCells) {
              const [mergeCols, mergeRows] = drawMergedCells // 合并的单元格
              mergedWidth = element.columnWidths.slice(j, j + mergeRows + 1).reduce((acc: any, currVal: any) => acc + currVal, 0)
            } else {
              mergedWidth = element.columnWidths[j]
            }
            //
            element.trArr[i][j].rowList = []
            this.computedRowData({
              innerWidth: mergedWidth,
              elementList: element.trArr[i][j].tdVal,
              rowList: element.trArr[i][j].rowList,
            })
          }
        }
      }

      // 如果下一个元素是上标或者小标，需要先测量出宽度，与附着在当前的这个元素在同一行能不能一起放下，放不下，连同当前元素放到下一行
      if (!!nextElementIsSubOrSuper) {
        nextElementMeasureText = this.size.measureText(ctx, nextElement as Element)
      }

      // 获取测量的信息
      let measureText: IMetrics = this.size.measureText(ctx, element), // 返回的是scale放大或者缩小下行间距为1测量的文本信息
        ascentOrDescent: number = Math.floor((rowHeight - measureText.height!) / 2) // 上升和下降的值

      // 上升和下降的值使用默认测量出来的行高度去计算
      if (element.type && (element.type === ElementType.TABLE || element.type === ElementType.IMAGE)) {
        ascentOrDescent = 0
      }
      ascentOrDescent = ascentOrDescent < 0 ? 0 : ascentOrDescent

      // 换行符（\n）的上升和下降距离使用上一个元素的信息
      // 1、如果遇到多个换行符，最后一个换行符的上升和下降，高度都为0
      // 2、第一次出现换行符的时候，上升和下降，高度使用测量当前的信息
      // 3、如果首个元素就是换行符，后面不管紧跟连续多少换行符，上升和下降，高度使用测量当前的信息
      if (element.value == WRAP) {
        measureText.height =
          (!nextElement || nextElement == undefined || element.value !== nextElement?.value) && !isElementListStart
            ? 0
            : rowHeight
      }

      // 设置每一个元素测量的信息
      let metrics: IMetrics = {
        // ...measureText,
        width: measureText.width!,
        height: measureText.height!,
        ascent: ascentOrDescent,
        descent: ascentOrDescent,
      }
      element.metrics = metrics
      element.style = style

      // 计算那些元素属于同一行的元素， 判断当前行是否能容纳
      // 1、如果遇到换行(\n)直接占用一行
      // 2、如果遇到上标或者小标的元素， 附着上标和下标的元素，如果正好在上一行的结束位置，而上标和小标的的元素超过了一行的宽度， 需要把附着上标和下标的元素放到下一行去
      let rowElementList: IElementList = rowList[rowList.length - 1].elementList
      if (
        curRow.width! + metrics.width! > innerWidth ||
        (rowElementList.length > 0 && rowElementList[rowElementList.length - 1].value === WRAP) ||
        (element.value === WRAP && (!rowElementList || rowElementList.length > 0)) ||
        (!!nextElementIsSubOrSuper && curRow.width! + metrics.width! + nextElementMeasureText.width! > innerWidth)
      ) {
        rowList.push({
          width: metrics.width,
          height: metrics.height!,
          ascent: ascentOrDescent,
          descent: ascentOrDescent,
          elementList: [element],
        })
      } else {
        curRow.elementList!.push(element)
        curRow.width! += metrics.width!
        curRow.height = Math.max(curRow.height!, metrics.height!)
        curRow.ascent = Math.max(curRow.ascent!, metrics.ascent!)
        curRow.descent = Math.max(curRow.descent!, metrics.descent!)
        if (element.textAlign) {
          curRow.textAlign = element.textAlign
        }
      }
    }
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
}
