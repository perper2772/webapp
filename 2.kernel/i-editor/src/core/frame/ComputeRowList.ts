/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-22 18:09:16
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeRowList.ts
 * @Description: 计算文本信息每一行的数据
 */
import { IComputeRowList } from '../../interface/IDraw'
import { IElement, IRowList, IMetrics, IElementList } from '../../interface/IElementList'
import { WRAP } from '../../dataset/constant/Common'
import { excludeAttrFn } from '../../utils/index'

export class ComputeRowList {
  constructor() {}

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
  public render(payload: IComputeRowList) {
    let { innerWidth, elementList, rowList = [] } = payload

    // 如果没有处理的数据，则直接返回
    if (!elementList || elementList.length <= 0) return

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
        nextElement: IElement | null = elementList[i + 1], // 下一个元素
        ascent: number = 0, // 当前元素的行间距里(行高倍数下的高度减去文字本身的高度， 上升和下降的距离的总和)
        nextElementIsSubOrSuper: boolean | undefined = !!nextElement && (nextElement.sub || nextElement.super), // 判断下一个元素是不是上标或者下标
        nextElementMeasureText: IMetrics = {} // 存放下一个元素是上标或者下标测出来的文本信息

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
}
