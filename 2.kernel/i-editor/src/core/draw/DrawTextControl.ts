import Editor from '../Editor'
import { Size } from '../frame/Size'
import { CONTROL_SYMBOL, WRAP } from '../../dataset/constant/Common'
import { IElement, IElementList } from '../../interface/IElementList'
import { BorderType, textAlign } from '../../dataset/enum/ElementType'

export class DrawTextControl {
  private editor: Editor
  private size: Size
  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }

  /**
   * 渲染文字信息
   *
   * @param flag 绘制文字的信息
   * @param ctx 哪一个画布
   * @param renderWidth X轴的位置
   * @param renderHeight Y轴的位置
   * @param item 绘制的元素
   * @param rowList 行的数据
   * @param index 绘制元素的索引
   * @param lineSkew 画线X方向是否居右偏移（主要是下画线或者删除线）
   */
  public render(flag: any) {
    // 初始化数据
    let { defaultFontColor, controlBackGroundColor, controlColor, controlDescriptorColor } = this.editor
        .getSize()
        .getScaleEditorOption(),
      { ctx, renderWidth, renderHeight, item, rowList, index, lineSkew = false } = flag,
      isControlSymbol: boolean =
        item.controlId &&
        (CONTROL_SYMBOL.CONTROL_TYPE_1.includes(item.value) || CONTROL_SYMBOL.CONTROL_TYPE_2.includes(item.value))
    // elementLists: IElementList = this.editor.getElementList(), // 所有canvas编辑器的配置项
    // editorZone: string = this.editor.getEditorZone() // 当前可操作编辑的区域
    // elementList: IElement[] = elementLists[editorZone].elementList! // 页眉、正文、页尾区域数据

    // // 针对对齐方式设置每个元素绘制的点（居左可以忽略）
    // if (!!rowList && rowList.hasOwnProperty('textAlign')) {
    //   switch (rowList.textAlign) {
    //     case textAlign.CENTER:
    //       renderWidth += rowList.surplusWidth / 2
    //       break
    //     case textAlign.RIGHT:
    //       renderWidth += rowList.surplusWidth
    //       break
    //     case textAlign.END:
    //       if (rowList.surplusWidth <= rowList.height && item.id != rowList.elementList[0].id) {
    //         let i: number = rowList.elementList.findIndex((element: IElement) => element.id === item.id),
    //           diffNum: number = rowList.surplusWidth / (rowList.elementList.length - 2),
    //           itemAddWidth: number = diffNum * i
    //         if (item.value == WRAP) {
    //           itemAddWidth -= diffNum
    //         }
    //         renderWidth += itemAddWidth
    //       }
    //       break
    //     case textAlign.SPACE_AROUND:
    //       if (item.id != rowList.elementList[0].id) {
    //         let i: number = rowList.elementList.findIndex((element: IElement) => element.id === item.id),
    //           diffNum: number = rowList.surplusWidth / (rowList.elementList.length - 2),
    //           itemAddWidth: number = diffNum * i
    //         if (item.value == WRAP) {
    //           itemAddWidth -= diffNum
    //         }
    //         renderWidth += itemAddWidth
    //       }
    //       break
    //   }
    // } else {
    //   // 默认的时候以两端对齐的方式
    //   if (!!rowList && rowList.surplusWidth <= rowList.height && item.id != rowList.elementList[0].id) {
    //     let i: number = rowList.elementList.findIndex((element: IElement) => element.id === item.id),
    //       diffNum: number = rowList.surplusWidth / (rowList.elementList.length - 2),
    //       itemAddWidth: number = diffNum * i
    //     if (item.value == WRAP) {
    //       itemAddWidth -= diffNum
    //     }
    //     renderWidth += itemAddWidth
    //   }
    // }

    ctx.save()
    ctx.beginPath()

    // 渲染背景色 和 控件标记背景色
    if (item.controlId) {
      ctx.beginPath()
      ctx.fillStyle = controlBackGroundColor
      ctx.fillRect(
        renderWidth,
        renderHeight - rowList.height,
        item.metrics.width + (!!item.diffMinWidth ? item.diffMinWidth : 0),
        rowList.height
      )
    }
    if (item.backgroundColor) {
      // ctx.save()
      ctx.beginPath()
      ctx.fillStyle = item.backgroundColor
      // ctx.fillRect(
      //   renderWidth,
      //   renderHeight - rowList.height,
      //   item.metrics.width,
      //   rowList.height
      // )
      ctx.fillRect(
        renderWidth,
        renderHeight - rowList.height - rowList.ascent / 2,
        item.metrics.width,
        rowList.height + rowList.ascent
      )
      // ctx.restore()
    }
    // 渲染文字
    if (isControlSymbol) {
      item.style = this.editor.getFontStr({ ...item, bold: true })
    }
    ctx.font = item.style

    ctx.fillStyle = isControlSymbol ? controlColor : item.color || defaultFontColor
    ctx.textBaseline = 'bottom'
    // 判断当前的文本信息是上标还是小标
    // 如果是上标或下标，位置以前一个文本信息的高度来控制位置， 如果前一个文本不存在，则以下一个文本信息为准
    if (item.sub || item.super) {
      let j: number = index + (index > 0 ? -1 : 1),
        prevValue: any = rowList.elementList[j]
      // 下标
      if (item.sub) {
        ctx.fillText(item.value, renderWidth, renderHeight + prevValue.metrics.height / 2)
      }
      // 上标
      if (item.super) {
        ctx.fillText(item.value, renderWidth, renderHeight - prevValue.metrics.height / 2)
      }
    } else if (item.value == WRAP) {
      ctx.font = '16px SimSun'
      ctx.fillStyle = '#aeaeae'
      ctx.fillText('↵', renderWidth, renderHeight)
    } else {
      // 判断是否显示描述值
      //{[处理
      if (item.value === CONTROL_SYMBOL.CONTROL_TYPE_1[0] || item.value === CONTROL_SYMBOL.CONTROL_TYPE_2[0]) {
        let condition = item!.metrics!.width! != item!.metrics!.defaultWidth!
        if (condition) {
          //占位字符
          let defaultValue: string = !!item.defaultValue ? item.defaultValue! : item.placeholder!
          //获取占位字符的度量信息
          let newItem: any = {},
            surplusWidth = rowList.surplusWidth // 剩余宽度
          //渲染{[
          ctx.fillText(item.value, renderWidth, renderHeight)
          renderWidth += item.metrics.width
          //innerWidth 画布宽度，如果当前绘制的宽度大于画布宽度，则不绘制
          // 绘制占位符
          for (let row of defaultValue) {
            // 判断是否超出画布
            newItem = { ...item, value: row }
            newItem.bold = true
            let measureTexts = this.editor.getComputeElment().render(newItem)
            ctx.font = this.editor.getFontStr({ ...item, bold: false })
            if (surplusWidth > measureTexts!.metrics!.width!) {
              ctx.fillStyle = controlBackGroundColor
              ctx.fillRect(renderWidth, renderHeight - rowList.height, measureTexts.metrics!.width, rowList.height)
              ctx.fillStyle = controlDescriptorColor
              ctx.fillText(newItem.value, renderWidth, renderHeight)
              renderWidth += measureTexts.metrics!.width
              surplusWidth -= measureTexts!.metrics!.width!
            } else {
              break
            }
          }
        } else {
          ctx.fillText(item.value, renderWidth, renderHeight)
        }
        //}]处理
      } else if (item.value === CONTROL_SYMBOL.CONTROL_TYPE_1[1] || item.value === CONTROL_SYMBOL.CONTROL_TYPE_2[1]) {
        let condition = item!.metrics!.width! != item!.metrics!.defaultWidth!
        if (condition) {
          //默认值或者描述值
          let defaultValue: string = !!item.defaultValue ? item.defaultValue! : item.placeholder!
          //默认值组装
          let newItem: any = {}
          let grandTotal: number = 0
          // renderWidth 绘画起点、从默认开始绘画 增加 本数据的宽度，绘画位置转换为末尾
          renderWidth = renderWidth + item.metrics.width - item.metrics.defaultWidth
          ctx.fillText(item.value, renderWidth, renderHeight)
          grandTotal += item.metrics.defaultWidth
          ctx.font = this.editor.getFontStr({ ...item, bold: false })
          ctx.fillStyle = controlDescriptorColor
          // 如在下一行倒序绘制占位符，
          for (let i = defaultValue.length - 1; i >= 0; i--) {
            // 判断是否超出边界，从后面开始绘制，前面放不下，则不绘制
            newItem = { ...item, value: defaultValue[i] }
            newItem.bold = true
            let measureTexts = this.editor.getComputeElment().render(newItem)
            renderWidth -= measureTexts.metrics!.width!
            grandTotal += measureTexts.metrics!.width!
            if (grandTotal <= item.metrics.width) {
              ctx.fillText(newItem.value, renderWidth, renderHeight)
            } else {
              break
            }
          }
        } else {
          ctx.fillText(item.value, renderWidth, renderHeight)
        }
      } else {
        ctx.fillText(item.value, renderWidth, renderHeight)
      }
    }

    // 渲染下划线 或者 渲染删除线
    if (item.underLine || item.lineThrough) {
      // ctx.save()
      ctx.beginPath()
      ctx.setLineDash([])
      ctx.imageSmoothingEnabled = false
      ctx.strokeStyle = !!item.color ? item.color : defaultFontColor
      ctx.lineWidth = 1
      ctx.translate(0.5, 0.5)

      // 不管是下划线还是删除线， lineSkew为true， 起点在X轴的位置都向负方向偏移5个像素（防止绘制每一个信息的线连接处又空隙的问题）
      // 渲染下划线
      if (item.underLine) {
        ctx.moveTo(Math.floor(renderWidth - (!lineSkew ? 0 : 5)), Math.floor(renderHeight))
        ctx.lineTo(Math.floor(renderWidth + item.metrics.width), Math.floor(renderHeight))
      }
      // 渲染删除线
      if (item.lineThrough) {
        ctx.moveTo(Math.floor(renderWidth - (!lineSkew ? 0 : 5)), Math.floor(renderHeight - rowList.height / 2))
        ctx.lineTo(Math.floor(renderWidth + item.metrics.width), Math.floor(renderHeight - rowList.height / 2))
      }

      lineSkew = true
      ctx.translate(-0.5, -0.5)
      ctx.stroke()
      // ctx.restore()
    }

    // 绘制上下边框
    if (
      !!item.hasOwnProperty('border') &&
      !!item.border &&
      !!item.hasOwnProperty('borderType') &&
      !!item.borderType &&
      item.borderType != BorderType.NONE
    ) {
      let borderColor: string = !!item.borderColor ? item.borderColor : defaultFontColor,
        borderWidth: number = !!item.borderWidth ? item.borderWidth : 1,
        x1: number = 0,
        x2: number = 0,
        y: number = 0,
        y1: number = 0

      ctx.beginPath()
      if (item.borderType == BorderType.DASHED) {
        ctx.setLineDash([4, 7])
      } else if (item.borderType == BorderType.DOTTED) {
        ctx.setLineDash([2, 3])
      } else {
        ctx.setLineDash([])
      }

      ctx.imageSmoothingEnabled = false
      ctx.lineCap = 'square' // 或者 'round'
      ctx.strokeStyle = borderColor
      ctx.lineWidth = borderWidth
      ctx.translate(0.5, 0.5)

      if (item.border == 'bottom') {
        x1 = renderWidth
        x2 = renderWidth + item.metrics.width + (!!item.diffMinWidth ? item.diffMinWidth : 0)
        y = renderHeight + item.metrics.ascent / 2 - borderWidth
        y1 = y - borderWidth - 1
      }
      if (item.border == 'top') {
        x1 = renderWidth
        x2 = renderWidth + item.metrics.width + (!!item.diffMinWidth ? item.diffMinWidth : 0)
        y = renderHeight - item.metrics.height - item.metrics.ascent / 2 + borderWidth
        y1 = y + borderWidth + 1
      }
      ctx.moveTo(x1, y)
      ctx.lineTo(x2, y)

      if (item.borderType == BorderType.DOUBLE) {
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y1)
      }

      lineSkew = true
      ctx.translate(-0.5, -0.5)
      ctx.stroke()
    }
    ctx.restore()
    return lineSkew
  }
}
