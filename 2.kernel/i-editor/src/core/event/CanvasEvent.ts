/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:01:51
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-19 15:43:31
 * @FilePath: \webapp\2.kernel\i-editor\src\event\CanvasEvent.ts
 * @Description: Canvas画布事件监听器
 */
import { mousemove } from './incident/mousemove'
import { click } from './incident/click'
import { dblclick } from './incident/dblclick'
import { mousedown } from './incident/mousedown'
import { Keydown } from './incident/Keydown'

import Editor from '../Editor'

// 画布事件监听器
export class CanvasEvent {
  private pageContainer: HTMLDivElement
  //   private editor: Editor
  constructor(editor: Editor) {
    this.pageContainer = editor.getContainer()
  }
  // 注册事件
  public register() {
    this.pageContainer.addEventListener('click', this.click.bind(this)) // 点击事件
    this.pageContainer.addEventListener('mousemove', this.mousemove.bind(this)) // 鼠标移动事件
    this.pageContainer.addEventListener('dblclick', this.dblclick.bind(this)) // 双击事件
    this.pageContainer.addEventListener('mousedown', this.mousedown.bind(this)) // 鼠标按下
    this.pageContainer.addEventListener('mouseout', this.mouseout.bind(this)) // 鼠标移开
    this.pageContainer.addEventListener('mouseenter', this.mouseenter.bind(this)) // 鼠标移入
    // this.addEvent() //
  }
  // 鼠标移动
  private mousemove(evt: MouseEvent) {
    mousemove(evt, this)
  }
  // 点击
  private click(evt: MouseEvent) {
    click(evt, this)
  }
  // 双击
  private dblclick(evt: MouseEvent) {
    dblclick(evt, this)
  }
  // 鼠标按下
  private mousedown(evt: MouseEvent) {
    mousedown(evt, this)
  }
  // 鼠标移入
  private mouseenter(evt: MouseEvent) {
    console.log('鼠标移入')
  }
  // 鼠标移出
  private mouseout(evt: MouseEvent) {
    console.log('鼠标移出')
  }
}
