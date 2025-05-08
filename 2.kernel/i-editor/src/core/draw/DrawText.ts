/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-07 16:29:08
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\draw\DrawText.ts
 * @Description: 绘制文字信息
 */
import Editor from '../Editor'
import { CONTROL_SYMBOL, WRAP } from '../../dataset/constant/Common'
import { textAlign } from '../../dataset/enum/ElementType'
import { IElement } from '../../interface/IElementList'

export class DrawText {
  private editor: Editor
  private textMetricsCache: { [key: string]: TextMetrics } = {}

  constructor(editor: Editor) {
    this.editor = editor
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
    let { ctx, renderWidth, renderHeight, item, rowList, index, lineSkew = false } = flag,
      { defaultFontColor } = this.editor.getSize().getScaleEditorOption()
    // selectionELidArr: string[] = this.editor.getSelectionELidArr()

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
    if (item.backgroundColor) {
      ctx.beginPath()
      ctx.fillStyle = item.backgroundColor
      ctx.fillRect(
        renderWidth,
        renderHeight - rowList.height - rowList.ascent / 2 + 1,
        item.metrics.width,
        rowList.height + rowList.ascent
      )
      // ctx.fillRect(
      //   renderWidth,
      //   renderHeight - rowList.height,
      //   item.metrics.width,
      //   rowList.height
      // )
    }

    // 绘制鼠标按下移动选区
    // if (selectionELidArr.includes(item.id)) {
    //   ctx.beginPath()
    //   ctx.fillStyle = 'rgba(0, 217, 255, 0.5)'
    //   ctx.fillRect(
    //     renderWidth,
    //     renderHeight - rowList.height - rowList.ascent / 2,
    //     item.metrics.width,
    //     rowList.height + rowList.ascent
    //   )
    // }

    ctx.font = item.style
    ctx.fillStyle = item.color || defaultFontColor
    ctx.textBaseline = 'bottom'
    // 使用缓存的文本度量
    const textKey = `${item.value}-${item.style}-${item.color}`
    if (!this.textMetricsCache[textKey]) {
      this.textMetricsCache[textKey] = ctx.measureText(item.value)
    }
    const metrics = this.textMetricsCache[textKey]

    // 判断当前的文本信息是上标还是小标
    // 如果是上标或下标，位置以前一个文本信息的高度来控制位置， 如果前一个文本不存在，则以下一个文本信息为准
    if (item.sub || item.super) {
      let j: number = index + (index > 0 ? -1 : 1),
        prevValue: any = rowList.elementList[j]
      // 下标
      if (item.sub) {
        ctx.fillText(item.value, renderWidth, renderHeight - prevValue.metrics.height / 2)
      }
      // 上标
      if (item.super) {
        ctx.fillText(item.value, renderWidth, renderHeight + prevValue.metrics.height / 2)
      }
    } else if (item.value == WRAP) {
      ctx.font = '16px SimSun'
      ctx.fillStyle = '#aeaeae'
      ctx.fillText('↵', renderWidth, renderHeight)
    } else {
      ctx.fillText(item.value, renderWidth, renderHeight)
    }

    // 渲染下划线 或者 渲染删除线
    if (item.underLine || item.lineThrough) {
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
        ctx.lineTo(Math.floor(renderWidth + metrics.width), Math.floor(renderHeight))
      }
      // 渲染删除线
      if (item.lineThrough) {
        ctx.moveTo(Math.floor(renderWidth - (!lineSkew ? 0 : 5)), Math.floor(renderHeight - rowList.height / 2))
        ctx.lineTo(Math.floor(renderWidth + metrics.width), Math.floor(renderHeight - rowList.height / 2))
      }

      lineSkew = true
      ctx.translate(-0.5, -0.5)
      ctx.stroke()
    }
    ctx.restore()
    return lineSkew
  }
}
