/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-02-24 16:02:19
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawHeadFooter.ts
 * @Description: 绘制页眉和页脚
 */
import Editor from '../Editor'
import { TableDraw } from './TableDraw'
import { DrawImage } from './DrawImage'
import { DrawSeparator } from './DrawSeparator'
import { DrawText } from './DrawText'
import { DrawTextDropDown } from './DrawTextDropDown'
import { DrawSingleCheck } from './DrawSingleCheck'
import { EditorZone } from '../../dataset/enum/Editor'
import { ElementType } from '../../dataset/enum/ElementType'
import { CONTROL_SYMBOL, PAGE } from '../../dataset/constant/Common'
import { IElementList, IHeaderBodyFooterOption, IRowList, IElement } from '../../interface/IElementList'
import { IEditorOption } from '../../interface/IEditor'

export class DrawHeadFooter {
  private editor: Editor
  private tableDraw: TableDraw
  private drawImage: DrawImage
  private drawSeparator: DrawSeparator
  private drawText: DrawText
  private drawTextDropDown: DrawTextDropDown
  private drawSingleCheck: DrawSingleCheck

  constructor(editor: Editor) {
    ;(this.editor = editor), // 编辑器
      (this.drawText = new DrawText(this.editor)) // 绘制文字信息
  }

  /**
   * @param payload 绘制的数据
   * @param ctx 那个画布
   * @param renderHeight 绘制Y轴元素的位置
   * @param rowList 绘制每一行的数据
   * @param startPosition 初始化对应页眉，正文，页脚相关的位置信息
   * @param zone 那个区域
   */
  public render() {
    let elementList: IElementList = this.editor.getElementList(),
      pageNumber: number = this.editor.getPageNumber(),
      position: any = this.editor.getPosition().startPosition(),
      { defaultFontColor, pageGap } = this.editor.getSize().getScaleEditorOption(),
      dpr = this.editor.getSize().getPagePixelRatio(),
      width: number = this.editor.getSize().getWidth() * dpr,
      height: number = this.editor.getSize().getHeight() * dpr,
      headDrawHeight: number = position.headerHeight + position.minTopBottomMargin,
      footerDrawHeight: number = position.footerHeight + position.minTopBottomMargin + pageGap!,
      tHeight: number = headDrawHeight + footerDrawHeight,
      headElementList: IRowList[] | undefined = elementList.header?.rowList,
      footerElementList: IRowList[] | undefined = elementList.footer?.rowList,
      ctx = this.editor.getCtxCanvas() as CanvasRenderingContext2D,
      offsetY: number = position.minTopBottomMargin

    if (!!ctx) {
      // 创建离屏缓存
      const textCache = document.createElement('canvas') as HTMLCanvasElement,
        tCtx = textCache.getContext('2d') as CanvasRenderingContext2D
      textCache.width = width
      textCache.height = tHeight
      tCtx.imageSmoothingEnabled = true

      for (let n: number = 0; n < 2; n++) {
        let drawElementList: IRowList[] | undefined = n == 0 ? headElementList : footerElementList
        // 在离屏上页脚Y轴开始的位置
        if (n == 1) offsetY = headDrawHeight

        // 在离屏上绘制页眉 和 页脚
        if (!!drawElementList && drawElementList.length > 0) {
          // 循环绘制每一行的数据
          for (let row of drawElementList) {
            let elementLists: IElement[] = row.elementLists!,
              offsetX: number = position.offsetX
            offsetY += row.height! > 0 ? row.height! + row.ascent! : 0

            if (!!elementLists && elementLists.length > 0) {
              for (let i: number = 0; i < elementLists.length; i++) {
                let elment: IElement = elementLists[i]
                tCtx.font = elment.style!
                tCtx.fillStyle = elment.color! || defaultFontColor!
                tCtx.fillText(elment.value as any, offsetX, offsetY - row.ascent! / 2)
                offsetX += elment.metrics!.width!
              }
            }
          }

          if (n == 1) {
            // 绘制页与页之间的间隙
            tCtx.fillStyle = '#d9d9d9'
            tCtx.fillRect(0, tHeight - pageGap!, width, pageGap!)
          }
        }
      }

      for (let i: number = 1; i <= pageNumber; i++) {
        // 绘制页眉
        let x: number = 0, // 源图像中页眉, 页脚的x坐标 和 绘制主屏的目标X坐标
          w: number = width, // 源图像中页眉，页脚区域的宽度
          oHy: number = 0, // 源图像的页眉y坐标
          oHh: number = headDrawHeight, // 源图像页眉区域的高度
          cHy: number = (height + pageGap!) * (i - 1), // 目标页眉y坐标
          oFy: number = oHh, // 源图像的页脚y坐标
          oFh: number = footerDrawHeight, // 源图像页脚区域的高度
          cFy: number = (height + pageGap!) * i - footerDrawHeight // 目标页脚y坐标

        // drawImage的参数解释：
        // 源图像, 源图像的x坐标, 源图像的y坐标, 源图像的宽度, 源图像的高度, 目标x坐标, 目标y坐标, 目标宽度, 目标高度
        ctx.imageSmoothingEnabled = true
        ctx.drawImage(textCache, x, oHy, w, oHh, x, cHy, w, oHh)
        ctx.drawImage(textCache, x, oFy, w, oFh, x, cFy, w, oFh)
      }
    }

    console.log('绘制的元素', pageNumber, width, position, headElementList, footerElementList)
  }
}
