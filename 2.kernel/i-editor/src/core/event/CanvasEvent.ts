/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:01:51
 * @LastEditors: actor
 * @LastEditTime: 2025-01-07 16:16:10
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\CanvasEvent.ts
 * @Description: Canvas画布事件监听器
 */
import { mousemove } from './incident/mousemove'
import { click } from './incident/click'
import { dblclick } from './incident/dblclick'
import { mousedown } from './incident/mousedown'
import { mouseout } from './incident/mouseout'
import { contextmenu } from './incident/contextmenu'
import { mouseup } from './incident/mouseup'

import Editor from '../Editor'

// 画布事件监听器
export class CanvasEvent {
  private pageContainer: HTMLDivElement
  private pressedState: boolean // 鼠标是否按下
  private editor: Editor
  constructor(editor: Editor) {
    this.pageContainer = editor.getContainer()
    this.editor = editor
    this.pressedState = false
  }
  /**
   * 注册页面容器上的各种事件监听器。
   *
   * 为页面容器添加点击、鼠标移动、双击、鼠标按下、鼠标移开、鼠标移入和右键点击事件的监听器。
   */
  public register() {
    this.pageContainer.addEventListener('click', this.click.bind(this)) // 点击事件
    this.pageContainer.addEventListener('mousemove', this.mousemove.bind(this)) // 鼠标移动事件
    this.pageContainer.addEventListener('mouseout', this.mouseout.bind(this)) // 鼠标移动事件
    this.pageContainer.addEventListener('dblclick', this.dblclick.bind(this)) // 双击事件
    this.pageContainer.addEventListener('mousedown', this.mousedown.bind(this)) // 鼠标按下
    this.pageContainer.addEventListener('mouseout', this.mouseout.bind(this)) // 鼠标移开
    this.pageContainer.addEventListener('mouseenter', this.mouseenter.bind(this)) // 鼠标移入
    this.pageContainer.addEventListener('contextmenu', this.contextmenu.bind(this)) // 右键点击
    this.pageContainer.addEventListener('mouseup', this.mouseup.bind(this)) // 右键点击

    // this.addEvent() //
  }
  public isPressed(): boolean {
    return this.pressedState
  }
  public getEditor(): Editor {
    return this.editor
  }
  /**
   * 处理鼠标移动事件
   *
   * @param evt MouseEvent - 鼠标事件对象
   */
  private mousemove(evt: MouseEvent) {
    mousemove(evt, this)
  }
  /**
   * 处理鼠标点击事件的方法
   *
   * @param evt 鼠标事件对象
   */
  private click(evt: MouseEvent) {
    click(evt, this)
  }
  /**
   * 双击事件处理函数
   *
   * @param evt 鼠标事件对象
   */
  private dblclick(evt: MouseEvent) {
    dblclick(evt, this)
  }
  /**
   * 处理鼠标按下事件
   *
   * @param evt MouseEvent - 鼠标事件对象
   */
  private mousedown(evt: MouseEvent) {
    this.pressedState = true // 设置pressedState为true，表示鼠标已按下
    mousedown(evt, this)
  }
  /**
   * 处理鼠标释放事件
   * @param evt 鼠标事件对象
   */
  private mouseup(evt: MouseEvent) {
    this.pressedState = false // 设置pressedState为false，表示鼠标已经释放
    // 调用名为mouseup的函数处理进一步的逻辑
    mouseup(evt, this)
  }
  /**
   * 处理右键点击事件
   *
   * @param evt MouseEvent - 触发事件的鼠标事件对象
   */
  private contextmenu(evt: MouseEvent) {
    evt.preventDefault()
    contextmenu(evt, this)
  }
  /**
   * 鼠标移入事件处理函数
   *
   * @param evt MouseEvent 鼠标事件对象
   */
  private mouseenter(evt: MouseEvent) {
    console.log('鼠标移入')
  }
  /**
   * 鼠标移出事件处理函数
   *
   * @param evt 鼠标事件对象
   */
  private mouseout(evt: MouseEvent) {
    console.log('鼠标移出')
    mouseout(evt, this)
  }
}
