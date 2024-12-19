/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-19 09:59:09
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-19 15:30:45
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\keydown.ts
 * @Description: 按键监听
 */
import Editor from '../../Editor'
import { isApple } from '../../../dataset/constant/Ua'
// 按键监听
export class Keydown {
  private editor: Editor
  private pageContainer: HTMLDivElement
  constructor(editor: Editor) {
    this.editor = editor
    this.pageContainer = editor.getContainer()
  }
  // 注册事件
  public register() {
    this.pageContainer.addEventListener('mouseenter', this.addEvent.bind(this)) // 鼠标移入
    this.pageContainer.addEventListener('mouseout', this.removeEvent.bind(this)) // 鼠标移开
  }
  // 判断是否是苹果系统
  private isMod(evt: KeyboardEvent | MouseEvent) {
    return isApple ? evt.metaKey : evt.ctrlKey
  }
  // 键盘事件
  private _keydown(evt: KeyboardEvent) {
    // 键盘事件逻辑分发
    if (evt.key === 'Backspace') {
      //退格键
      console.log('回车', evt)
    } else if (evt.key === 'Delete') {
      //删除
      console.log('点击了Delete键', evt)
    } else if (evt.key === 'Enter') {
      //回车
      console.log('点击了Enter键', evt)
    } else if (evt.key === 'ArrowLeft') {
      //左方向键
      console.log('点击了左方向键', evt)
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
      console.log('点击了复制键', evt)
    } else if (this.isMod(evt) && evt.key === 'x') {
      //剪切 ctrl + x
      console.log('点击了剪切键', evt)
    } else if (this.isMod(evt) && evt.key === 'a') {
      //全选 ctrl + a
      console.log('点击了全选键', evt)
      evt.preventDefault() // 阻止默认行为
    } else if (this.isMod(evt) && evt.key === 's') {
      //保存 ctrl + s
      console.log('点击了保存键', evt)
    } else if (evt.key === 'Escape') {
      // 取消选中
      console.log('点击了取消选中键', evt)
    } else if (evt.key === 'Tab') {
      //制表符
      console.log('点击了制表符', evt)
    }
  }

  //鼠标移入 滚轮监听
  private addEvent(evt: MouseEvent) {
    //监听滚轮
    document.addEventListener('wheel', this.setPageScale, { passive: false })
    //键盘监听
    document.addEventListener('keydown', this._keydown.bind(this))
  }
  //鼠标移开 滚轮销毁
  private removeEvent(evt: MouseEvent) {
    //销毁滚轮
    document.removeEventListener('wheel', this.setPageScale)
    //销毁键盘
    document.removeEventListener('keydown', this._keydown)
  }
  // Ctrl+鼠标滚轮滑动
  private setPageScale = (evt: WheelEvent) => {
    console.log('滚轮事件')
    if (!evt.ctrlKey) return
    evt.preventDefault() // 阻止滚轮默认行为
  }
}
