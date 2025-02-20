/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-02-20 15:34:21
 * @FilePath: \webapp\2.kernel\i-editor\src\core\Editor.ts
 * @Description: 构造编辑器以及绘制canvas
 */
import { IEditorConfig, IEditorOption } from '../interface/IEditor'
import { IElement, IElementList, IRowList } from '../interface/IElementList'
import { IDrawOption } from '../interface/IDraw'
import { MarginLine } from './frame/MarginLine'
import { PageNumber } from './frame/PageNumber'
import { CanvasEvent } from './event/CanvasEvent'
import { Keydown } from './event/Keydown'
import { Size } from './frame/Size'
import { Position } from './position/Position'
import { Cursor } from './cursor/Cursor'
import { ComputeElment } from './frame/ComputeElment'
import { ComputeRowList } from './frame/ComputeRowList'
import { ComputePageElmentList } from './frame/ComputePageElmentList'
import { ConvertToCanvasData } from './convert/ConvertToCanvasData'
import { FindBoundaryAttr } from './range/FindBoundaryAttr'
import { InsertNewData } from './update/InsertNewData'
import { DeleteData } from './update/DeleteData'
import { EditData } from './update/EditData'
import { Mask } from './mask/Mask'
import { Draw } from './draw/Draw'
import { EditorZone } from '../dataset/enum/Editor'
import { IPosition } from '../interface/IPosition'

export default class Editor {
  private initialData: any
  private container: HTMLElement
  private editorZone: string
  private elementList: IElementList
  private editorOption: IEditorOption
  private pageCanvasList: HTMLCanvasElement | null
  private ctxCanvasList: CanvasRenderingContext2D | null
  private cursorElement: IElement[]
  private pageElmentListLastTime: IRowList[][]
  private size: Size
  private marginLine: MarginLine
  private pageNumber: PageNumber
  private mask: Mask
  private computeElment: ComputeElment
  private computedRowList: ComputeRowList
  private position: Position
  private cursor: Cursor
  private computePageElmentList: ComputePageElmentList
  private pageNo: number
  private findBoundaryAttr: FindBoundaryAttr
  private insertNewData: InsertNewData
  private deleteData: DeleteData
  private editData: EditData
  private draw: Draw
  private keydown: Keydown
  private canvasEvent: CanvasEvent

  /**
   * 构造创建编辑器
   * */
  constructor(container: HTMLElement, data: IEditorConfig, initialData: any) {
    /**
     * @param  container 编辑器渲染加载的节点
     * @param  data 编辑器绘制的数据以及配置(存在多文书的情况，已合并处理的数据)
     * @param  initialData 编辑器绘制的数据以及配置(存在多文书的情况，未合并处理的的初始数据)
     */

    /**
     * 注意：在注册属性和事件的时候，一定要注意使用的先后顺序！！！
     * */
    this.initialData = initialData
    this.container = container // 加载canvas画布的容器
    this.editorZone = EditorZone.BODY // 当前可操作编辑的区域
    this.editorOption = data.editorOption! // 所有canvas编辑器的配置项
    this.pageCanvasList = null // 所有canvas画布元素列表
    this.ctxCanvasList = null // canvas画布上下文对象列表
    this.cursorElement = [] // 存放光标位置前后元素
    this.pageNo = 0 // 页码
    this.pageElmentListLastTime = []
    this.size = new Size(this) // 获取设置配置的所有大小对应的数值
    this.computeElment = new ComputeElment(this) // 计算测量的元素
    this.elementList = new ConvertToCanvasData(this).toCanvasData(data.elementList!) // 把传入的数据处理成绘图的数据格式
    this.computedRowList = new ComputeRowList(this) // 计算每一行的数据
    this.position = new Position(this) // 获取相关绘制的位置信息
    this.marginLine = new MarginLine(this) // 设置纸张边界的辅助线
    this.pageNumber = new PageNumber(this) // 设置页码
    this.mask = new Mask(this) // 设置不可编辑区域的遮罩层
    this.computePageElmentList = new ComputePageElmentList(this) // 计算正文中分页情况每一页的绘制数据
    this.findBoundaryAttr = new FindBoundaryAttr(this) // 返回需要继承的属性
    this.insertNewData = new InsertNewData(this) // 插入新的元素
    this.deleteData = new DeleteData(this) // 删除的元素
    this.editData = new EditData(this) // 插入编辑数据

    this.setEdtiorParentNodeStyle() // 设置canvas画布节点父级元素的样式
    this.createCanvas(0) // 创建第一个canvas画布

    this.draw = new Draw(this) // 绘制页面元素
    this.canvasEvent = new CanvasEvent(this) // 初始化canvas画布事件
    this.keydown = new Keydown(this) // 初始化keydown按键监听事件
    this.cursor = new Cursor(this, this.canvasEvent) // 光标位置以及事件
    this.canvasEvent.register() // 注册canvas画布事件
    this.keydown.register() // 注册键盘事件

    // 开始渲染
    this.render({
      isInit: true,
      isSetCursor: false,
      isComputeElment: true,
    })

    // 保存的数据格式
    // this.saveData = new ConvertToCanvasData(this).saveData()
  }

  /**
   * @param 获取当前编辑器所有的属性或者方法
   */
  /**
   * 返回编辑器未处理的原始数据
   */
  public getInitialData(): any {
    return this.initialData
  }
  /**
   * 返回容纳编辑器canvas节点
   */
  public getContainer(): HTMLElement {
    return this.container
  }
  /**
   * 返回容纳编辑器canvas节点的父级dom节点
   */
  public getContainerParentNode(): HTMLElement {
    return this.container?.parentNode as HTMLElement
  }
  /**
   * 返回当前可操作编辑的区域
   */
  public getEditorZone(): string {
    return this.editorZone
  }
  /**
   * 返回绘制元素信息
   */
  public getElementList(): IElementList {
    return this.elementList
  }
  /**
   * 返回编辑器的配置(初始为放大或者缩小的)
   */
  public getEditorOption(): IElementList {
    return this.editorOption
  }
  /**
   * 返回canvas页面列表
   * */
  public getPageCanvasList(): HTMLCanvasElement | null {
    return this.pageCanvasList
  }
  /**
   * 返回canvas的getContext('2d')列表
   * */
  public getCtxCanvasList(): CanvasRenderingContext2D | null {
    return this.ctxCanvasList
  }
  /**
   * 返回canvas的getContext('2d')列表
   * */
  public getCursorElement(): IElement[] | [] {
    return this.cursorElement
  }
  /**
   * 返回设置配置的所有大小对应的数值
   */
  public getSize(): Size {
    return this.size
  }
  /**
   * 返回纸张边界辅助线
   */
  public getMarginLine(): MarginLine {
    return this.marginLine
  }
  /**
   * 返回纸张边界辅助线
   */
  public getPageNumber(): PageNumber {
    return this.pageNumber
  }
  /**
   * 返回不可编辑的遮罩
   */
  public getMask(): Mask {
    return this.mask
  }
  /**
   * 返回计算好每行的数据
   */
  public getComputedRowList(): ComputeRowList {
    return this.computedRowList
  }
  /**
   * 返回计算好每行的数据
   */
  public getComputeElment(): ComputeElment {
    return this.computeElment
  }
  /**
   * 返回计算好每页的数据
   */
  public getComputePageElmentList(): ComputePageElmentList {
    return this.computePageElmentList
  }
  /**
   * 返回需要的属性
   */
  public getFindBoundaryAttr(): FindBoundaryAttr {
    return this.findBoundaryAttr
  }
  /**
   * 返回插入新元素方法
   */
  public getInsertNewData(): InsertNewData {
    return this.insertNewData
  }
  public getEditData(): EditData {
    return this.editData
  }
  /**
   * 返回撒谎才能胡旧元素方法
   */
  public getDeleteData(): DeleteData {
    return this.deleteData
  }
  /**
   * 返回计算的一些位置信息
   */
  public getPosition(): Position {
    return this.position
  }
  /**
   * 返回是否分页模式，还是连页模式
   */
  // public getIsPagingMode(): boolean {
  //   return this.editorOption.pageMode === PageMode.PAGING
  // }
  /**
   * 返回页码
   */
  public getPageNo(): number {
    return this.pageNo
  }
  /**
   * 返回当前哪一个canvas页面
   * @param pageNo 页码
   */
  public getPage(pageNo = -1): HTMLCanvasElement {
    return this.getPageCanvasList()[~pageNo ? pageNo : this.getEditorOption().pageNo!]
  }
  /**
   * 返回指定页canvas的宽度
   * @param pageNo 页码
   */
  public getCanvasWidth(pageNo = -1): number {
    const page = this.getPage(pageNo)
    return page.width
  }
  /**
   * 返回指定页canvas的高度
   * @param pageNo 页码
   */
  public getCanvasHeight(pageNo = -1): number {
    const page = this.getPage(pageNo)
    return page.height
  }
  /**
   *  返回canvas事件
   */
  public getCanvasEvent(): CanvasEvent {
    return this.canvasEvent
  }
  /**
   *  返回canvas键盘事件
   */
  public getKeydown(): Keydown {
    return this.keydown
  }
  /**
   * 返回光标的位置
   */
  public getCursor(): Cursor {
    return this.cursor
  }
  /**
   *  返回canvas保存的数据和配置
   */
  public getCanvasData(): any {
    return new ConvertToCanvasData(this).saveData()
  }
  /**
   * 返回对应节点的样式字符串
   * @param el 哪一个元素
   */
  public getFontStr(el: IElement): string {
    const { defaultFontSize, defaultFontFamily, scale } = this.size.getScaleEditorOption(),
      font: string = el.fontFamily || defaultFontFamily!,
      size: number = el.actualSize! * scale! || el.fontSize! * scale! || defaultFontSize!
    return `${el.italic ? 'italic ' : ''}${el.bold ? 'bold ' : ''}${size}px ${font}`
  }

  /**
   * @param 设置当前编辑器所有的属性或者方法
   */
  /**
   * 设置编辑器未处理的原始数据（修改后重新设置，便于保存）
   */
  public setInitialData(val: any) {
    this.initialData = val
  }
  /**
   * 设置鼠标光标前后的元素
   * */
  public setCursorElement(val: IElement[]) {
    this.cursorElement = val
  }
  /**
   * 设置当前操作编辑的区域
   */
  public setEditorZone(val: string) {
    this.editorZone = val
  }
  /**
   * 返回页码
   */
  public setPageNo(val: number) {
    this.pageNo = val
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
   * 初始化上下文配置
   * @param ctx 哪一个画布
   */
  public setInitPageContext(ctx: CanvasRenderingContext2D) {
    const dpr = this.size.getPagePixelRatio()
    ctx.scale(dpr, dpr)
    // 重置以下属性是因部分浏览器(chrome)会应用css样式
    ctx.letterSpacing = '0px'
    ctx.wordSpacing = '0px'
    ctx.direction = 'ltr'
  }

  /**
   * 创建cnavas画布
   * @param pageNo 页码
   */
  public createCanvas(pageNo: number) {
    const size: Size = this.size,
      width: number = size.getWidth(),
      height: number = size.getHeight(),
      pageGap: number = size.getScaleEditorOption().pageGap!,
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
    this.setInitPageContext(ctx)

    // 缓存上下文
    this.pageCanvasList = canvas
    this.ctxCanvasList = ctx
    // this.pageCanvasList!.push(canvas)
    // this.ctxCanvasList!.push(ctx)
  }

  /**
   * 清空画布内容
   * @param pageNo 页码
   * */
  // public clearPage(pageNo: number) {
  //   const ctx = this.ctxCanvasList[pageNo]
  //   const pageDom = this.pageCanvasList[pageNo]
  //   ctx.clearRect(0, 0, Math.max(pageDom.width, this.size.getWidth()), Math.max(pageDom.height, this.size.getHeight()))
  // }

  /**
   * 绘制元素
   */
  public drawPage() {
    let pageNo: number = 0, // 从第一页开始绘制
      ctx: CanvasRenderingContext2D = this.ctxCanvasList, // 当前绘制的canvas
      renderHeight: number = 0, // 开始绘制的高度位置
      elementList: IElementList = this.getElementList(), // 获取绘制的文本信息
      pageElmentList: IRowList[] = elementList.body!.rowList!, // 正文绘制的文本信息
      headerElement: IRowList[] = elementList.header!.rowList!, // 页眉绘制的文本信息
      footerElement: IRowList[] = elementList.footer!.rowList!, // 页脚绘制的文本信息
      startPosition: IPosition = this.position.startPosition() // 获取计算的起点位置

    console.log('开始绘制元素了', startPosition, pageElmentList)

    // // 判断是否有绘制的元素
    // if (!pageElmentList || pageElmentList.length <= 0) return

    // // 循环绘制每一页的数据（分页和连页都一样，在绘制之前已处理好了每页的数据）
    // pageElmentList.forEach((pageElement: IRowList[], index: number) => {
    //   if (!this.areArraysEqual(this.pageElmentListLastTime[index], pageElement)) {
    //     pageNo = index
    //     if (!this.pageCanvasList[pageNo!]) {
    //       this.createCanvas(pageNo!)
    //       renderHeight = 0
    //     }
    //     ctx = this.ctxCanvasList[pageNo!]

    //     // 清空画布内容
    //     this.clearPage(pageNo)

    //     // 绘制页面元素
    //     let params: any = { ctx, startPosition }
    //     // 循环三次是因为每一页分三部分：页眉，正文，页脚
    //     for (let n: number = 1; n <= 3; n++) {
    //       renderHeight = 0
    //       let zone: string = '',
    //         elementList: IRowList[] = []

    //       if (n === 1) {
    //         // 页眉
    //         zone = EditorZone.HEADER
    //         elementList = headerElement
    //       } else if (n === 2) {
    //         // 正文
    //         zone = EditorZone.BODY
    //         elementList = pageElement
    //       } else if (n === 3) {
    //         // 页脚
    //         zone = EditorZone.FOOTER
    //         elementList = footerElement
    //       }

    //       // 开始绘制
    //       for (let i: number = 0; i < elementList.length; i++) {
    //         let rowList: IRowList = elementList[i]

    //         // 当前行高度为0，代表是不占位置的换行符，则不进行绘制
    //         if (rowList.height! > 0) {
    //           // 当前行的信息自身占的高度 和 上升距离
    //           renderHeight += rowList.height! + rowList.ascent!
    //           this.draw.render({ ...params, renderHeight, rowList, zone })
    //         }
    //       }
    //     }
    //     // 绘制每一页边界辅助线
    //     this.marginLine.setMarginLine(ctx, pageNo)

    //     // 绘制页码
    //     this.pageNumber.setPageNumber(ctx, pageNo, pageElmentList.length)

    //     // 绘制不可编辑的遮罩层
    //     this.mask.setMask(ctx)
    //     //本页绘制完成，加载本页内容
    //   }
    // })
    // this.pageElmentListLastTime = pageElmentList
    // // 移除多余页面
    // let canvasPage: NodeListOf<HTMLCanvasElement> = this.getContainer().querySelectorAll('canvas')
    // for (let i: number = canvasPage.length - 1; i >= pageElmentList.length; i--) {
    //   canvasPage[i].remove()
    // }
  }

  /**
   * 创建cnavas画布
   */
  public render(payload?: IDrawOption) {
    let { header, body, footer } = this.elementList, // 渲染的文本信息
      {
        isSubmitHistory = true,
        isSetCursor = false,
        isComputeElment = false,
        isComputeRowAndPage = true,
        isLazy = false,
        isInit = false,
        isSourceHistory = false,
        isFirstRender = false,
        evtType,
      } = payload || {}, // 渲染的参数条件
      { curIndex } = payload || {},
      innerWidth: number = this.size.getInnerWidth() // 可以绘制文本信息的宽度
    // isPagingMode: boolean = this.getIsPagingMode() // 是否为分页模式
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
      evtType
      // isPagingMode
    )

    // 处理页眉，正文，页脚的数据
    if (isComputeElment || isComputeRowAndPage) {
      // 处理数据的时候两种情况:
      //   1、初始化的时候，页眉，正文，页脚的数据都需要处理计算
      //   2、页面操作，插入新的元素，只是更新处理计算当前编辑区域的数据
      //  注意: 只有初始化的时候，才全面测量文本信息， 操作，插入新的元素的时候只是测量新的元素
      let zone: string = this.getEditorZone()

      for (let key in this.elementList) {
        if (isInit || zone === key) {
          // 测量文本信息
          // if (isComputeElment) {
          //   this.elementList[key]!.elementList = this.getComputeElment().render(this.elementList[key].elementList)
          // }

          // 计算行数据; 每次再计算的时候， 先把之前计算的清空掉
          this.elementList[key].rowList = []
          if (key == EditorZone.BODY) this.elementList[key]!.pageElmentList = []

          if (isComputeRowAndPage) {
            console.log('-----------------行与页的计算')
            // 计算每一行的数据
            this.getComputedRowList().render({
              innerWidth,
              ...this.elementList[key],
            })

            // 计算每一页正文的绘制数据
            // if (key == EditorZone.BODY) {
            //   this.computePageElmentList.computedPageData()
            // }
          }
        }
      }
    }

    // 绘制元素
    this.drawPage()

    // 计算定位鼠标光标
    // if (!!isSetCursor) {
    //   this.getCursor().setCursor(this.getCursor().getCursorPosition({ evtType }))
    // }

    console.log('绘制的元素', this)
  }
  // 比较两个数组数据是否一致
  public areArraysEqual(arr1: IRowList[], arr2: IRowList[]) {
    return JSON.stringify(arr1) === JSON.stringify(arr2)
  }
}
