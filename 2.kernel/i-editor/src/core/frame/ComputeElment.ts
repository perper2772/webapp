/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-02-18 17:39:31
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeElment.ts
 * @Description: 计算文本信息每一行的数据
 */
import Editor from '../Editor'
import { Size } from './Size'
import { IElement, IMetrics } from '../../interface/IElementList'
import { ElementType } from '../../dataset/enum/ElementType'
import { WRAP, PAGE, INHERIT_STYLE, CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { excludeAttrFn } from '../../utils/index'

export class ComputeElment {
  private editor: Editor
  private size: Size

  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }

  /**
   * 计算测量每个元素
   * 注意：
   * 1、在计算每一个字，图片，表格等都看作一个元素来计算
   * 2、遇到表格需要在进行对表格中的元素进行测量
   *
   * @param payload 需要计算的数据
   */
  public render(IElement: IElement): IElement {
    let { defaultFontlineSpace, defaultFontSize, scale, controlColor, defaultFontlineHeight } = this.size.getScaleEditorOption(),
      elementTypeArr: string[] = [
        `${ElementType.TABLE}`,
        `${ElementType.IMAGE}`,
        `${ElementType.CHECKBOX}`,
        `${ElementType.RADIO}`,
        `${ElementType.PH_SYMBOL}`,
      ]

    // 创建一个临时canvas用来测量文本信息
    const canvas: HTMLCanvasElement = document.createElement('canvas'),
      cWidth: number = this.size.getWidth(),
      cHeight: number = this.size.getHeight(),
      dpr: number = this.size.getPagePixelRatio()
    canvas.width = cWidth * dpr
    canvas.height = cHeight * dpr
    const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!

    // 测量文本信息

    let element: IElement = IElement,
      elType: string | null = !!element.type ? element.type : null, // 当前元素的类型
      ascent: number = 0, // 当前元素的行间距里(行高倍数下的高度减去文字本身的高度， 上升和下降的距离的总和)
      measureText: IMetrics = {}, // 存放获取测量文本的信息
      isNotMeasureText: boolean = excludeAttrFn(element) // 不需要测量文本信息（分界线标识[文书索引tempIndex]）

    // 遇到控件符号，单独设置样式
    if (!!element.value && !!element.controlId) {
      if (
        CONTROL_SYMBOL.CONTROL_TYPE_1.includes(String(element.value)) ||
        CONTROL_SYMBOL.CONTROL_TYPE_2.includes(String(element.value))
      ) {
        element.color = controlColor
        element.bold = true
        delete element.italic
      }
    }

    // 获取文本样式相关
    let fontSize: number = element.fontSize! * scale! || defaultFontSize!, // 当前元素的字体大小
      elmentHeight: number = Math.floor(fontSize * (element.lineSpace || defaultFontlineSpace!)), // 当前元素的在当前字体大小和行高倍数下的高度（含字体本身的高度，行间距上升和下降的距离）
      style: string = this.editor.getFontStr(element) // 返回文本的style
    // 设置文本样式
    ctx.font = style

    /**
     * 注意：如有元素本身就有高度或者需要先计算高度的，先获取本身就有的高度和计算好之后，再去通过measureText获取测量的信息
     * */
    // 获取测量的信息
    if (isNotMeasureText) {
      let tempIndex: number | undefined = element.tempIndex // 多文书的文书索引号
      measureText = {
        width: 0,
        height: !!tempIndex && tempIndex != 0 ? defaultFontlineHeight! * 2 : 0,
      }
    } else {
      measureText = this.size.measureText(ctx, element) // 返回的是scale放大或者缩小下行间距为1测量的文本信息
      ascent = Math.floor(elmentHeight - measureText.height!) // 上升和下降的总和
    }

    // 清除不需要上升和下降的情况
    if (ascent < 0 || (!!elType && elementTypeArr.includes(elType)) || isNotMeasureText) {
      ascent = 0
    }

    // 设置每一个元素测量的信息
    element.metrics = {
      width: measureText.width!,
      placeholderWidth: measureText.width!,
      height: measureText.height!,
      ascent,
    }

    element.style = style

    return IElement
  }
}

//   /**
//    * 计算测量每个元素
//    * 注意：
//    * 1、在计算每一个字，图片，表格等都看作一个元素来计算
//    * 2、遇到表格需要在进行对表格中的元素进行测量
//    *
//    * @param payload 需要计算的数据
//    */
//   public render(elementList: IElement[]): IElement[] | void {
//     let { defaultFontlineSpace, defaultFontSize, scale, controlColor, defaultFontlineHeight } = this.size.getScaleEditorOption(),
//       elementTypeArr: string[] = [
//         `${ElementType.TABLE}`,
//         `${ElementType.IMAGE}`,
//         `${ElementType.CHECKBOX}`,
//         `${ElementType.RADIO}`,
//         `${ElementType.PH_SYMBOL}`,
//       ]

//     console.log('-----------------元素测量')

//     // 如果没有处理的数据，则直接返回
//     if (!elementList || Object.keys(elementList).length <= 0) return

//     // 创建一个临时canvas用来测量文本信息
//     const canvas: HTMLCanvasElement = document.createElement('canvas'),
//       cWidth: number = this.size.getWidth(),
//       cHeight: number = this.size.getHeight(),
//       dpr: number = this.size.getPagePixelRatio()
//     canvas.width = cWidth * dpr
//     canvas.height = cHeight * dpr
//     const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!

//     // 测量文本信息
//     for (let i: number = 0; i < elementList!.length; i++) {
//       let element: IElement = elementList[i],
//         prevElement: IElement | null = elementList[i - 1], // 上一个元素
//         nextElement: IElement | null = elementList[i + 1], // 下一个元素
//         elType: string | null = !!element.type ? element.type : null, // 当前元素的类型
//         ascent: number = 0, // 当前元素的行间距里(行高倍数下的高度减去文字本身的高度， 上升和下降的距离的总和)
//         measureText: IMetrics = {}, // 存放获取测量文本的信息
//         isNotMeasureText: boolean = excludeAttrFn(element) // 不需要测量文本信息（分界线标识[文书索引tempIndex]）

//       // 遇到换行符（\n），上一个元素存在，样式需要使用上一个元素的情况
//       if (element.value == WRAP && !!prevElement) {
//         let prevElType: string | null = !!prevElement.type ? prevElement.type : null
//         if (!prevElType || (!!prevElType && !elementTypeArr.includes(prevElType))) {
//           for (let key in prevElement) {
//             if (INHERIT_STYLE.includes(key) && key != 'value') element[key] = prevElement[key]
//           }
//         }
//       }

//       // 遇到控件符号，单独设置样式
//       // if (!!element.value && !!element.controlId) {
//       //   if (
//       //     CONTROL_SYMBOL.CONTROL_TYPE_1.includes(String(element.value)) ||
//       //     CONTROL_SYMBOL.CONTROL_TYPE_2.includes(String(element.value))
//       //   ) {
//       //     element.color = controlColor
//       //     element.bold = true
//       //     delete element.italic
//       //   }
//       // }

//       // 获取文本样式相关
//       let fontSize: number = element.fontSize! * scale! || defaultFontSize!, // 当前元素的字体大小
//         elmentHeight: number = Math.floor(fontSize * (element.lineSpace || defaultFontlineSpace!)), // 当前元素的在当前字体大小和行高倍数下的高度（含字体本身的高度，行间距上升和下降的距离）
//         style: string = this.editor.getFontStr(element) // 返回文本的style
//       // 设置文本样式
//       ctx.font = style

//       /**
//        * 注意：如有元素本身就有高度或者需要先计算高度的，先获取本身就有的高度和计算好之后，再去通过measureText获取测量的信息
//        * */
//       // 获取测量的信息
//       if (isNotMeasureText) {
//         let tempIndex: number | undefined = element.tempIndex // 多文书的文书索引号
//         measureText = {
//           width: 0,
//           height: !!tempIndex && tempIndex != 0 ? defaultFontlineHeight! * 2 : 0,
//         }
//       } else {
//         measureText = this.size.measureText(ctx, element) // 返回的是scale放大或者缩小下行间距为1测量的文本信息
//         ascent = Math.floor(elmentHeight - measureText.height!) // 上升和下降的总和
//       }

//       // 清除不需要上升和下降的情况
//       if (ascent < 0 || (!!elType && elementTypeArr.includes(elType)) || isNotMeasureText) {
//         ascent = 0
//       }

//       // 如果遇到多个换行符（\n），最后一个换行符的上升和下降，高度，宽度都为0，其他使用测量的
//       if (element.value == WRAP || element.value == PAGE) {
//         let h: number = Math.floor(fontSize * (element.lineSpace || 1))
//         measureText.width = 0
//         measureText.height = !nextElement || nextElement == undefined || element.value !== nextElement?.value ? 0 : h
//       }
//       // 设置每一个元素测量的信息
//       element.metrics = {
//         width: measureText.width!,
//         placeholderWidth: measureText.width!,
//         height: measureText.height!,
//         ascent,
//       }

//       element.style = style
//     }

//     return elementList
//   }
// }
