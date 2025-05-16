/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-16 14:45:38
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\draw\DrawSingleCheck.ts
 * @Description: 绘制单选复选框
 */
import Editor from '../Editor'
import { ElementType } from '../../dataset/enum/ElementType'
import { IElement } from '../../interface/IElementList'

export class DrawSingleCheck {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 渲染图片
   *
   * @param flag 绘制图片的信息
   * @param ctx 哪一个画布
   * @param renderWidth X轴的位置
   * @param renderHeight Y轴的位置
   * @param item 绘制的元素
   */
  public render(flag: any) {
    let { ctx, renderWidth, renderHeight, item } = flag
    if (item.type == ElementType.RADIO) {
      // 单选框绘制逻辑
      this.drawRadio(ctx, renderWidth, renderHeight, item)
    } else if (item.type == ElementType.CHECKBOX) {
      // 多选框绘制逻辑
      this.drawCheckBox(ctx, renderWidth, renderHeight, item)
    }
  }

  /**
   * 绘制单选框(含选中或未选中两种状态)
   *
   * @param ctx 画布上下文
   * @param x X轴位置
   * @param y Y轴位置
   * @param element 单选框元素信息
   */
  public drawRadio(ctx: CanvasRenderingContext2D, x: number, y: number, element: IElement) {
    console.log(3333333, element)
    let { defaultFontlineHeight, controlBackGroundColor } = this.editor.getSize().getScaleEditorOption(),
      whDiffNum: number = element.metrics?.width! - element.metrics?.height!,
      rectSize: number = defaultFontlineHeight! - 2, // 宽高度
      rectX: number = !!x ? x + (!!whDiffNum && whDiffNum > 0 ? whDiffNum : 0) : 0, //x坐标
      rectY: number = !!y ? y - rectSize - 2 : 0, //y坐标
      isSelect: boolean = !!element.isSelect, //是否被选中
      radius: number = rectSize / 2 // 半径

    ctx.save()
    ctx.beginPath()
    ctx.setLineDash([])
    ctx.fillStyle = controlBackGroundColor as string
    ctx.fillRect(x, y - element.metrics!.height!, element.metrics!.width!, element.metrics!.height!)
    // 绘制单选框圆圈
    ctx.translate(0.5, 0.5)
    // ctx.beginPath()
    ctx.arc(rectX + radius, rectY + radius, radius, 0, Math.PI * 2, false)
    ctx.lineWidth = isSelect ? 2 : 1
    ctx.strokeStyle = isSelect ? '#409eff' : '#000' // 如果选中，填充为蓝色，否则为黑色
    ctx.stroke()

    // 如果单选框被选中，绘制填充圆点
    if (isSelect) {
      ctx.beginPath()
      ctx.fillStyle = '#409eff'
      ctx.arc(rectX + radius, rectY + radius, radius * 0.5, 0, Math.PI * 2, false)
      ctx.fill()
    }
    ctx.font = element.style!
    ctx.fillStyle = '#000'
    ctx.fillText(element.value! as string, x + defaultFontlineHeight!, rectY + rectSize - 2)
    ctx.translate(-0.5, -0.5)
  }

  /**
   * 绘制复选框(含选中或未选中两种状态)
   *
   * @param ctx 画布上下文
   * @param x X轴位置
   * @param y Y轴位置
   * @param element 单选框元素信息
   */
  public drawCheckBox(ctx: CanvasRenderingContext2D, x: number, y: number, element: IElement) {
    let { defaultFontlineHeight, controlBackGroundColor } = this.editor.getSize().getScaleEditorOption(),
      whDiffNum: number = element.metrics?.width! - element.metrics?.height!,
      rectSize: number = defaultFontlineHeight! - 2, // 宽高度
      rectX: number = !!x ? x + (!!whDiffNum && whDiffNum > 0 ? whDiffNum : 0) : 0, //x坐标
      rectY: number = !!y ? y - rectSize - 2 : 0, //y坐标
      isSelect: boolean = !!element.isSelect //是否被选中
    ctx.save()
    ctx.beginPath()
    ctx.setLineDash([])
    ctx.fillStyle = controlBackGroundColor as string
    ctx.fillRect(x, y - element.metrics!.height!, element.metrics!.width!, element.metrics!.height!)
    // 绘制矩形边框
    ctx.translate(0.5, 0.5)
    ctx.strokeStyle = isSelect ? '#409eff' : '#000'
    ctx.lineWidth = 1
    ctx.strokeRect(rectX, rectY, rectSize, rectSize)
    // 被选中的状态
    if (isSelect) {
      // 绘制矩形填充
      ctx.fillStyle = '#409eff'
      ctx.fillRect(rectX, rectY, rectSize, rectSize)
      // 绘制对勾符号
      ctx.lineWidth = 2
      ctx.strokeStyle = '#fff'
      ctx.beginPath()
      ctx.moveTo(rectX + 1, rectY + rectSize / 2) // 对勾起始点
      ctx.lineTo(rectX + (rectSize / 5) * 2, rectY + rectSize - 3) // 对勾第一段线条终点
      ctx.lineTo(rectX + rectSize - 1, rectY + 3) // 对勾第二段线条终点并回到起始点形成对勾形状
      //  ctx.closePath(); // 闭合路径，不是必须的但可以确保线条闭合
      ctx.stroke() // 绘制对勾线条
    }
    ctx.font = element.style!
    ctx.fillStyle = '#000'
    ctx.fillText(element.value! as string, x + defaultFontlineHeight!, rectY + rectSize - 2)
    ctx.translate(-0.5, -0.5)
  }
}
