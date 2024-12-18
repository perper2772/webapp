/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-18 18:27:48
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeRowList.ts
 * @Description: 计算文本信息每一行的数据
 */
import Editor from '../Editor'
import { Size } from './Size'
import { IEditorConfig } from '../../interface/IEditor'
import { IDrawOption, IComputeRowList } from '../../interface/IDraw'
import { IElement, IElementList, IBodyOption, IHeaderOption, IFooterOption, IMetrics } from '../../interface/IElementList'
import { PageMode, EditorZone } from '../../dataset/enum/Editor'

export class ComputeRowList {
  private editor: Editor
  private size: Size

  constructor(editor: Editor) {
    this.editor = editor
    this.size = editor.getSize()
  }

  /**
   * 计算每行的数据
   */
  public computedRowData(payload: IComputeRowList) {
    let { innerWidth, isPagingMode = false } = payload,
      editorOption: IEditorConfig = this.editor.getEditorOption(),
      { defaultFontlineSpace, defaultFontSize, scale } = editorOption,
      defaultFontlineHeight = this.size.getDefaultFontlineHeight(),
      zoneElements: IBodyOption | IHeaderOption | IFooterOption = {}, //  那个区域的文本信息
      zone: string = '' // 计算的是那个区域的文本信息(分为: 页眉，正文，页脚)

    // 判断传进来计算的是那个区域的文本信息
    if (!!payload.header && Object.keys(payload.header).length > 0) {
      zoneElements = payload.header
      zone = EditorZone.HEADER
    }
    if (!!payload.body && Object.keys(payload.body).length > 0) {
      zoneElements = payload.body
      zone = EditorZone.BODY
    }
    if (!!payload.footer && Object.keys(payload.footer).length > 0) {
      zoneElements = payload.footer
      zone = EditorZone.FOOTER
    }

    // 判断是否有需要计算的文本信息，没有则不再往下执行
    if (!zoneElements || Object.keys(zoneElements).length <= 0 || zoneElements.elementList!.length <= 0) return

    // 创建一个临时canvas用来测量文本宽高
    let canvas: HTMLCanvasElement = document.createElement('canvas'),
      ctx: CanvasRenderingContext2D = canvas.getContext('2d')!,
      elementList: IElement[] = zoneElements.elementList!

    // 循环文本信息进行计算处理
    for (let i: number = 0; i < elementList!.length; i++) {
      const element = elementList[i],
        rowMargin = defaultFontlineHeight * (element.lineSpace || defaultFontlineSpace!),
        metrics: IMetrics = {
          width: 0,
          height: 0,
          fontBoundingBoxAscent: 0,
          fontBoundingBoxDescent: 0,
          actualBoundingBoxAscent: 0,
          actualBoundingBoxDescent: 0,
          actualBoundingBoxLeft: 0,
          actualBoundingBoxRight: 0,
        }

      // 计算纯文本
      const fontSize: number = element.fontSize! || defaultFontSize!
    }
  }
}
