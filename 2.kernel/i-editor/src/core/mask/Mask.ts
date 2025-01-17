/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-17 18:37:16
 * @FilePath: \webapp\2.kernel\i-editor\src\core\mask\Mask.ts
 * @Description: 设置不可编辑区域的遮罩层
 */
import Editor from '../Editor'
import { Size } from '../frame/Size'
import { Position } from '../position/Position'
import { EditorZone } from '../../dataset/enum/Editor'
import { IElementList } from '../../interface/IElementList'

export class Mask {
  private editor: Editor
  private size: Size
  private position: Position

  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
    this.position = editor.getPosition()
  }

  /**
   * 设置不可编辑区域的遮罩层
   *
   * @param ctx 哪一个画布
   * @param pageNo 页码
   */
  public setMask(ctx: CanvasRenderingContext2D) {
    const innerWidth: number = this.size.getInnerWidth(),
      startPosition: any = this.position.startPosition(),
      editorZone: string = this.editor.getEditorZone(),
      element: IElementList = this.editor.getElementList()

    // 遮罩层的颜色
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'

    // 绘制页眉不可编辑的遮罩层
    if (
      editorZone != EditorZone.HEADER &&
      !!element[EditorZone.HEADER]?.elementList &&
      element[EditorZone.HEADER]?.elementList?.length > 0
    ) {
      ctx.fillRect(startPosition.headerOffsetX + 1, startPosition.headerOffsetY, innerWidth - 2, startPosition.headerHeight)
    }

    // 绘制页脚不可编辑的遮罩层
    if (
      editorZone != EditorZone.FOOTER &&
      !!element[EditorZone.FOOTER]?.elementList &&
      element[EditorZone.FOOTER]?.elementList?.length > 0
    ) {
      ctx.fillRect(startPosition.footerOffsetX + 1, startPosition.footerOffsetY, innerWidth - 2, startPosition.footerHeight + 5)
    }

    // 绘制正文不可编辑的遮罩层
    if (
      editorZone != EditorZone.BODY &&
      !!element[EditorZone.BODY]?.elementList &&
      element[EditorZone.BODY]?.elementList?.length > 0
    ) {
      ctx.fillRect(startPosition.footerOffsetX, startPosition.footerOffsetY, innerWidth, startPosition.footerHeight)
    }
  }
}
