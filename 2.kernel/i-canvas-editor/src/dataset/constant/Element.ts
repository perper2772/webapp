/*
 * @Author: actor
 * @Date: 2024-10-31 16:08:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-11-04 17:01:48
 * @FilePath: \my-canvas-editor\src\editor\dataset\constant\Element.ts
 * @Description: 默认canvans画图的数据
 */
// import { elementList } from '../../editor/mock'
import { PxMmRate } from '../enum/ConvertRate'
import { PaperMinMarin } from '../enum/Editor'
import { IElementList, IHeaderOption, IBodyOption, IFooterOption } from '../../interface/IElementList'

let minMargin: number = Math.floor(PaperMinMarin.MARGIN * PxMmRate.RATE)

// 页眉默认数据
export const header: IHeaderOption = {
  elementList: [],
  rowList: [],
  top: minMargin,
  disabled: false,
  headerHeight: 0,
}

// 页眉默认数据
export const footer: IFooterOption = {
  elementList: [],
  rowList: [],
  bottom: minMargin,
  disabled: false,
  footerHeight: 0,
}

// 页眉默认数据
export const body: IBodyOption = {
  elementList: [],
  rowList: [],
  pageElmentList: [],
  bodyHeight: 0,
}

// 画布所有的数据
export const elementList: IElementList = {
  header,
  body,
  footer,
}
