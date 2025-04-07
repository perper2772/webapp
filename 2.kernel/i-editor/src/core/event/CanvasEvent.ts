/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:01:51
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-07 11:30:10
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\CanvasEvent.ts
 * @Description: Canvas画布事件监听器
 */
import { mousemove } from './incident/mousemove'
import { click } from './incident/click'
import { dblclick } from './incident/dblclick'
import { mousedown } from './incident/mousedown'
import { mouseleave } from './incident/mouseleave'
import { contextmenu } from './incident/contextmenu'
import { mouseup } from './incident/mouseup'
import { input } from './incident/input'

import Editor from '../Editor'

// 画布事件监听器
export class CanvasEvent {
  private pageContainer: HTMLElement
  private getContainerParentNodeRolling: HTMLElement
  private isMouseDownState: boolean // 鼠标是否按下
  private selectTableLine: any // 是否选择表格行列
  private isCompositing: boolean // 是否正在输入拼音
  private editor: Editor
  private longPressTimeout: number | null = null // 用于存储长按定时器
  constructor(editor: Editor) {
    this.editor = editor
    this.pageContainer = editor.getContainer()
    this.getContainerParentNodeRolling = editor.getContainerParentNodeRolling()
    this.isMouseDownState = false
    this.selectTableLine = {}
    this.isCompositing = false
  }
  /**
   * 注册页面容器上的各种事件监听器。
   *
   * 为页面容器添加点击、鼠标移动、双击、鼠标按下、鼠标移开、鼠标移入和右键点击事件的监听器。
   */
  public register() {
    this.pageContainer.addEventListener('click', this.click.bind(this)) // 点击事件
    this.pageContainer.addEventListener('mousemove', this.mousemove.bind(this)) // 鼠标移动事件
    this.getContainerParentNodeRolling.addEventListener('mousemove', this.ParentNodemousemove.bind(this)) // 鼠标移动事件
    this.pageContainer.addEventListener('dblclick', this.dblclick.bind(this)) // 双击事件
    this.pageContainer.addEventListener('mousedown', this.mousedown.bind(this)) // 鼠标按下
    this.pageContainer.addEventListener('mouseenter', this.mouseenter.bind(this)) // 鼠标移入
    this.pageContainer.addEventListener('mouseleave', this.mouseleave.bind(this)) // 鼠标移开
    this.pageContainer.addEventListener('contextmenu', this.contextmenu.bind(this)) // 右键点击
    this.pageContainer.addEventListener('mouseup', this.mouseup.bind(this)) // 右键点击

    // this.addEvent() //
  }

  public getEditor(): Editor {
    return this.editor
  }
  // 鼠标是否被按下
  public getMouseDownState(): boolean {
    return this.isMouseDownState
  }
  // 选择表格行列状态
  public getSelectTableLine(): any {
    return this.selectTableLine
  }
  public setMouseDownState(val: boolean) {
    this.isMouseDownState = val
  }
  //选择表格行列状态设置
  public setSelectTableLine(val: any) {
    this.selectTableLine = val
  }
  /**
   * 设置是否正在输入拼音
   */
  public setIsCompositing(val: boolean) {
    this.isCompositing = val
  }

  /**
   * 返回是否正在输入拼音
   */
  public getIsCompositing(): boolean {
    return this.isCompositing
  }
  /**
   * 处理鼠标移动事件
   *
   * @param evt MouseEvent - 鼠标事件对象
   */
  public mousemove(evt: MouseEvent) {
    if (this.longPressTimeout !== null) return
    this.longPressTimeout = window.setTimeout(() => {
      mousemove(evt, this)
      this.longPressTimeout = null
    }, 50) // 长按时间阈值为500ms
  }
  //监听滚动元素上鼠标的坐标
  public ParentNodemousemove(evt: MouseEvent) {
    if (this.isMouseDownState) {
      //鼠标按下监听在最底部或者最顶部时滚动
      if (this.getContainerParentNodeRolling.scrollTop + this.getContainerParentNodeRolling.clientHeight < evt.layerY + 100) {
        this.getContainerParentNodeRolling.scrollBy(0, 30)
      } else if (
        this.getContainerParentNodeRolling.scrollTop != 0 &&
        evt.layerY < this.getContainerParentNodeRolling.scrollTop + 100
      ) {
        this.getContainerParentNodeRolling.scrollBy(0, -30)
      }
    }
  }
  /**
   * 处理鼠标点击事件的方法
   *
   * @param evt 鼠标事件对象
   */
  public click(evt: MouseEvent) {
    click(evt, this)
  }
  /**
   * 双击事件处理函数
   *
   * @param evt 鼠标事件对象
   */
  public dblclick(evt: MouseEvent) {
    dblclick(evt, this)
  }
  /**
   * 处理鼠标按下事件
   *
   * @param evt MouseEvent - 鼠标事件对象
   */
  public mousedown(evt: MouseEvent) {
    // this.isMouseDownState = true // 设置isMouseDownState为true，表示鼠标已按下
    mousedown(evt, this)
  }
  /**
   * 处理鼠标释放事件
   * @param evt 鼠标事件对象
   */
  public mouseup(evt: MouseEvent) {
    // evt.preventDefault()
    // evt.stopPropagation()
    if (this.getMouseDownState() && (this.getSelectTableLine().rowsIndex || this.getSelectTableLine().colsIndex)) {
      let container: HTMLElement = this.editor.getContainerParentNode(),
        editorTableLine: any = container.querySelector('.editor-table-line')
      editorTableLine.style.display = 'none'
      // this.getEditor()
      //   .getEditData()
      //   .tableLineDeal(loc, this.getSelectTableLine(), true)
      this.getEditor()
        .getEditData()
        .tableLineDeal(this.editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement), this.getSelectTableLine(), true)
    }
    this.isMouseDownState = false // 设置isMouseDownState为false，表示鼠标已经释放
    this.editor.setMouseDowanStartData({}) // 取消鼠标按下x，y轴的位置以及页码信息
    // 调用名为mouseup的函数处理进一步的逻辑
    mouseup(evt, this)
  }
  /**
   * 处理右键点击事件
   *
   * @param evt MouseEvent - 触发事件的鼠标事件对象
   */
  public contextmenu(evt: MouseEvent) {
    evt.preventDefault()
    contextmenu(evt, this)
  }
  /**
   * 鼠标移入事件处理函数
   *
   * @param evt MouseEvent 鼠标事件对象
   */
  public mouseenter(evt: MouseEvent) {
    console.log('鼠标移入', evt)
    this.editor.getKeydown().addEvent()
  }
  /**
   * 鼠标移出事件处理函数
   *
   * @param evt 鼠标事件对象
   */
  public mouseleave(evt: MouseEvent) {
    // 如果正在输入拼音，忽略mouseleave
    // 获取鼠标相对于页面的坐标
    const { clientX, clientY } = evt
    // 获取目标元素的位置和尺寸
    const rect = this.pageContainer.getBoundingClientRect()
    // 判断鼠标是否仍在目标元素范围内
    if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
      console.log('鼠标仍在目标范围内，忽略mouseleave')
      return // 忽略事件
    }
    console.log('鼠标移出', evt, this.pageContainer)
    this.editor.getKeydown().removeEvent()
    mouseleave(evt, this)
  }

  public input(data: string) {
    input(data, this)
  }
}
