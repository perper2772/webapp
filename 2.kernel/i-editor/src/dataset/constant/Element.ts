/*
 * @Author: actor
 * @Date: 2024-10-31 16:08:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-28 14:15:14
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\Element.ts
 * @Description: 默认canvans画图的数据
 */
import { IElementList, IHeaderBodyFooterOption } from '../../interface/IElementList'

// 页眉，页脚默认数据
export const headerOrFooter: IHeaderBodyFooterOption = {
  elementList: [{ value: '\n' }], // canvas绘制的信息
  rowList: [], // 每一行绘制的信息
}

// 正文默认数据
export const body: IHeaderBodyFooterOption = {
  elementList: [{ value: '\n' }], // canvas绘制的信息
  rowList: [], // 每一行绘制的信息
  // pageElmentList: [], // 每一页正文绘制的信息
}

// 画布所有的数据
export const elementList: IElementList = {
  header: headerOrFooter, // 页眉数据
  body, // 正文数据
  footer: headerOrFooter, // 页脚数据
}

// 画布控件对应的json数据（后端需要同步的数据）
export const json: any = {}
