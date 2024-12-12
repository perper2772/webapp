/*
 * @Author: actor
 * @Date: 2024-12-11 16:01:22
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-11 16:52:49
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\core\frame\HeaderFooterBodyHeight.ts
 * @Description: 计算页眉，页脚，正文在每一页占用的高度
 */
import { IRowList, IHeaderOption, IFooterOption, IBodyOption } from '../../interface/IElementList'
import { IPaperOption } from '../../interface/IPaperConfig'
import { getHeight } from '../frame/Size'

export const getHeaderFooterBodyHeight = (data: any) => {
  let height: number = getHeight(data),
    { currentPaper } = data,
    margin: IPaperOption = currentPaper?.margin!,
    header: IHeaderOption = data.elementList!.header!,
    footer: IFooterOption = data.elementList!.footer!,
    body: IBodyOption = data.elementList!.body!,
    headerRowList: IRowList[] = header.rowList,
    footerRowList: IRowList[] = footer.rowList

  // 初始化页眉，页脚，正文的占用的高度以及页眉和页脚占用的最大高度
  header.headerHeight = 0
  footer.footerHeight = 0
  body.bodyHeight = 0
  currentPaper!.headerMaxHeight = Math.floor(height / 3)
  currentPaper!.footerMaxHeight = Math.floor(height / 3)

  // 计算页眉占用的高度
  for (let item of headerRowList) header.headerHeight += item.height!
  // 计算页脚占用的高度
  for (let item of footerRowList) footer.footerHeight += item.height!

  // 判断页眉页脚的高度是否有超过纸张的边界值
  if (header.headerHeight + header.top < margin.marginTop!) {
    header.headerHeight = margin.marginTop! - header.top
  }
  if (footer.footerHeight + footer.bottom < margin.marginBottom!) {
    footer.footerHeight = margin.marginBottom! - footer.bottom
  }

  // 判断页眉和页脚有没有超过最大限度
  if (header.headerHeight > currentPaper!.headerMaxHeight) {
    header.headerHeight = currentPaper!.headerMaxHeight
  }
  if (footer.footerHeight > currentPaper!.footerMaxHeight) {
    footer.footerHeight = currentPaper!.footerMaxHeight
  }

  // 计算正文在一页中所占用的高度
  body.bodyHeight = height - header.headerHeight - header.top - footer.footerHeight - footer.bottom

  return data
}
