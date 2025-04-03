/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-02-21 14:58:47
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputePage.ts
 * @Description: 计算分页情况下正文每一页绘制的数据
 */
import Editor from '../Editor'
import { Position } from '../position/Position'
import { IPosition } from '../../interface/IPosition'
import { IRowList, IElementList } from '../../interface/IElementList'

export class ComputePage {
  private editor: Editor
  private position: Position

  constructor(editor: Editor) {
    this.editor = editor
    this.position = editor.getPosition()
  }

  /**
   * 计算每行的数据
   */
  public computedPageNumber(): number {
    let elementList: IElementList = this.editor.getElementList(),
      position: IPosition = this.position.startPosition(),
      bodyRowList: IRowList[] = elementList.body?.rowList!,
      pageHeight: number = 0

    if (!!bodyRowList && bodyRowList.length > 0) {
      for (let row of bodyRowList) {
        let rowHeight: number = row.height! > 0 ? row.height! + row.ascent! : 0
        pageHeight += rowHeight
      }
    }
    return Math.ceil(pageHeight / position.bodyHeight)
  }
}
