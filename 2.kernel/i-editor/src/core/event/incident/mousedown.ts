/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:39:07
 * @LastEditors: actor
 * @LastEditTime: 2025-06-05 19:38:35
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\event\incident\mousedown.ts
 * @Description: 鼠标按下事件，用于鼠标按下时触发
 */
import { CanvasEvent } from '../CanvasEvent'
import { EditType, EventType } from '../../../dataset/enum/EventType'
import { ElementType } from '../../../dataset/enum/ElementType'
import { sideConfigFormUp } from '../../../core/module/popup'
import { ICursorElement } from '../../../interface/IElementList'
import { EditorZone } from '../../../dataset/enum/Editor'
import { createApp, h, Component, VNode } from 'vue'
import ImgResize from '../../../components/ImgResize.vue'

/**
 * 处理鼠标按下事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function mousedown(evt: MouseEvent, host: CanvasEvent) {
  if (evt.button === 0) {
    console.log('鼠标左键按下', host)
    let editor: any = (host as any).editor,
      container: HTMLDivElement = editor.getContainerParentNode(),
      { scale } = editor.getSize().getScaleEditorOption(),
      zone: string = editor.getEditorZone(),
      { minTopBottomMargin, headerHeight, bodyHeight, footerHeight } = editor.getPosition().startPosition(),
      editorCursor: any = container.querySelector('.editor-cursor'),
      loc: any = editor.getPosition().toCanvas(evt, evt.target as HTMLCanvasElement),
      page: number = Number((evt.target as HTMLCanvasElement).getAttribute('page') as string),
      selectTableLine: any = host.getSelectTableLine(),
      curLoc: any

    // 判断点击鼠标前是否存在选区，存在选区，清除选区
    if (editor.getSelectionELidArr().length > 0 || Object.keys(editor.getTableSelection()).length > 0) {
      let selectionELidArr: string[] | EditType.SELECT_ALL = editor.getSelectionELidArr()
      editor.setSelectionELidArr([])
      editor.setTableSelection({})
      if (selectionELidArr === EditType.SELECT_ALL) {
        editor.setPageNo(0)
      }
      // 开始渲染
      editor.render({
        isSetCursor: true,
        isDrawSelection: true,
      })
    }

    // 判断鼠标按下的位置，是不是属于当前可编辑的区域
    if (
      (zone == EditorZone.BODY &&
        (loc.y <= (minTopBottomMargin + headerHeight) * scale! ||
          loc.y > (minTopBottomMargin + headerHeight + bodyHeight) * scale!)) ||
      (zone == EditorZone.HEADER && (loc.y > (minTopBottomMargin + headerHeight) * scale! || loc.y <= 0)) ||
      (zone == EditorZone.FOOTER &&
        (loc.y < (minTopBottomMargin + headerHeight + bodyHeight) * scale! ||
          loc.y >= (minTopBottomMargin + headerHeight + bodyHeight + footerHeight) * scale!))
    ) {
      return
    }

    // 设置鼠标被按下的状态
    host.setMouseDownState(true)

    // 如果当前按下的是移动表格线来改变列宽， 鼠标不需要根据点击的位置来定位元素
    if (selectTableLine.rowsIndex! >= 0 || selectTableLine.colsIndex! >= 0) {
      return
    }

    // 设置鼠标按下x，y轴的位置以及页码信息
    editor.setMouseDowanStartData({ loc, page })

    // 设置页码
    editor.setPageNo(page)

    // 获取当前页码的鼠标的位置
    curLoc = editor.getCursor().getCursorPosition({ x: loc.x, y: loc.y, evtType: EventType.MOUSE_DOWN })
    console.log('curLoc', curLoc)
    if (!!editorCursor && !!curLoc && Object.keys(curLoc).length > 0) {
      editorCursor.style.display = 'block'
      editorCursor.style.top = curLoc.y + 'px'
      editorCursor.style.left = curLoc.x + 'px'
      editorCursor.style.height = curLoc.h + 'px'

      // 通过textarea输入框来聚焦
      setTimeout(() => {
        editor.getCursor().getTextareaFocus(curLoc.x, curLoc.y, curLoc.h)
      })
    } else {
      editorCursor.style.display = 'none'
    }

    let cursorElement: ICursorElement = editor.getCursorElement()
    // tableConfigAttr: any = editor.getCursorRecordData().tableConfigAttr

    if (
      cursorElement.inComponent ||
      (!!cursorElement.inheritedTableStyle && Object.keys(cursorElement.inheritedTableStyle).length)
    ) {
      let sideConfig: any = {}
      if (cursorElement.inComponent) {
        sideConfig = cursorElement.inheritedStyle
      }
      if (!!cursorElement.inheritedTableStyle && Object.keys(cursorElement.inheritedTableStyle).length) {
        sideConfig = cursorElement.inheritedTableStyle
      }
      //点击文本框
      sideConfigFormUp({
        modelValue: true,
        data: sideConfig,
      })
    } else {
      sideConfigFormUp({
        modelValue: false,
        data: {},
      })
    }

    // 获取光标相关数据
    const cursorRecordData = editor.getCursorRecordData()

    // 移除已存在的图片调整容器（避免重复）
    removeImageResize(container)

    // 判断当前元素是否为图片（有 url）
    if (cursorRecordData.currentElement?.url && cursorRecordData.currentElement?.eventAttr != ElementType.MENSTRUAL_HISTORY) {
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
        removeImageResize: removeImageResize,
      })

      // 创建并挂载容器
      const div = document.createElement('div')
      div.style.display = 'inline-block'
      div.id = 'img-resize-container'
      container.appendChild(div)
      app.mount(div)
    }
  } else if (evt.button === 1) {
    console.log('鼠标中键按下')
  }
}

/** * 移除图片调整组件
 * @param container 编辑器容器
 */
const removeImageResize = (container: HTMLDivElement) => {
  const existResizeContainer = container.querySelector('#img-resize-container') as HTMLDivElement | null
  if (existResizeContainer) {
    existResizeContainer.remove()
  }
}
