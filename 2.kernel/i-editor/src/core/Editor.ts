/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-16 14:09:57
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\Editor.ts
 * @Description: 构造编辑器以及绘制canvas
 */
import { IEditorConfig, IEditorOption, IMouseDowanStartData, ICursorRecordData } from '../interface/IEditor'
import { IElement, IElementList, ICursorElement } from '../interface/IElementList'
import { IDrawOption } from '../interface/IDraw'
import { Md5 } from 'ts-md5'
import { Size } from './frame/Size'
import { ComputeElment } from './frame/ComputeElment'
import { ComputeRowList } from './frame/ComputeRowList'
import { Position } from './position/Position'
import { ComputePage } from './frame/ComputePage'
import { ComputeMouseSelection } from './frame/ComputeMouseSelection'
import { ComputeParagraphStartEndElement } from './frame/ComputeParagraphStartEndElement'
import { EditType, EventType } from '../dataset/enum/EventType'
import { DrawBody } from './draw/DrawBody'
import { DrawHeadFooter } from './draw/DrawHeadFooter'

import { Cursor } from './cursor/Cursor'
import { DeleteData } from './update/DeleteData'
import { InsertNewData } from './update/InsertNewData'
import { EditSetting } from './update/EditSetting'
import { EditData } from './update/EditData'
import { RightOperation } from './update/RightOperation'

import { ConvertToCanvasData } from './convert/ConvertToCanvasData'
import { CanvasEvent } from './event/CanvasEvent'
import { KeyboardTabArrow } from './event/KeyboardTabArrow'
import { Keydown } from './event/Keydown'
import { initializePage } from '../dataset/enum/Editor'
import { EditorZone } from '../dataset/enum/Editor'

export default class Editor {
  private initialData: any
  private initialSaveData: any
  private failToSaveTempIds: string[] | number[]
  private container: HTMLElement
  private editorZone: string
  private editorOption: IEditorOption
  // private pageCanvas: HTMLCanvasElement | null
  // private ctxCanvas: CanvasRenderingContext2D | null
  private pageCanvasList: HTMLCanvasElement[]
  private ctxCanvasList: CanvasRenderingContext2D[]
  private totalPageNumber: number
  private pageNo: number
  private size: Size
  private elementList: IElementList
  private computeElment: ComputeElment
  private computedRowList: ComputeRowList
  private position: Position
  private computePage: ComputePage
  private computeMouseSelection: ComputeMouseSelection
  private computeParagraphStartEndElement: ComputeParagraphStartEndElement
  private cursorRecordData: ICursorRecordData
  private cursorElement: ICursorElement
  private mouseDowanStartData: IMouseDowanStartData
  private selectionELidArr: string[] | EditType.SELECT_ALL
  private tableSelection: any //表格选区数据
  private drawOption: IDrawOption

  private drawBody: DrawBody
  private drawHeadFooter: DrawHeadFooter

  private cursor: Cursor
  private deleteData: DeleteData
  private insertNewData: InsertNewData
  private editSetting: EditSetting // 编辑操作设置
  private editData: EditData //编辑控件属性数据
  private rightOperation: RightOperation //右键菜单操作

  private keydown: Keydown
  private canvasEvent: CanvasEvent
  private keyboardTabArrow: KeyboardTabArrow
  private drawCoordX: number
  private pageUpdate: number

  /**
   * 构造创建编辑器
   * */
  constructor(container: HTMLElement, data: IEditorConfig, initialData: any) {
    /**
     * @param  container 编辑器渲染加载的节点
     * @param  data 编辑器绘制的数据以及配置
     * @param  initialData 初始数据
     */

    /**
     * 注意：在注册属性和事件的时候，一定要注意使用的先后顺序！！！
     * */
    this.initialData = initialData // 初始数据
    this.initialSaveData = {} // 初始化完成之后先获取一份保存的数据(用来和用户保存或者切换病历来判断文书有没有变化)
    this.failToSaveTempIds = [] // 初始化完成之后先获取一份保存的数据(用来和用户保存或者切换病历来判断文书有没有变化)
    this.container = container // 加载canvas画布的容器
    this.editorZone = EditorZone.BODY // 当前可操作编辑的区域
    this.editorOption = data.editorOption! // canvas编辑器的配置项
    this.pageCanvasList = [] // 所有canvas画布元素列表
    this.ctxCanvasList = [] // canvas画布上下文对象列表
    this.totalPageNumber = 0 // 总页数
    this.pageNo = 0 // 页码
    this.size = new Size(this) // 获取设置配置的所有大小对应的数值
    this.computeElment = new ComputeElment(this) // 计算测量的元素
    this.elementList = new ConvertToCanvasData(this).toCanvasData(data.elementList!) // 把传入的数据处理成绘图的数据格式
    this.computedRowList = new ComputeRowList(this) // 计算每一行的数据
    this.position = new Position(this) // 获取相关绘制的位置信息
    this.computePage = new ComputePage(this) // 计算有多少页
    this.computeMouseSelection = new ComputeMouseSelection(this) // 计算有多少页
    this.computeParagraphStartEndElement = new ComputeParagraphStartEndElement() // 段落首尾元素
    this.cursorRecordData = {} // 鼠标光标前后的元素
    this.cursorElement = {} // 鼠标元素继承信息
    this.mouseDowanStartData = {} // 鼠标按下x，y轴的位置以及页码信息
    this.selectionELidArr = [] // 鼠标选取元素的id
    this.tableSelection = {} // 表格选区数据
    this.drawOption = {} // 绘制的参数

    this.setEdtiorParentNodeStyle() // 设置canvas画布节点父级元素的样式

    this.drawBody = new DrawBody(this) // 绘制正文
    this.drawHeadFooter = new DrawHeadFooter(this) // 绘制页眉页脚

    this.canvasEvent = new CanvasEvent(this) // 初始化canvas画布事件
    this.keydown = new Keydown(this) // 初始化keydown按键监听事件
    this.keyboardTabArrow = new KeyboardTabArrow(this) // 键盘tab 和方向键操作
    this.cursor = new Cursor(this, this.canvasEvent) // 光标位置以及事件
    this.deleteData = new DeleteData(this) // 删除的元素
    this.insertNewData = new InsertNewData(this) // 插入新的元素
    this.editSetting = new EditSetting(this) // 编辑操作设置
    this.editData = new EditData(this) // 编辑控件属性数据
    this.rightOperation = new RightOperation(this) //右键菜单操作

    this.canvasEvent.register() // 注册canvas画布事件
    this.keydown.register() // 注册键盘事件
    this.drawCoordX = 0 // 绘制坐标
    this.pageUpdate = 0

    // 开始渲染
    this.render({
      isInit: true,
      isSetCursor: false,
      isComputeElment: true,
      loadPage: initializePage.initializePages, //初始化时加载
    })
  }

  /**
   * 返回画布的数据和配置
   * */
  // 初始数据
  public getInitialData(): any {
    return this.initialData
  }
  // 获取初始化完成的时候保存一份文书数据（用来比较后面文书有没有变化过）
  public getInitialSaveData(): any {
    return this.initialSaveData
  }
  // 获取保存失败的文书id数组
  public getFailToSaveTempIds(): any {
    return this.failToSaveTempIds
  }
  // 编辑器canvas容器节点
  public getContainer(): HTMLElement {
    return this.container
  }
  // 编辑器canvas节点的父级dom节点
  public getContainerParentNode(): HTMLElement {
    return this.container?.parentNode as HTMLElement
  }
  // 编辑器父级节点
  public getContainerParentNodeRolling() {
    return this.container?.parentNode?.parentNode as HTMLElement
  }
  // 编辑器的配置
  public getEditorOption(): IEditorOption {
    return this.editorOption
  }

  //更改编辑器的配置
  public setEditorOption(data: any): void {
    this.editorOption.currentPaper = { ...this.editorOption.currentPaper, ...data }

    this.setPageNo(0)
    // 开始渲染
    this.render({
      isInit: true,
      isSetCursor: false,
      isComputeElment: true,
      isUpdateCanvasAttr: true,
      loadPage: initializePage.initializePages, //初始化时加载
    })
  }

  // 在放大或者缩小下的相关编辑器的配置
  public getSize(): Size {
    return this.size
  }
  // canvas页面
  public getPageCanvas(): HTMLCanvasElement[] {
    return this.pageCanvasList
  }
  // canvas的getContext('2d')
  public getCtxCanvas(): CanvasRenderingContext2D[] {
    return this.ctxCanvasList
  }
  // 计算测量元素
  public getComputeElment(): ComputeElment {
    return this.computeElment
  }
  // 编辑器的绘制数据
  public getElementList(): IElementList {
    return this.elementList
  }
  // 计算每行的数据
  public getComputedRowList(): ComputeRowList {
    return this.computedRowList
  }
  // 计算每行的数据
  public getComputeMouseSelection(): ComputeMouseSelection {
    return this.computeMouseSelection
  }
  // 计算段落首尾元素，如果是选区，是计算整个选区的
  public getComputeParagraphStartEndElement(): ComputeParagraphStartEndElement {
    return this.computeParagraphStartEndElement
  }
  // 计算的一些位置信息
  public getPosition(): Position {
    return this.position
  }
  public getKeydown(): Keydown {
    return this.keydown
  }
  /**
   * 返回插入新元素方法
   */
  public getInsertNewData(): InsertNewData {
    return this.insertNewData
  }
  //右键菜单操作
  public getRightOperation(): RightOperation {
    return this.rightOperation
  }
  // 计算页
  public getComputePage(): ComputePage {
    return this.computePage
  }
  // 总页数
  public getTotalPageNumber(): number {
    return this.totalPageNumber
  }
  // 返回页码
  public getPageNo(): number {
    return this.pageNo
  }
  // canvas画布事件
  public getCanvasEvent() {
    return this.canvasEvent
  }
  // 获取编辑器的绘制数据的MD5加密值
  public getJsonEncryption() {
    const saveData = new ConvertToCanvasData(this).saveData()
    return Md5.hashStr(JSON.stringify(saveData.tmplData))
  }
  //绘制坐标更新
  public getDrawCoordX(drawCoordX: number, clientHeight: number) {
    const size: Size = this.getSize(),
      height: number = size.getHeight()
    //判断是否在画布底部
    if (this.drawCoordX + height * this.pageUpdate < drawCoordX + clientHeight) {
      this.drawCoordX = drawCoordX + clientHeight
      this.drawBody.render({
        rowList: this.elementList.body!.rowList,
        drawCoordX: this.drawCoordX,
        loadPage: initializePage.initializePages,
      })
    }
  }
  // 对应节点的样式字符串
  public getFontStr(el: IElement): string {
    const { defaultFontSize, defaultFontFamily } = this.size.getScaleEditorOption(),
      font: string = el.fontFamily || defaultFontFamily!,
      size: number = el.actualSize! || el.fontSize! || defaultFontSize!
    return `${el.italic ? 'italic ' : ''}${el.bold ? 'bold ' : ''}${size}px ${font}`
  }
  // 标的位置
  public getCursor(): Cursor {
    return this.cursor
  }
  // 触发光标位置的信息
  public getCursorRecordData(): ICursorRecordData {
    return this.cursorRecordData
  }

  //鼠标元素继承信息
  public getCursorElement(): ICursorElement {
    return this.cursorElement
  }
  //鼠标按下x，y轴的位置以及页码信息
  public getMouseDowanStartData(): IMouseDowanStartData {
    return this.mouseDowanStartData
  }
  //鼠标选取元素的id
  public getSelectionELidArr(): string[] | EditType.SELECT_ALL {
    return this.selectionELidArr
  }
  //鼠标选取元素的文本
  public getSelectionELText(): string {
    let text: string = ''
    // 遍历元素列表
    Object.values(this.elementList).forEach((elGroup) => {
      if (this.selectionELidArr === EditType.SELECT_ALL) {
        // 如果选区为 "all"，拼接所有元素的值
        text += elGroup.elementList.map((el: IElement) => el.value).join('')
      } else {
        // 遍历选区 ID 数组
        this.selectionELidArr.forEach((id) => {
          // 查找匹配的元素
          const element = elGroup.elementList.find((el: IElement) => el.id === id)
          if (element?.value) {
            text += element.value
          }
        })
      }
    })
    return text
  }

  /**
   * 向编辑器插入新文本
   * @param text - 要插入的文本，可以是字符串或包含 value 字段的对象数组
   */
  public insertNewText(text: string) {
    // 如果传入的是字符串，则转换为对象数组格式
    // if (typeof text === 'string') {
    //   text = [{ value: text }]
    // }
    // 调用插入数据的方法，插入文本并触发输入事件
    this.insertNewData.insertAfterData(text, EventType.INPUT)
  }

  /**
   * 设置当前表格的选区
   */
  public getTableSelection(): any {
    return this.tableSelection
  }
  // 当前可操作编辑的区域
  public getEditorZone(): string {
    return this.editorZone
  }

  // 删除元素方法
  public getDeleteData(): DeleteData {
    return this.deleteData
  }
  //获取编辑操作设置
  public getEditSetting(): EditSetting {
    return this.editSetting
  }
  //编辑控件属性
  public getEditData(): EditData {
    return this.editData
  }
  //本次懒加载的页数
  public getKeyboardTabArrow(): KeyboardTabArrow {
    return this.keyboardTabArrow
  }
  // 绘制的参数
  public getDrawOption(): IDrawOption {
    return this.drawOption
  }
  /**
   *  返回canvas保存的数据和配置
   */
  public getCanvasData(): any {
    return new ConvertToCanvasData(this).saveData()
  }
  public getDrawBody(): DrawBody {
    return this.drawBody
  }
  //本次懒加载的页数
  public getPageUpdate(val: number) {
    this.pageUpdate = val
  }

  /**
   * 设置画布的数据和配置
   * */
  // 编辑器的绘制数据
  public setElementList(val: IElementList) {
    this.elementList = val
  }
  // 初始化完成后获取一份数据保存起来
  public setInitialSaveData(val: any) {
    this.initialSaveData = val
  }
  // 记录保存时报的文书（文书id）
  public setFailToSaveTempIds(val: string[]) {
    this.failToSaveTempIds = val
  }
  // 设置页码
  public setPageNo(val: number) {
    this.pageNo = val
  }
  // 当前可操作编辑的区域
  public setEditorZone(val: string) {
    this.editorZone = val
  }
  //设置光标定位的元素相关信息
  public setCursorRecordData(val: ICursorRecordData) {
    this.cursorRecordData = val
  }
  //设置鼠标按下x，y轴的位置以及页码信息
  public setMouseDowanStartData(val: IMouseDowanStartData) {
    this.mouseDowanStartData = val
  }
  // 设置鼠标选取元素的id
  public setSelectionELidArr(val: string[] | EditType.SELECT_ALL) {
    this.selectionELidArr = val
  }
  // 获取当前表格的选区
  public setTableSelection(value: any) {
    this.tableSelection = value
  }
  // 保存绘制的参数
  public setDrawOption(val: IDrawOption) {
    this.drawOption = val
  }
  /**
   * 鼠标元素继承信息
   * @param value - 鼠标元素继承信息，类型为ICursorElement
   */
  public setCursorElement(value: ICursorElement) {
    this.cursorElement = value
  }

  /**
   * 外操作设置编辑器的内容
   * @param payload 对象
   */
  public setEditorEditHandle(payload: any) {
    console.log('111111111111111进入到编辑器操作', payload)
    this.getEditSetting().render(payload)
  }

  //主体容器宽度需跟随纸张宽度
  public setEdtiorParentNodeStyle() {
    let width: number = this.getSize().getWidth(),
      { scale } = this.getSize().getScaleEditorOption(),
      mainEdtiorContainer = this.container?.parentNode as HTMLDivElement
    mainEdtiorContainer!.style.position = 'relative'
    mainEdtiorContainer!.style.width = `${width * scale!}px`
    // mainEdtiorContainer!.style.margin = '5px auto 0'
  }
  /**
   * 初始化上下文配置
   * @param ctx 哪一个画布
   */
  public setInitPageContext(ctx: CanvasRenderingContext2D) {
    const dpr = this.getSize().getPagePixelRatio()
    ctx.scale(dpr, dpr)
    // 重置以下属性是因部分浏览器(chrome)会应用css样式
    ctx.letterSpacing = '0px'
    ctx.wordSpacing = '0px'
    ctx.direction = 'ltr'
  }
  /**
   * 创建指定页面的画布
   * 如果当前页面的画布尚未存在，则创建一个新的画布并渲染页眉和页脚
   *
   * @param currentPage 当前页面的编号，用于确定画布列表中的索引
   */
  public createCanvass(currentPage: number) {
    // 创建新的画布
    if (!this.ctxCanvasList[currentPage]) {
      // 调用创建画布的方法，为指定页面生成画布
      this.createCanvas(currentPage)
      //createCanvas 执行完成在执行 渲染页眉和页脚到新创建的画布上
      //创建画布是绘制页眉页尾
      this.drawHeadFooter.render(this.ctxCanvasList[currentPage], currentPage)
    }
  }
  /**
   * 清空画布内容
   * @param pageNo 页码
   * */
  public clearPage(pageNo?: number) {
    let canvasPage: NodeListOf<HTMLCanvasElement> = this.getContainer().querySelectorAll('canvas'),
      pageNum: number = !!pageNo ? pageNo : this.getPageNo(),
      nextPageNo: number = pageNum + 1,
      clearPageNum: number = 2,
      zone: string = this.getEditorZone()

    // 判断下一个存不存在, 默认是存在的， 不存在设置为-1
    if (!(!!canvasPage && !!canvasPage.length && canvasPage.length > nextPageNo)) {
      nextPageNo = -1
      clearPageNum = 1
    }

    // 设置清除画布的坐标,此位置重新渲染画布
    this.drawCoordX = (this.getSize().getHeight() + this.getSize().getScaleEditorOption().pageGap!) * pageNum!
    // 清除需要清除的画布
    if (zone == EditorZone.HEADER || zone == EditorZone.FOOTER) {
      this.drawCoordX = 0
      for (let j: number = 0; j < pageNum; j++) {
        let ctx: CanvasRenderingContext2D = this.ctxCanvasList[j],
          pageDom: HTMLCanvasElement = this.pageCanvasList[j]
        if (ctx)
          ctx.clearRect(0, 0, Math.max(pageDom.width, this.size.getWidth()), Math.max(pageDom.height, this.size.getHeight()))
        this.drawHeadFooter.render(this.ctxCanvasList[j], j)
      }
    }
    // 清除画布
    for (let n: number = 0; n < clearPageNum; n++) {
      let ctx: CanvasRenderingContext2D = this.ctxCanvasList[pageNum + n],
        pageDom: HTMLCanvasElement = this.pageCanvasList[pageNum + n]

      if (ctx) ctx.clearRect(0, 0, Math.max(pageDom.width, this.size.getWidth()), Math.max(pageDom.height, this.size.getHeight()))
      this.drawHeadFooter.render(this.ctxCanvasList[pageNum + n], pageNum + n)
    }
    // 移除多余页面
    if (canvasPage.length > nextPageNo && nextPageNo != -1) {
      for (let p: number = nextPageNo + 1; p < canvasPage.length; p++) {
        canvasPage[p].remove()
      }
    }
    // 更新画布列表
    this.pageCanvasList!.length = pageNum + clearPageNum
    this.ctxCanvasList!.length = pageNum + clearPageNum
  }

  //重新改变现有画布的大小以及边界值等等
  public setCanvasStyle() {
    const pageCanvasList = this.getPageCanvas(),
      size: Size = this.getSize(),
      width: number = size.getWidth(),
      height: number = size.getHeight(),
      pageGap: number = size.getScaleEditorOption().pageGap!,
      { scale } = size.getScaleEditorOption()

    for (let index: number = 0; index < pageCanvasList.length; index++) {
      let canvas: HTMLCanvasElement = pageCanvasList[index]
      // 设置canvas相关属性
      canvas.style.width = `${width * scale!}px`
      canvas.style.height = `${height * scale!}px`
      canvas.style.marginBottom = `${pageGap * scale!}px`
      canvas.style.backgroundColor = '#fff'
      canvas.style.cursor = 'text'
      canvas.style.display = 'block'
      canvas.setAttribute('page', String(index + 1))

      // 设置调整分辨率下canvas的宽度
      const dpr = size.getPagePixelRatio()
      canvas.width = width * dpr * scale!
      canvas.height = height * dpr * scale!

      // 初始化上下文配置
      const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!
      ctx.scale(scale!, scale!)
      this.setInitPageContext(ctx)
    }
    this.setEdtiorParentNodeStyle()
  }

  /**
   * 创建cnavas画布
   * @param pageNo 页码
   */
  public createCanvas(pageNo: number) {
    const size: Size = this.getSize(),
      width: number = size.getWidth(),
      height: number = size.getHeight(),
      pageGap: number = size.getScaleEditorOption().pageGap!,
      { scale } = size.getScaleEditorOption(),
      // totalPageNumber: number = this.getTotalPageNumber(),
      // canvasHeight: number = (height + pageGap),
      canvas: HTMLCanvasElement = document.createElement('canvas')

    // 设置canvas相关属性
    canvas.style.width = `${width * scale!}px`
    canvas.style.height = `${height * scale!}px`
    canvas.style.marginBottom = `${pageGap * scale!}px`
    canvas.style.backgroundColor = '#fff'
    canvas.style.cursor = 'text'
    canvas.style.display = 'block'
    canvas.setAttribute('page', String(pageNo + 1))
    this.container!.appendChild(canvas)

    // 设置调整分辨率下canvas的宽度
    const dpr = size.getPagePixelRatio()
    canvas.width = width * dpr * scale!
    canvas.height = height * dpr * scale!

    // 初始化上下文配置
    const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!
    ctx.scale(scale!, scale!)
    this.setInitPageContext(ctx)
    // 缓存上下文
    // this.pageCanvas = canvas
    // this.ctxCanvas = ctx
    this.pageCanvasList!.push(canvas)
    this.ctxCanvasList!.push(ctx)
    return true
  }
  /**
   * 页面绘制
   */
  public drawPage(loadPage: number) {
    // this.drawHeadFooter.render()
    this.drawBody.render({ rowList: this.elementList.body!.rowList, drawCoordX: this.drawCoordX, loadPage })
  }

  /**
   * 渲染页面
   */
  public render(payload?: IDrawOption) {
    let { header, body, footer } = this.getElementList(),
      {
        isSubmitHistory = true,
        isSetCursor = false,
        isComputeElment = false,
        isComputeRowAndPage = true,
        isLazy = false,
        isInit = false,
        isUpdateCanvasAttr = false,
        isSourceHistory = false,
        isFirstRender = false,
        evtType,
        loadPage = initializePage.editPages,
        isDrawSelection = false,
      } = payload || {},
      { curIndex } = payload || {},
      innerWidth: number = this.size.getInnerWidth()

    console.log(
      isComputeElment,
      isSubmitHistory,
      isSetCursor,
      isLazy,
      isInit,
      isSourceHistory,
      isFirstRender,
      curIndex,
      innerWidth,
      evtType,
      isDrawSelection
    )
    this.setDrawOption(payload || {})

    // 处理页眉，正文，页脚的数据
    // isComputeRowAndPage 为false不计算；isDrawSelection为true绘制选区不计算
    if (isComputeRowAndPage && !isDrawSelection) {
      // 处理数据的时候两种情况:
      //   1、初始化的时候，页眉，正文，页脚的数据都需要处理计算
      //   2、页面操作，插入新的元素等，如果是页眉或者页脚的时候需要从新计算页眉，正文，页脚的数据；如果是正文的时候只需要正文的数据
      //  注意: 只有初始化的时候，才全面测量文本信息， 操作，插入新的元素的时候只是测量新的元素
      // for (let key in this.elementList) {
      //   // 计算行数据
      //   this.elementList[key].rowList = []
      //   this.getComputedRowList().render({
      //     innerWidth,
      //     ...this.elementList[key],
      //   })
      // }
      let zone: string = this.getEditorZone()
      if (!!isInit || zone == EditorZone.HEADER || zone == EditorZone.FOOTER) {
        console.log('-----------------初始化，行与页的计算')
        for (let key in this.elementList) {
          // 计算行数据
          this.elementList[key].rowList = []
          this.getComputedRowList().render({
            innerWidth,
            ...this.elementList[key],
          })
        }
      } else {
        console.log('-----------------操作正文区域，行与页的计算')
        let key: string = 'body'
        this.elementList[key].rowList = []
        this.getComputedRowList().render({
          innerWidth,
          ...this.elementList[key],
        })
      }
      // 计算每一页正文的绘制数据
      // if (isComputeRowAndPage) {
      //   this.totalPageNumber = this.getComputePage().computedPageNumber()
      // }
      // this.createCanvas()
    }

    // 重新改变现有画布的大小以及边界值等等后，更新画布样式
    if (!!isUpdateCanvasAttr) {
      this.setCanvasStyle()
    }

    // 清除或者删除多余的画布
    if (!isInit || !!isUpdateCanvasAttr) {
      this.clearPage()
    }

    // 绘制页面
    this.drawPage(loadPage)
    console.log('编辑器相关数据', this)

    // 定位光标
    if (isSetCursor) {
      console.log('定位光标', evtType, this.getCursorRecordData())
      this.getCursor().getCursorPosition({ evtType })
    }

    // 初始化渲染完成后获取一份保存好的数据
    if (isInit) {
      setTimeout(() => {
        let saveData: any = new ConvertToCanvasData(this).saveData()?.tmplData,
          isDataSync: boolean = false

        // 数据同步之后才视为初始化时改变，需要保存的
        // 判断是单文书还是多文书
        if (Array.isArray(saveData)) {
          for (let item of saveData) {
            if (!!item?.isDataSync) item.isChange = isDataSync = true
          }
        } else {
          if (!!saveData?.isDataSync) saveData.isChange = isDataSync = true
        }

        // 如果时数据同步，缓存的文书设置为空
        if (isDataSync) {
          this.setInitialSaveData([{}])
          this.setFailToSaveTempIds([])
        } else {
          this.setInitialSaveData(JSON.parse(JSON.stringify(saveData)))
        }
      })
    }
  }
}
