/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-19 15:43:47
 * @FilePath: \webapp\2.kernel\i-editor\src\core\Editor.ts
 * @Description: 构造编辑器以及绘制canvas
 */
import { IEditorConfig } from '../interface/IEditor'
import { IElement, IElementList } from '../interface/IElementList'
import { IDrawOption, IComputeRowList } from '../interface/IDraw'
import { MarginLine } from './frame/MarginLine'
import { CanvasEvent } from './event/CanvasEvent'
import { Keydown } from './event/incident/Keydown'
import { Size } from './frame/Size'
import { ComputeRowList } from './frame/ComputeRowList'
import { PageMode, EditorZone } from '../dataset/enum/Editor'

export default class Editor {
  private container: HTMLElement
  private elementList: IElementList
  private editorOption: IEditorConfig
  private pageCanvasList: HTMLCanvasElement[]
  private ctxCanvasList: CanvasRenderingContext2D[]
  private size: Size
  private canvasEvent: CanvasEvent
  private keydown: Keydown
  private marginLine: MarginLine
  private computedRowList: ComputeRowList

  constructor(container: HTMLElement, data: IEditorConfig) {
    this.container = container // 加载canvas画布的容器
    this.elementList = data.elementList! // 绘制的的节点数据
    this.editorOption = data.editorOption! // 所有canvas编辑器的配置项
    this.pageCanvasList = [] // 所有canvas画布元素列表
    this.ctxCanvasList = [] // canvas画布上下文对象列表

    this.size = new Size(this.editorOption) // 获取设置配置的所有大小对应的数值
    this.marginLine = new MarginLine(this) // 设置纸张边界的辅助线
    this.computedRowList = new ComputeRowList(this) // 计算每一行的数据

    this.setEdtiorParentNodeStyle() // 设置canvas画布节点父级元素的样式
    this.createCanvas(0) // 创建第一个canvas画布

    this.canvasEvent = new CanvasEvent(this) // 初始化canvas画布事件
    this.keydown = new Keydown(this) // 初始化keydown按键监听事件
    this.setEdtiorParentNodeStyle() // 设置canvas画布节点父级元素的样式
    this.createCanvas(0) // 创建第一个canvas画布

    this.canvasEvent.register() // 注册canvas画布事件
    this.keydown.register() // 注册键盘事件

    // this.render({
    //   isInit: true,
    //   isSetCursor: false,
    //   isFirstRender: true
    // })
    // 开始渲染
    this.render({
      isInit: true,
      isSetCursor: false,
      isFirstRender: true,
    })
  }

  /**
   * 返回编辑器的配置项
   */
  public getEditorOption(): IEditorConfig {
    return this.editorOption
  }

  /**
   * 返回获取设置配置的所有大小对应的数值
   */
  public getSize(): Size {
    return this.size
  }
  public getContainer(): HTMLDivElement {
    return this.container?.parentNode as HTMLDivElement
  }
  /**
   * 返回是否分页模式，还是连页模式
   */
  public getIsPagingMode(): boolean {
    return this.editorOption.pageMode === PageMode.PAGING
  }

  /**
   * 返回当前哪一个canvas页面
   */
  public getPage(pageNo = -1): HTMLCanvasElement {
    return this.pageCanvasList[~pageNo ? pageNo : this.editorOption.pageNo!]
  }

  /**
   * 返回canvas的宽度(主要针对连页的时候以及触发某一页的时候)
   */
  public getCanvasWidth(pageNo = -1): number {
    const page = this.getPage(pageNo)
    return page.width
  }

  /**
   * 返回canvas的高度(主要针对连页的时候以及触发某一页的时候)
   */
  public getCanvasHeight(pageNo = -1): number {
    const page = this.getPage(pageNo)
    return page.height
  }

  /**
   * 返回对应节点的样式字符串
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
  public setEdtiorParentNodeStyle() {
    let width: number = this.size.getWidth(),
      mainEdtiorContainer = this.container?.parentNode as HTMLDivElement
    mainEdtiorContainer!.style.position = 'relative'
    mainEdtiorContainer!.style.width = `${width}px`
    mainEdtiorContainer!.style.margin = '0 auto'
  }

  /**
   * 创建cnavas画布
   */
  public render(payload?: IDrawOption) {
    let { header, body, footer } = this.elementList, // 渲染的文本信息
      {
        isSubmitHistory = true,
        isSetCursor = true,
        isCompute = true,
        isLazy = true,
        isInit = false,
        isSourceHistory = false,
        isFirstRender = false,
      } = payload || {}, // 渲染的参数条件
      { curIndex } = payload || {},
      innerWidth: number = this.size.getInnerWidth(), // 可以绘制文本信息的宽度
      isPagingMode: boolean = this.getIsPagingMode() // 是否为分页模式
    console.log(
      header,
      body,
      footer,
      isSubmitHistory,
      isSetCursor,
      isLazy,
      isInit,
      isSourceHistory,
      isFirstRender,
      curIndex,
      innerWidth,
      isPagingMode
    )
    //  开始计算文本信息
    if (isCompute) {
      // 计算正文的文本信息
      this.computedRowList.computedRowData({
        isPagingMode,
        innerWidth,
        body,
      })
      // this.computeRowList.computedRowData({
      //   isPagingMode,
      //   innerWidth,
      //   body
      // })
    }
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
