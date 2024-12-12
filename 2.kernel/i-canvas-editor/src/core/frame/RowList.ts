/*
 * @Author: actor
 * @Date: 2024-12-11 16:01:22
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-11 16:54:09
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\core\frame\RowList.ts
 * @Description: 计算每行的内容信息
 */

import { IElement, IRowList, IMetrics } from '../../interface/IElementList'
import { getWidth, getHeight, getInnerWidth, getPagePixelRatio } from '..//frame/Size'
import { ElementType } from '../../dataset/enum/ElementType'
import { getFontStr } from '../frame/FontStr'

export const getRowList = (data: any) => {
  let innerWidth: number = getInnerWidth(data), // 绘制内容区域的宽度
    { elementList, defaultFontlineHeight, defaultFontSize, scale } = data

  // 判断是否有页面绘制的elemnt数据
  if (!elementList && !Object.keys(elementList!).length) return

  // 创建一个临时canvas用来测量文本宽高
  const canvas: HTMLCanvasElement = document.createElement('canvas'),
    width: number = getWidth(data),
    height: number = getHeight(data),
    dpr: number = getPagePixelRatio()
  canvas.width = width * dpr
  canvas.height = height * dpr
  const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!

  // 计算页眉，正文，页脚的数据
  for (let key in elementList) {
    // 行数据
    let rows: IRowList[] = elementList[key].rowList
    rows.push({
      width: 0,
      height: 0,
      elementList: [],
      descent: (defaultFontSize! * defaultFontlineHeight! - defaultFontSize!) / 2, // 以默认字体的大小计算当前行高文本顶部到行框顶部的距离和文本底部部到行框底部的距离
      originHeight: 0, // 应用行高的原始高度
    })

    // 循环处理行的内容数据
    for (let i: number = 0; i < elementList[key].elementList.length; i++) {
      let element: IElement = elementList[key].elementList[i],
        { value, lineHeight } = element,
        actLineHeight: number = lineHeight! || defaultFontlineHeight!, // 实际行高倍数
        font: string = getFontStr(element, data), // 获取文本宽高
        descent: number = (defaultFontSize! * actLineHeight! - defaultFontSize!) / 2 // 以实际文本计算文本顶部到行框顶部的距离和文本底部到行框底部的距离

      // 设置文本样式
      ctx.font = font

      // 获取每一个需要绘制的element的相关信息
      let measureText: TextMetrics = ctx.measureText(value as any), // 获取测量文本(文字)返回的值
        // 尺寸指标信息
        metrics: IMetrics = {
          width: measureText.width,
          height: measureText.actualBoundingBoxAscent + measureText.actualBoundingBoxDescent,
          // actualBoundingBoxAscent: measureText.actualBoundingBoxAscent,
          // actualBoundingBoxDescent: measureText.actualBoundingBoxDescent,
          // fontBoundingBoxAscent: measureText.fontBoundingBoxAscent,
          // fontBoundingBoxDescent: measureText.fontBoundingBoxDescent,
          // actualBoundingBoxLeft: measureText.actualBoundingBoxLeft,
          // actualBoundingBoxRight: measureText.actualBoundingBoxRight,
        },
        curRow: IRowList = rows[rows.length - 1]

      // 添加每个element的测量信息和样式
      element.metrics = metrics
      element.font = font

      // 设置图片的宽高信息
      if (!!element.type && element.type === ElementType.IMAGE) {
        metrics.width = element.width = element.width! * scale!
        metrics.height = element.height = element.height! * scale!
      }

      // 判断当前行是否能容纳
      if (curRow.width! + metrics.width! <= innerWidth && value !== '\n') {
        curRow.elementList.push(element)
        curRow.width! += metrics.width!
        // curRow.height = Math.max(curRow.height!, metrics.height! * actLineHeight) // 保存当前行实际最高的高度
        curRow.height = Math.max(curRow.height!, metrics.height!) // 保存当前行实际最高的高度
        curRow.descent = Math.max(curRow.descent!, descent)
        curRow.originHeight = Math.max(curRow.originHeight!, metrics.height!) // 保存当前行原始最高的文本高度
      } else {
        rows.push({
          width: metrics.width,
          // height: metrics.height! * actLineHeight,
          height: metrics.height!,
          descent,
          originHeight: metrics.height!,
          elementList: [element],
        })
      }
    }
  }
  return data
}
