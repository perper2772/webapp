/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-19 18:51:39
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
  public computedPageData() {
    let elementList: IElementList = this.editor.getElementList(),
      position: IPosition = this.position.startPosition(),
      bodyRowList: IRowList[] = elementList.body?.rowList!,
      pageElmentList: IRowList[][] = elementList.body?.pageElmentList!,
      pageHeight: number = 0,
      pageElment: IRowList[] = []

    // 计算每一页的element数据，并把每一页放到同一个数组中
    if (bodyRowList.length > 0) {
      for (let item of bodyRowList) {
        if (pageHeight + item.height! <= position.bodyHeight) {
          pageElment.push(item)
          pageHeight += item.height!
          if (bodyRowList.indexOf(item) === bodyRowList.length - 1) {
            pageElmentList.push(pageElment)
          }
        } else {
          pageElmentList.push(pageElment)
          pageHeight = item.height!
          pageElment = []
          pageElment.push(item)
        }
      }
    }
  }
}
