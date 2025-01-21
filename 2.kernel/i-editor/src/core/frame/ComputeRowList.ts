/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-21 12:17:50
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeRowList.ts
 * @Description: 计算文本信息每一行的数据
 */
import Editor from '../Editor'
import { Size } from './Size'
import { IComputeRowList } from '../../interface/IDraw'
import { IElement, IRowList, IMetrics, IElementList } from '../../interface/IElementList'
import { ElementType } from '../../dataset/enum/ElementType'
import { WRAP, INHERIT_STYLE, CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { excludeAttrFn } from '../../utils/index'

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
   *
   * @param payload 需要计算行的数据
   * @param innerWidth 占用的宽度
   * @param elementList 计算的元素列表
   * @param rowList 当前行的元素
   */
  public computedRowData(payload: IComputeRowList) {
    let { innerWidth, elementList, rowList = [] } = payload,
      { defaultFontlineSpace, defaultFontSize, scale, controlColor, defaultFontlineHeight } = this.size.getScaleEditorOption(),
      elementTypeArr: string[] = [
        `${ElementType.TABLE}`,
        `${ElementType.IMAGE}`,
        `${ElementType.CHECKBOX}`,
        `${ElementType.RADIO}`,
        `${ElementType.PH_SYMBOL}`,
      ]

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

    // 初始化每一行的数据
    rowList.push({
      width: 0, // 行的宽度
      height: 0, // 行的高度（高度以当前行最大文本信息测量的高度为准）
      ascent: 0, // 上升的值
      elementList: [], // 行对应的文本信息
    })

    // 循环文本信息进行计算处理
    for (let i: number = 0; i < elementList!.length; i++) {
      let element: IElement = elementList[i],
        curRow: IRowList = rowList[rowList.length - 1], // 需要计算设置当前行的文本信息
        prevElement: IElement | null = elementList[i - 1], // 上一个元素
        nextElement: IElement | null = elementList[i + 1], // 下一个元素
        elType: string | null = !!element.type ? element.type : null, // 当前元素的类型
        ascent: number = 0, // 当前元素的行间距里(行高倍数下的高度减去文字本身的高度， 上升和下降的距离的总和)
        nextElementIsSubOrSuper: boolean | undefined = !!nextElement && (nextElement.sub || nextElement.super), // 判断下一个元素是不是上标或者下标
        measureText: IMetrics = {}, // 存放获取测量文本的信息
        nextElementMeasureText: IMetrics = {}, // 存放下一个元素是上标或者下标测出来的文本信息
        isNotMeasureText: boolean = excludeAttrFn(element) // 不需要测量文本信息（分界线标识[文书索引tempIndex]）

      // 遇到换行符（\n），上一个元素存在，样式需要使用上一个元素的情况
      if (element.value == WRAP && !!prevElement) {
        let prevElType: string | null = !!prevElement.type ? prevElement.type : null // 上一个元素的类型
        if (!prevElType || (!!prevElType && !elementTypeArr.includes(prevElType))) {
          for (let key in prevElement) {
            if (INHERIT_STYLE.includes(key) && key != 'value') element[key] = prevElement[key]
          }
        }
      }

      // 遇到控件符号，单独设置样式
      if (!!element.value && !!element.controlId) {
        if (
          CONTROL_SYMBOL.CONTROL_TYPE_1.includes(String(element.value)) ||
          CONTROL_SYMBOL.CONTROL_TYPE_2.includes(String(element.value))
        ) {
          element.color = controlColor
          element.bold = true
          delete element.italic
        }
      }

      // 获取文本样式相关
      let fontSize: number = (element.fontSize! || element.actualSize!) * scale! || defaultFontSize!, // 当前元素的字体大小(actualSize为上下标的字体大小)
        elmentHeight: number = Math.floor(fontSize * (element.lineSpace || defaultFontlineSpace!)), // 当前元素的在当前字体大小和行高倍数下的高度（含字体本身的高度，行间距上升和下降的距离）
        style: string = this.editor.getFontStr(element) // 返回文本的style
      // 设置文本样式
      ctx.font = style

      /**
       * 注意：如有元素本身就有高度或者需要先计算高度的，先获取本身就有的高度和计算好之后，再去通过measureText获取测量的信息
       * */
      // 获取并计算表格表格的宽高度
      if (!!elType && elType === ElementType.TABLE) {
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
        nextElementMeasureText = this.size.measureText(ctx, nextElement as IElement)
      }

      // 获取测量的信息
      if (isNotMeasureText) {
        let tempIndex: number | undefined = element.tempIndex // 多文书的文书索引号
        measureText = {
          width: 0,
          height: !!tempIndex && tempIndex != 0 ? defaultFontlineHeight! * 2 : 0,
        }
      } else {
        measureText = this.size.measureText(ctx, element) // 返回的是scale放大或者缩小下行间距为1测量的文本信息
        ascent = Math.floor(elmentHeight - measureText.height!) // 上升和下降的总和
      }

      // 清除不需要上升和下降的情况
      if (ascent < 0 || (!!elType && elementTypeArr.includes(elType)) || isNotMeasureText) {
        ascent = 0
      }

      // 如果遇到多个换行符（\n），最后一个换行符的上升和下降，高度，宽度都为0，其他使用测量的
      if (element.value == WRAP) {
        let h: number = Math.floor(fontSize * (element.lineSpace || 1))
        measureText.width = 0
        measureText.height = !nextElement || nextElement == undefined || element.value !== nextElement?.value ? 0 : h
      }

      // 设置每一个元素测量的信息
      element.metrics = {
        width: measureText.width!,
        height: measureText.height!,
        ascent,
      }
      element.style = style

      // 计算那些元素属于同一行的元素， 判断当前行是否能容纳
      // 1、如果遇到换行(\n)，多文书分界标识（tempIndex）直接占用一行
      // 2、如果遇到上标或者小标的元素， 附着上标和下标的元素，如果正好在上一行的结束位置，而上标和小标的的元素超过了一行的宽度， 需要把附着上标和下标的元素放到下一行去
      let rowElementList: IElementList = rowList[rowList.length - 1].elementList,
        rowElemnt: IElement = rowElementList[rowElementList.length - 1],
        isFillRow: boolean =
          (!!rowElemnt && (excludeAttrFn(rowElemnt) || rowElemnt.value === WRAP)) ||
          ((element.value === WRAP || excludeAttrFn(element)) && !!rowElementList.length)
      if (
        isFillRow ||
        curRow.width! + element.metrics!.width! > innerWidth ||
        (!!nextElementIsSubOrSuper && curRow.width! + element.metrics!.width! + nextElementMeasureText.width! > innerWidth)
      ) {
        rowList.push({
          width: !!element.metrics! ? element.metrics!.width : 0,
          height: !!element.metrics! ? element.metrics!.height! : 0,
          ascent,
          elementList: [element],
        })
      } else {
        curRow.elementList!.push(element)
        curRow.width! += element.metrics!.width!
        curRow.height = Math.max(curRow.height!, element.metrics!.height!)
        curRow.ascent = Math.max(curRow.ascent!, element.metrics!.ascent!)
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
