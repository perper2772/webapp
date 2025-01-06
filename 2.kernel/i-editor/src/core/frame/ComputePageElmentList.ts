/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-03 18:32:27
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputePageElmentList.ts
 * @Description: 计算分页情况下正文每一页绘制的数据
 */
import Editor from '../Editor'
import { Position } from '../position/Position'
import { IPosition } from '../../interface/IPosition'
import { IRowList, IElementList } from '../../interface/IElementList'

export class ComputePageElmentList {
  private editor: Editor
  private position: Position

  constructor(editor: Editor) {
    this.editor = editor
    this.position = editor.getPosition()
  }

  /**
   * 计算每行的数据
   */
  public computedPageData(isPagingMode: boolean) {
    let elementList: IElementList = this.editor.getElementList(),
      position: IPosition = this.position.startPosition(),
      bodyRowList: IRowList[] = elementList.body?.rowList!,
      pageElmentList: IRowList[][] = elementList.body?.pageElmentList!

    // 判断是否分页
    if (isPagingMode) {
      // 分页情况
      let pageHeight: number = 0,
        pageElment: IRowList[] = []

      // 计算每一页的element数据，并把每一页放到同一个数组中
      if (bodyRowList.length > 0) {
        for (let i: number = 0; i < bodyRowList.length; i++) {
          // 注意: 第一行的时候少叠加一个上升或者下降距离(两个值都是相等的)
          //       当前行高度为0，代表不占位置的换行符(\n)，则不进行绘制, 也不计算到页面高度之中
          let row: IRowList = bodyRowList[i],
            itemHeight: number = row.height! > 0 ? row.height! + row.descent! + (i > 0 ? row.ascent! : 0) : 0

          if (pageHeight + itemHeight <= position.bodyHeight) {
            pageElment.push(row)
            pageHeight += itemHeight
            if (bodyRowList.indexOf(row) === bodyRowList.length - 1) {
              pageElmentList.push(pageElment)
            }
          } else {
            pageElmentList.push(pageElment)
            pageHeight = itemHeight
            pageElment = []
            pageElment.push(row)
          }
        }
      }
    } else {
      // 连页情况
      pageElmentList.push(bodyRowList)
    }
  }
}
