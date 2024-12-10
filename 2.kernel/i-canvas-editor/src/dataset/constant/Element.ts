/*
 * @Author: actor
 * @Date: 2024-10-31 16:08:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-09 16:10:47
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\dataset\constant\Element.ts
 * @Description: 默认canvans画图的数据
 */
// import { elementList } from '../../editor/mock'
import { PxMmRate } from '../enum/ConvertRate'
import { PaperMinMarin } from '../enum/Editor'
import { IElementList, IHeaderOption, IBodyOption, IFooterOption } from '../../interface/IElementList'

let minMargin: number = Math.floor(PaperMinMarin.MARGIN * PxMmRate.RATE)

// 页眉默认数据
export const header: IHeaderOption = {
  elementList: [], // canvas绘制的信息
  rowList: [], // 每一行绘制的信息
  top: minMargin, // 页眉最顶部的内容距离纸张最顶部的最小间隙
  disabled: false, // 页眉是否可以编辑
  headerHeight: 0, // 页眉占用的高度
}

// 页脚默认数据
export const footer: IFooterOption = {
  elementList: [], // canvas绘制的信息
  rowList: [], // 每一行绘制的信息
  bottom: minMargin, // 页脚最底部的内容距离纸张最底部的最小间隙
  disabled: false, // 页脚是否可以编辑
  footerHeight: 0, // 页脚占用的高度
}

// 正文默认数据
export const body: IBodyOption = {
  elementList: [], // canvas绘制的信息
  rowList: [], // 每一行绘制的信息
  pageElmentList: [], // 每一页正文绘制的信息
  bodyHeight: 0, // 正文占用的高度
}

// 画布所有的数据
export const elementList: IElementList = {
  header, // 页眉数据
  body, // 正文数据
  footer, // 页脚数据
}
