/*
 * @Author: actor
 * @Date: 2024-12-11 16:01:22
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-11 16:53:59
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\core\frame\PageElmentList.ts
 * @Description: 计算正文中每一页的elment数据
 */
import { IRowList, IBodyOption } from '../../interface/IElementList'

export const getPageElmentList = (data: any) => {
  let body: IBodyOption = data.elementList!.body!,
    bodyRowList: IRowList[] = body.rowList,
    pageHeight: number = 0,
    pageElment: IRowList[] = []

  // 计算每一页的element数据，并把每一页放到同一个数组中
  for (let item of bodyRowList) {
    if (pageHeight + item.height! <= body.bodyHeight) {
      pageElment.push(item)
      pageHeight += item.height!
      if (bodyRowList.indexOf(item) === bodyRowList.length - 1) {
        body.pageElmentList.push(pageElment)
      }
    } else {
      body.pageElmentList.push(pageElment)
      pageHeight = item.height!
      pageElment = []
      pageElment.push(item)
    }
  }

  return data
}
