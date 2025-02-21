/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-02-21 17:05:30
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

export class DrawHeadFooter {
  private editor: Editor
  private tableDraw: TableDraw
  private drawImage: DrawImage
  private drawSeparator: DrawSeparator
  private drawText: DrawText
  private drawTextDropDown: DrawTextDropDown
  private drawSingleCheck: DrawSingleCheck

  constructor(editor: Editor) {
    ;(this.editor = editor), (this.tableDraw = new TableDraw(this.editor)) // 绘制表格
    this.drawImage = new DrawImage() // 绘制图片
    this.drawSeparator = new DrawSeparator() // 绘制分割线
    this.drawSingleCheck = new DrawSingleCheck() // 绘制单选复选
    this.drawText = new DrawText(this.editor) // 绘制文字信息
    this.drawTextDropDown = new DrawTextDropDown(this.editor) // 绘制文字信息
  }

  /**
   * @param payload 绘制的数据
   * @param ctx 那个画布
   * @param renderHeight 绘制Y轴元素的位置
   * @param rowList 绘制每一行的数据
   * @param startPosition 初始化对应页眉，正文，页脚相关的位置信息
   * @param zone 那个区域
   */
  public render() {}
}
