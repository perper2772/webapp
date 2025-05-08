/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-19 09:59:09
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-28 16:45:17
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\Keydown.ts
 * @Description: 按键监听
 */
import Editor from '../Editor'
import { isApple } from '../../dataset/constant/Ua'
import { EventType } from '../../dataset/enum/EventType'
import { debounceFn } from '../../utils'
import { Clipboard } from '../../core/clipboard/Clipboard'
// 按键监听
export class Keydown {
  private editor: Editor
  private clipboard: Clipboard
  private pageContainer: HTMLElement
  private getContainerParentNodeRolling: HTMLElement //滚动节点
  constructor(editor: Editor) {
    this.editor = editor
    this.pageContainer = editor.getContainerParentNode()
    this.getContainerParentNodeRolling = editor.getContainerParentNodeRolling()
    this.clipboard = new Clipboard(this.editor) // 剪切板
  }
  /**
   * 注册事件监听器。
   *
   * 当鼠标移入 pageContainer 时，绑定 addEvent 方法到 mouseenter 事件；
   * 当鼠标移开 pageContainer 时，绑定 removeEvent 方法到 mouseleave 事件。
   */
  public register() {
    // this.pageContainer.addEventListener('mouseenter', this.addEvent.bind(this)) // 鼠标移入
    // this.pageContainer.addEventListener('mouseleave', this.removeEvent.bind(this)) // 鼠标移开
    this.getContainerParentNodeRolling.addEventListener('mouseenter', this.addEventRolling.bind(this)) // 鼠标移入
    this.getContainerParentNodeRolling.addEventListener('mouseleave', this.removeEventRolling.bind(this)) // 鼠标移开
    this.getContainerParentNodeRolling.addEventListener('scroll', this.setscroll.bind(this)) // 鼠标移开
  }
  /**
   * 判断事件是否为修饰键事件
   *
   * @param evt 事件对象，可以是键盘事件（KeyboardEvent）或鼠标事件（MouseEvent）
   * @returns 如果是苹果设备上的事件，则返回事件对象的 meta 键状态；否则返回事件对象的 ctrl 键状态
   */
  public isMod(evt: KeyboardEvent | MouseEvent) {
    return isApple ? evt.metaKey : evt.ctrlKey
  }
  /**
   * 键盘事件处理函数
   *
   * @param evt 键盘事件对象
   */
  public _keydown(evt: KeyboardEvent) {
    // 键盘事件逻辑分发
    if (evt.key === EventType.BACK_SPACE) {
      // 向前删除
      this.editor.getDeleteData().deleteOldData(EventType.BACK_SPACE)
    } else if (evt.key === EventType.DELETE) {
      // 向后删除
      this.editor.getDeleteData().deleteOldData(EventType.DELETE)
    } else if (evt.key === 'Enter') {
      //回车
      this.editor.getInsertNewData().insertAfterData([{ value: '\n' }], EventType.ENTER)
      console.log('点击了Enter键', evt)
    } else if (evt.key === 'ArrowLeft') {
      //左方向键
      console.log('点击了左方向键', evt)
      this.editor.getCanvasData()
    } else if (evt.key === 'ArrowRight') {
      //右方向键
      console.log('点击了右方向键', evt)
    } else if (evt.key === 'ArrowUp' || evt.key === 'ArrowDown') {
      //上方向键 下方向键
      console.log('点击了上方向键', evt)
    } else if (this.isMod(evt) && evt.key === 'z') {
      //撤销 ctrl + z
      console.log('点击了撤销键', evt)
    } else if (this.isMod(evt) && evt.key === 'y') {
      //重做 ctrl + y
      console.log('点击了重做键', evt)
    } else if (this.isMod(evt) && evt.key === 'c') {
      //复制 ctrl + c
      evt.preventDefault()
      this.clipboard.copy()
    } else if (this.isMod(evt) && evt.key === 'v') {
      //粘贴 ctrl + v
      evt.preventDefault()
    } else if (this.isMod(evt) && evt.key === 'x') {
      //剪切 ctrl + x
      evt.preventDefault()
      this.clipboard.shear()
    } else if (this.isMod(evt) && evt.key === 'a') {
      //全选 ctrl + a
      evt.preventDefault() // 阻止默认行为
      this.editor.setSelectionELidArr('all')
      this.editor.render()
    } else if (this.isMod(evt) && evt.key === 's') {
      //保存 ctrl + s
      evt.preventDefault()
      console.log('点击了保存键', evt)
    } else if (evt.key === 'Escape') {
      //阻止浏览器默认行为
      evt.preventDefault()
      // 取消选中
      console.log('点击了取消选中键', evt)
    } else if (evt.key === 'Tab') {
      //制表符
      console.log('点击了制表11111111111符', evt)
    }
  }

  //鼠标移入 滚轮监听
  public addEvent() {
    // 绑定键盘事件
    document.onkeydown = debounceFn(this._keydown.bind(this), 0)
  }
  //鼠标移开 滚轮销毁
  public removeEvent() {
    //销毁键盘
    document.onkeydown = null
    document.removeEventListener('keydown', this._keydown)
  }
  //滚动节点鼠标移入 滚轮监听
  public addEventRolling(evt: MouseEvent) {
    //监听滚轮
    document.addEventListener('wheel', this.setPageScale, { passive: false })
  }
  //滚动节点鼠标移开 滚轮销毁
  public removeEventRolling(evt: MouseEvent) {
    //销毁滚轮
    document.removeEventListener('wheel', this.setPageScale)
  }
  //滚动条监听
  public setscroll = (evt: Event) => {
    //获取滚动条当前的位置
    // 确保 evt.target 是 HTMLElement 类型
    const target = evt.target as HTMLElement
    if (!target) return
    let scrollTop = target.scrollTop,
      clientHeight = target.clientHeight //滚动条总高度
    this.editor.getDrawCoordX(scrollTop, clientHeight)
    //

    //怎么知道滚动条在最底部
    // if (clientHeight >= target.scrollHeight) {
    //   // 滚动条在最底部
    // } else {

    //   console.log('可视化位置', clientHeight)
    // }
  }
  // Ctrl+鼠标滚轮滑动
  public setPageScale = (evt: WheelEvent) => {
    if (evt.ctrlKey) {
      //ctrl+滚轮
      evt.preventDefault() // 阻止滚轮默认行为
    } else {
    }
  }
}
