/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-18 15:53:40
 * @FilePath: \webapp\2.kernel\i-editor\src\core\Editor.ts
 * @Description: 构造编辑器
 */

import { IEditorConfig } from '../interface/IEditor'
import { IElement, IElementList } from '../interface/IElementList'
import { MarginLine } from './frame/MarginLine'
import { CanvasEvent } from './event/CanvasEvent'
import { Size } from './frame/Size'

export default class Editor {
  private container: HTMLElement
  private elementList: IElementList
  private editorOption: IEditorConfig
  private pageCanvasList: HTMLCanvasElement[]
  private ctxCanvasList: CanvasRenderingContext2D[]
  private size: Size
  private canvasEvent: CanvasEvent
  private marginLine: MarginLine

  constructor(container: HTMLElement, data: IEditorConfig) {
    this.container = container // 加载canvas画布的容器
    this.elementList = data.elementList! // 绘制的的节点数据
    this.editorOption = data.editorOption! // 所有canvas编辑器的配置项
    this.pageCanvasList = [] // 所有canvas画布元素列表
    this.ctxCanvasList = [] // canvas画布上下文对象列表

    this.size = new Size(this.editorOption) // 获取设置配置的所有大小对应的数值
    this.marginLine = new MarginLine(this) // 设置纸张边界的辅助线
    this.canvasEvent = new CanvasEvent(this) // 初始化canvas画布事件
    this.setEdtiorParentNodeStyle() // 设置canvas画布节点父级元素的样式
    this.createCanvas(0) // 创建第一个canvas画布

    this.canvasEvent.register() // 注册canvas画布事件

    // this.render({
    //   isInit: true,
    //   isSetCursor: false,
    //   isFirstRender: true
    // })
  }

  /**
   * 返出去编辑器的配置项
   */
  public getEditorOption(): IEditorConfig {
    return this.editorOption
  }

  /**
   * 返出去获取设置配置的所有大小对应的数值
   */
  public getSize(): Size {
    return this.size
  }
  public getContainer(): HTMLDivElement {
    return this.container?.parentNode as HTMLDivElement
  }
  /**
   * 返出去获取设置配置的所有大小对应的数值
   */
  public getPage(pageNo = -1): HTMLCanvasElement {
    return this.pageCanvasList[~pageNo ? pageNo : this.editorOption.pageNo!]
  }

  /**
   * 返出去canvas的宽度(主要针对连页的时候以及触发某一页的时候)
   */
  public getCanvasWidth(pageNo = -1): number {
    const page = this.getPage(pageNo)
    return page.width
  }

  /**
   * 返出去canvas的高度(主要针对连页的时候以及触发某一页的时候)
   */
  public getCanvasHeight(pageNo = -1): number {
    const page = this.getPage(pageNo)
    return page.height
  }

  /**
   * 返出去对应节点的样式字符串
   */
  public getFontStr(el: IElement): string {
    const { defaultFontSize, defaultFontFamily, scale } = this.editorOption,
      font: string = el.fontFamily || defaultFontFamily!,
      size: number = el.fontSize || defaultFontSize!
    return `${el.italic ? 'italic ' : ''}${el.bold ? 'bold ' : ''}${size * scale!}px ${font}`
  }

  /**
   * 初始化上下文配置
   */
  public initPageContext(ctx: CanvasRenderingContext2D) {
    const dpr = this.size.getPagePixelRatio()
    ctx.scale(dpr, dpr)
    // 重置以下属性是因部分浏览器(chrome)会应用css样式
    ctx.letterSpacing = '0px'
    ctx.wordSpacing = '0px'
    ctx.direction = 'ltr'
  }

  /**
   * 主体容器宽度需跟随纸张宽度
   */
  public setEdtiorParentNodeStyle = (): void => {
    let width: number = this.size.getWidth(),
      mainEdtiorContainer = this.container?.parentNode as HTMLDivElement
    mainEdtiorContainer!.style.position = 'relative'
    mainEdtiorContainer!.style.width = `${width}px`
    mainEdtiorContainer!.style.margin = '0 auto'
  }

  /**
   * 创建cnavas画布
   */
  public createCanvas(pageNo: number) {
    const size: Size = this.size,
      width: number = size.getWidth(),
      height: number = size.getHeight(),
      pageGap: number = size.getPageGap(),
      canvas: HTMLCanvasElement = document.createElement('canvas')

    // 设置canvas相关属性
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    canvas.style.marginBottom = `${pageGap}px`
    canvas.style.backgroundColor = '#fff'
    canvas.style.cursor = 'text'
    canvas.style.display = 'block'
    canvas.setAttribute('page', String(pageNo))
    this.container!.appendChild(canvas)

    // 设置调整分辨率下canvas的宽度
    const dpr = size.getPagePixelRatio()
    canvas.width = width * dpr
    canvas.height = height * dpr

    // 初始化上下文配置
    const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!
    this.initPageContext(ctx)

    // 缓存上下文
    this.pageCanvasList!.push(canvas)
    this.ctxCanvasList!.push(ctx)

    // 设置纸张的边界辅助线
    // this.marginLine.setMarginLine(ctx, 0)
  }
}
