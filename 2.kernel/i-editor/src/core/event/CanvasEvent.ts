/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:01:51
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-18 17:06:00
 * @FilePath: \webapp\2.kernel\i-editor\src\event\CanvasEvent.ts
 * @Description: Canvas画布事件监听器
 */
import { mousemove } from './incident/mousemove'
import { click } from './incident/click'
import { dblclick } from './incident/dblclick'
import { mousedown } from './incident/mousedown'

import Editor from '../Editor'

// 画布事件监听器
export class CanvasEvent {
  private pageContainer: HTMLDivElement
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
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
    this.addEvent() // 移入后添加事件
  }

  private addEvent() {
    document.addEventListener('wheel', this.setPageScale, { passive: false })
  }
  public removeEvent() {
    document.removeEventListener('wheel', this.setPageScale)
  }
  // 鼠标移动
  public mousemove(evt: MouseEvent) {
    mousemove(evt, this)
  }
  // 点击
  public click(evt: MouseEvent) {
    click(evt, this)
  }
  // 双击
  public dblclick(evt: MouseEvent) {
    dblclick(evt, this)
  }
  // 鼠标按下
  public mousedown(evt: MouseEvent) {
    mousedown(evt, this)
  }
  // 鼠标移开
  public mouseout(evt: MouseEvent) {
    this.removeEvent() // 移开后移除事件
  }
  // 鼠标移入
  public mouseenter(evt: MouseEvent) {
    console.log('鼠标移入')
    this.addEvent() // 移入后添加事件
  }
  // Ctrl+鼠标滚轮滑动
  public setPageScale = (evt: WheelEvent) => {
    if (!evt.ctrlKey) return
    evt.preventDefault() // 阻止默认行为
    // const { scale } = this.options
    // if (evt.deltaY < 0) {
    //   // 放大
    //   const nextScale = scale * 10 + 1
    //   if (nextScale <= 30) {
    //     this.draw.setPageScale(nextScale / 10)
    //   }
    // } else {
    //   // 缩小
    //   const nextScale = scale * 10 - 1
    //   if (nextScale >= 5) {
    //     this.draw.setPageScale(nextScale / 10)
    //   }
    // }
  }
}
