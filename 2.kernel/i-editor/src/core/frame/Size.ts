/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-12 14:10:02
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\Size.ts
 * @Description: 计算相关的大小比例
 */
import Editor from '../Editor'
import { ICurrentPaper } from '../../interface/IPaperConfig'
import { IEditorOption } from '../../interface/IEditor'
import { IMetrics, IElement } from '../../interface/IElementList'
import { PaperDirection } from '../../dataset/enum/Editor'

export class Size {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 返回缩放比例下对应的一些基础配置的数值
   * */
  public getScaleEditorOption(): IEditorOption {
    const editorOption: any = JSON.parse(JSON.stringify(this.editor.getEditorOption())),
      {
        scale,
        defaultFontSize,
        minFontSize,
        maxFontSize,
        defaultFontlineHeight,
        minTopBottomMargin,
        pageGap,
        marginIndicatorSize,
        currentPaper,
      } = editorOption,
      paper: ICurrentPaper = {
        ...currentPaper,
        height: currentPaper!.height! * scale!,
        width: currentPaper!.width! * scale!,
        margin: {
          marginBottom: currentPaper?.margin!.marginBottom! * scale!,
          marginTop: currentPaper?.margin!.marginTop! * scale!,
          marginLeft: currentPaper?.margin!.marginLeft! * scale!,
          marginRight: currentPaper?.margin!.marginRight! * scale!,
        },
      }

    return {
      ...editorOption,
      defaultFontSize: defaultFontSize! * scale!, // 默认字号。
      minFontSize: minFontSize! * scale!, // 最小字号。
      maxFontSize: maxFontSize! * scale!, // 最大字号。
      defaultFontlineHeight: defaultFontlineHeight! * scale!, // 默认行高值。
      minTopBottomMargin: minTopBottomMargin! * scale!, // 纸张的上下最小边界值
      pageGap: pageGap! * scale!, // 纸张间隔。
      marginIndicatorSize: marginIndicatorSize! * scale!, // 页边距四个角直角折线的大小
      currentPaper: paper, // 纸张配置
    }
  }

  /**
   * 返回纸张缩放比例下纵横向对应的宽度
   */
  public getWidth(): number {
    const { direction, width, height } = this.getScaleEditorOption().currentPaper!
    return Math.floor(direction!.value === PaperDirection.VERTICAL ? width! : height!)
  }

  /**
   * 返回纸张缩放比例下纵横向对应的高度
   */
  public getHeight(): number {
    const { direction, width, height } = this.getScaleEditorOption().currentPaper!
    return Math.floor(direction!.value === PaperDirection.VERTICAL ? height! : width!)
  }

  /**
   * 返回页面的像素比
   */
  public getPagePixelRatio(): number {
    return this.editor.getEditorOption().pagePixelRatio || window.devicePixelRatio
  }

  /**
   * 返回画布可以绘制信息的宽度
   */
  public getInnerWidth(): number {
    const width = this.getWidth(),
      margins = this.getScaleEditorOption().currentPaper?.margin!
    return width - margins.marginLeft! - margins.marginRight!
  }

  /**
   * 返回测量文本相关的数据
   * 测量的是scale放大或者缩小下行间距为1的相关测量数据
   *
   * @param ctx 哪一个画布
   * @param element 哪一个元素
   */
  public measureText(ctx: CanvasRenderingContext2D, element: IElement): IMetrics {
    const textMetrics: TextMetrics = ctx.measureText(element.value as any)
    // actualBoundingBoxAscent + actualBoundingBoxDescent  实际占用的高度(与行高无关)
    // fontBoundingBoxAscent + fontBoundingBoxDescent  当前字体大小下占用的高度(随着行高的增加而增加)
    return {
      width: Math.ceil(element.width || textMetrics.width),
      height: Math.ceil(element.height || textMetrics.fontBoundingBoxAscent + textMetrics.fontBoundingBoxDescent),
      actualBoundingBoxAscent: textMetrics.actualBoundingBoxAscent,
      actualBoundingBoxDescent: textMetrics.actualBoundingBoxDescent,
      actualBoundingBoxLeft: textMetrics.actualBoundingBoxLeft,
      actualBoundingBoxRight: textMetrics.actualBoundingBoxRight,
      fontBoundingBoxAscent: textMetrics.fontBoundingBoxAscent,
      fontBoundingBoxDescent: textMetrics.fontBoundingBoxDescent,
    }
  }
}
