/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-24 10:00:22
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\Size.ts
 * @Description: 计算相关的大小比例
 */
import { ICurrentPaper } from '../../interface/IPaperConfig'
import { IEditorConfig } from '../../interface/IEditor'
import { IMetrics, IElement } from '../../interface/IElementList'
import { PaperDirection } from '../../dataset/enum/Editor'

export class Size {
  private editorOption: IEditorConfig
  private currentPaper: ICurrentPaper

  constructor(editorOption: IEditorConfig) {
    this.editorOption = editorOption
    this.currentPaper = this.editorOption.currentPaper!
    // this.getWidth()
    // this.getHeight()
    // this.getPageGap()
    // this.getPagePixelRatio()
    // this.getMarginIndicatorSize()
  }

  /**
   * 返回纸张的纵横向对应的宽度
   */
  public getOriginalWidth(): number {
    const { direction, width, height } = this.currentPaper
    return direction.value === PaperDirection.VERTICAL ? width! : height!
  }

  /**
   * 返回纸张的纵横向对应的高度
   */
  public getOriginalHeight(): number {
    const { direction, width, height } = this.currentPaper
    return direction.value === PaperDirection.VERTICAL ? height! : width!
  }

  /**
   * 返回缩放比例下纸张对应的宽度
   */
  public getWidth() {
    return Math.floor(this.getOriginalWidth() * this.editorOption.scale!)
  }

  /**
   * 返回缩放比例下纸张对应的高度
   */
  public getHeight() {
    return Math.floor(this.getOriginalHeight() * this.editorOption.scale!)
  }

  /**
   * 返回缩放比例下每一页的纸张间隙
   */
  public getPageGap(): number {
    return this.editorOption.pageGap! * this.editorOption.scale!
  }

  /**
   * 返回页面的像素比
   */
  public getPagePixelRatio(): number {
    return this.editorOption.pagePixelRatio || window.devicePixelRatio
  }

  /**
   * 返回缩放比例下纸张边界四个角辅助线的大小
   */
  public getMarginIndicatorSize(): number {
    return this.editorOption.marginIndicatorSize! * this.editorOption.scale!
  }

  /**
   * 返回画布可以绘制信息的宽度
   */
  public getInnerWidth(): number {
    const width = this.getWidth(),
      margins = this.currentPaper?.margin!
    return width - margins.marginLeft! - margins.marginRight!
  }

  /**
   * 返回缩放比例下的默认行高
   */
  public getDefaultFontlineHeight(): number {
    return this.editorOption.defaultFontlineHeight! * this.editorOption.scale!
  }

  /**
   * 返回测量文本相关的数据
   * 测量的是scale放大或者缩小下行间距为1的相关测量数据
   */
  public measureText(ctx: CanvasRenderingContext2D, element: IElement): IMetrics {
    const textMetrics: TextMetrics = ctx.measureText(element.value as any)
    return {
      width: element.width || textMetrics.width,
      height: element.height || textMetrics.actualBoundingBoxAscent + textMetrics.actualBoundingBoxDescent,
      actualBoundingBoxAscent: textMetrics.actualBoundingBoxAscent,
      actualBoundingBoxDescent: textMetrics.actualBoundingBoxDescent,
      actualBoundingBoxLeft: textMetrics.actualBoundingBoxLeft,
      actualBoundingBoxRight: textMetrics.actualBoundingBoxRight,
      fontBoundingBoxAscent: textMetrics.fontBoundingBoxAscent,
      fontBoundingBoxDescent: textMetrics.fontBoundingBoxDescent,
    }
  }
}
