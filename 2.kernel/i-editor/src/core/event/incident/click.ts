/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 10:34:53
 * @LastEditors: actor
 * @LastEditTime: 2025-05-23 14:15:13
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\event\incident\click.ts
 * @Description: 点击事件
 */
import { CanvasEvent } from '../CanvasEvent'
import { createApp, h, Component, VNode } from 'vue'
import ImgResize from '../../../components/ImgResize.vue'

/**
 * 处理点击事件
 *
 * @param evt MouseEvent - 鼠标事件对象
 * @param host CanvasEvent - 画布事件对象
 *
 * @description
 * 点击事件处理函数。
 *
 * 1. 当点击画布时，清除原光标位置，在点击处显示新的光标位置（计算当前是否有文字，并在文字后面显示光标）。
 * 2. 当点击文字时，光标位置显示在文字上。
 */
// 点击事件
export function click(evt: MouseEvent, host: CanvasEvent): void {
  const editor: any = (host as any).editor

  // 获取光标相关数据
  const cursorRecordData = editor.getCursorRecordData()

  // 移除已存在的图片调整容器（避免重复）
  const parentNode = editor.getContainerParentNode()
  const existResizeContainer = parentNode.querySelector('#img-resize-container') as HTMLDivElement | null
  if (existResizeContainer) {
    existResizeContainer.remove()
  }

  // 判断当前元素是否为图片（有 url）
  if (cursorRecordData.currentElement?.url) {
    // 计算图片调整组件的定位
    let top = 0
    let left = cursorRecordData.x

    // 判断是否为同一元素，决定 top/left 的计算方式
    if (cursorRecordData.currentElement.id === cursorRecordData.nxetEl.id) {
      top = cursorRecordData.y - cursorRecordData.h - cursorRecordData.dataSetCurrent.ascent
    } else {
      top = cursorRecordData.y + cursorRecordData.dataSetCurrent.ascent / 2
      left = left - cursorRecordData.currentElement.width
    }

    // 创建 Vue 应用实例，传递图片及编辑器相关参数
    const app = createApp(ImgResize, {
      top: top,
      left: left,
      width: cursorRecordData.currentElement.width,
      height: cursorRecordData.currentElement.height,
      imgUrl: cursorRecordData.currentElement.url,
      editor: editor,
    })

    // 创建并挂载容器
    const div = document.createElement('div')
    div.style.display = 'inline-block'
    div.id = 'img-resize-container'
    parentNode.appendChild(div)
    app.mount(div)
  }
}
