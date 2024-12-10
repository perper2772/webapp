/*
 * @Author: actor
 * @Date: 2024-10-21 14:56:37
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-05 11:17:07
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\core\Draw.ts
 * @Description: 根据数据画图canvans
 */
// import { ICurrentPaper } from '../interface/IPaperConfig'
import { IElement, IElementList, IRowList, IMetrics, IHeaderOption, IFooterOption, IBodyOption } from '../interface/IElementList'
import { IEditorConfig } from '../interface/IEditor'
import { IPaperOption } from '../interface/IPaperConfig'
import { EditorMode, PaperMinMarin } from '../dataset/enum/Editor'
import { getWidth, getHeight, getInnerWidth, getInnerHeight, getPagePixelRatio } from './frame/PaperSize'
import { Margin } from './frame/Margin'
// import { PxMmRate } from "../dataset/enum/ConvertRate"
import { ElementType } from '../dataset/enum/ElementType'
// import { EditorZone } from "../dataset/enum/Editor"
// import { body } from "../dataset/constant/Element"

/**
 * 初始化绘制编辑页面的数据
 */
let _data: IEditorConfig = {}

/**
 * 主体容器宽度需跟随纸张宽度
 */
const _mainEdtiorContainer = (): void => {
  let width: number = getWidth(_data),
    mainEdtiorContainer = _data.container?.parentNode as HTMLDivElement
  mainEdtiorContainer!.style.position = 'relative'
  mainEdtiorContainer!.style.width = `${width}px`
  mainEdtiorContainer!.style.margin = '0 auto'
}

/**
 * 初始化上下文配置
 */
const _initPageContext = (ctx: CanvasRenderingContext2D): void => {
  const dpr: number = getPagePixelRatio()
  ctx.scale(dpr, dpr)
  // 重置以下属性是因部分浏览器(chrome)会应用css样式
  ctx.letterSpacing = '0px'
  ctx.wordSpacing = '0px'
  ctx.direction = 'ltr'
}

/**
 * 拼接font字符串
 */
const getFontStr = (el: any) => {
  const { defaultFontSize, defaultFontFamily, scale } = _data,
    font = el.fontFamily || defaultFontFamily,
    size = el.fontSize || defaultFontSize

  return `${el.italic ? 'italic ' : ''}${el.bold ? 'bold ' : ''}${size * scale!}px ${font}`
}

/**
 * 计算每行的内容信息
 */
const computeRowList = () => {
  let innerWidth: number = getInnerWidth(_data), // 绘制内容区域的宽度
    { elementList, defaultFontlineHeight, defaultFontSize, scale } = _data

  // 判断是否有页面绘制的elemnt数据
  if (!elementList && !Object.keys(elementList!).length) return

  // 创建一个临时canvas用来测量文本宽高
  const canvas: HTMLCanvasElement = document.createElement('canvas'),
    width: number = getWidth(_data),
    height: number = getHeight(_data),
    dpr: number = getPagePixelRatio()
  canvas.width = width * dpr
  canvas.height = height * dpr
  const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!

  // 计算页眉，正文，页脚的数据
  for (let key in elementList) {
    // 行数据
    let rows: IRowList[] = elementList[key].rowList
    rows.push({
      width: 0,
      height: 0,
      elementList: [],
      descent: (defaultFontSize! * defaultFontlineHeight! - defaultFontSize!) / 2, // 以默认字体的大小计算当前行高文本顶部到行框顶部的距离和文本底部部到行框底部的距离
      originHeight: 0, // 应用行高的原始高度
    })

    // 循环处理行的内容数据
    for (let i: number = 0; i < elementList[key].elementList.length; i++) {
      let element: IElement = elementList[key].elementList[i],
        { value, lineHeight } = element,
        actLineHeight: number = lineHeight! || defaultFontlineHeight!, // 实际行高倍数
        font: string = getFontStr(element), // 获取文本宽高
        descent: number = (defaultFontSize! * actLineHeight! - defaultFontSize!) / 2 // 以实际文本计算文本顶部到行框顶部的距离和文本底部到行框底部的距离

      // 设置文本样式
      ctx.font = font

      // 获取每一个需要绘制的element的相关信息
      let measureText: TextMetrics = ctx.measureText(value as any), // 获取测量文本(文字)返回的值
        // 尺寸指标信息
        metrics: IMetrics = {
          width: measureText.width,
          height: measureText.actualBoundingBoxAscent + measureText.actualBoundingBoxDescent,
          // actualBoundingBoxAscent: measureText.actualBoundingBoxAscent,
          // actualBoundingBoxDescent: measureText.actualBoundingBoxDescent,
          // fontBoundingBoxAscent: measureText.fontBoundingBoxAscent,
          // fontBoundingBoxDescent: measureText.fontBoundingBoxDescent,
          // actualBoundingBoxLeft: measureText.actualBoundingBoxLeft,
          // actualBoundingBoxRight: measureText.actualBoundingBoxRight,
        },
        curRow: IRowList = rows[rows.length - 1]

      // 添加每个element的测量信息和样式
      element.metrics = metrics
      element.font = font

      // 设置图片的宽高信息
      if (!!element.type && element.type === ElementType.IMAGE) {
        metrics.width = element.width = element.width! * scale!
        metrics.height = element.height = element.height! * scale!
      }

      // 判断当前行是否能容纳
      if (curRow.width! + metrics.width! <= innerWidth && value !== '\n') {
        curRow.elementList.push(element)
        curRow.width! += metrics.width!
        // curRow.height = Math.max(curRow.height!, metrics.height! * actLineHeight) // 保存当前行实际最高的高度
        curRow.height = Math.max(curRow.height!, metrics.height!) // 保存当前行实际最高的高度
        curRow.descent = Math.max(curRow.descent!, descent)
        curRow.originHeight = Math.max(curRow.originHeight!, metrics.height!) // 保存当前行原始最高的文本高度
      } else {
        rows.push({
          width: metrics.width,
          // height: metrics.height! * actLineHeight,
          height: metrics.height!,
          descent,
          originHeight: metrics.height!,
          elementList: [element],
        })
      }
    }
  }
}

/**
 * 计算正文中每一页的elment数据
 */
const computePageElmentList = () => {
  let body: IBodyOption = _data.elementList!.body!,
    bodyRowList: IRowList[] = body.rowList,
    pageHeight: number = 0,
    pageElment: IRowList[] = []

  // 计算每一页的element数据，并把每一页放到同一个数组中
  for (let item of bodyRowList) {
    if (pageHeight + item.height! <= body.bodyHeight) {
      pageElment.push(item)
      pageHeight += item.height!
      if (bodyRowList.indexOf(item) === bodyRowList.length - 1) {
        body.pageElmentList.push(pageElment)
      }
    } else {
      body.pageElmentList.push(pageElment)
      pageHeight = item.height!
      pageElment = []
      pageElment.push(item)
    }
  }
}

/**
 * 计算页眉，页脚，正文在每一页占用的高度
 */
const computeHeaderFooterBodyHeight = () => {
  let height: number = getHeight(_data),
    { currentPaper } = _data,
    margin: IPaperOption = currentPaper?.margin!,
    header: IHeaderOption = _data.elementList!.header!,
    footer: IFooterOption = _data.elementList!.footer!,
    body: IBodyOption = _data.elementList!.body!,
    headerRowList: IRowList[] = header.rowList,
    footerRowList: IRowList[] = footer.rowList

  // 初始化页眉，页脚，正文的占用的高度以及页眉和页脚占用的最大高度
  header.headerHeight = 0
  footer.footerHeight = 0
  body.bodyHeight = 0
  currentPaper!.headerMaxHeight = Math.floor(height / 3)
  currentPaper!.footerMaxHeight = Math.floor(height / 3)

  // 计算页眉占用的高度
  for (let item of headerRowList) header.headerHeight += item.height!
  // 计算页脚占用的高度
  for (let item of footerRowList) footer.footerHeight += item.height!

  // 判断页眉页脚的高度是否有超过纸张的边界值
  if (header.headerHeight + header.top < margin.marginTop!) {
    header.headerHeight = margin.marginTop! - header.top
  }
  if (footer.footerHeight + footer.bottom < margin.marginBottom!) {
    footer.footerHeight = margin.marginBottom! - footer.bottom
  }

  // 判断页眉和页脚有没有超过最大限度
  if (header.headerHeight > currentPaper!.headerMaxHeight) {
    header.headerHeight = currentPaper!.headerMaxHeight
  }
  if (footer.footerHeight > currentPaper!.footerMaxHeight) {
    footer.footerHeight = currentPaper!.footerMaxHeight
  }

  // 计算正文在一页中所占用的高度
  body.bodyHeight = height - header.headerHeight - header.top - footer.footerHeight - footer.bottom
}

/**
 * 创建纸张
 */
const _createPage = (pageNo: number) => {
  // 创建一个canvas
  let canvas: HTMLCanvasElement = document.createElement('canvas'),
    width: number = getWidth(_data),
    height: number = getHeight(_data),
    dpr: number = getPagePixelRatio()

  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  canvas.style.backgroundColor = _data.defaultBackGroundColor!
  canvas.style.marginBottom = `${_data.pageGap}px`
  canvas.style.cursor = 'text'
  canvas.style.display = 'block'
  canvas.setAttribute('data-page-index', String(pageNo))
  _data.container!.appendChild(canvas)

  // 调整分辨率
  canvas.width = width * dpr
  canvas.height = height * dpr

  const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!

  // 初始化上下文配置
  _initPageContext(ctx)

  // 绘制纸张四个角边界的辅助线（打印模式下不绘制）
  if (_data.mode != EditorMode.PRINT) {
    Margin(_data, ctx)
  }

  // 缓存上下文
  _data.pageCanvasList!.push(canvas)
  _data.ctxCanvasList!.push(ctx)
}

/**
 * 绘制每一行的数据
 */
const renderRow = (ctx: CanvasRenderingContext2D, renderHeight: any, row: any) => {
  if (!ctx) return

  let { defaultFontColor, currentPaper } = _data,
    margins: IPaperOption = currentPaper?.margin!,
    header: IHeaderOption = _data.elementList!.header!,
    offsetX: number = margins.marginLeft!,
    offsetY: number = header.headerHeight + header.top

  // 当前行绘制到的宽度
  let renderWidth = offsetX
  renderHeight += offsetY

  // 绘制文本
  row.elementList.forEach((item: any) => {
    // 跳过换行符
    if (item.value === '\n') return

    // 绘制上边距
    // ctx.fillStyle = 'hsl(0, 100%, 50%)'; // 设置为红色
    // ctx.fillRect(0, renderHeight,200, row.descent)
    // 绘制内容
    if (item.type && item.type === 'image') {
      const img: HTMLImageElement = new Image()
      img.src = item.url!
      // img.onload = ():void => ctx.drawImage(img, renderWidth, renderHeight+row.descent, item.width, item.height)
      img.onload = (): void => ctx.drawImage(img, renderWidth, renderHeight, item.width, item.height)
    } else {
      ctx.save()
      // 渲染文字
      ctx.font = item.font
      ctx.fillStyle = item.color || defaultFontColor
      ctx.fillText(item.value, renderWidth, renderHeight + row.height)
      // 更新当前行绘制到的宽度
      renderWidth += item.metrics.width
      ctx.restore()
    }
    // // 绘制上边距
    // ctx.fillStyle = '#ffffff'; // 设置为红色
    // ctx.fillRect(0, renderHeight + row.height + row.descent,200, row.descent)
  })
}

/**
 * 绘制每一页数据，并创建当前页数据的画布
 */
const renderPage = () => {
  let pageIndex: number = 0, // 从第一页开始绘制
    ctx: CanvasRenderingContext2D = _data.ctxCanvasList![pageIndex], // 当前绘制的canvas
    renderHeight: number = 0, //当前页开始绘制到的高度位置
    body: IBodyOption = _data.elementList!.body!, // 正文
    pageElmentList: IRowList[][] = body.pageElmentList // 正文中每一页的数据

  //测试用一下
  // ctx.font = "16px SimSun-ExtB";
  // let measureTextTT = ctx.measureText("国"),
  //     h =  measureTextTT.actualBoundingBoxAscent+measureTextTT.actualBoundingBoxDescent,
  //     lh = h*1.75
  //     ctx.fillText("测试CANVAS绘制的位置", 0, lh);
  // console.log('测试：', measureTextTT, '高度：',h, '行高：', lh)

  pageElmentList.forEach((pageElement: IRowList[], index: number) => {
    pageIndex = index
    let page: HTMLCanvasElement = _data.pageCanvasList![pageIndex]
    if (!page) {
      _createPage(pageIndex)
      ctx = _data.ctxCanvasList![pageIndex]
      renderHeight = 0
    }
    pageElement.forEach((row: IRowList) => {
      // 绘制当前行
      renderRow(ctx, renderHeight, row)
      // 更新当前页绘制到的高度
      // renderHeight += (row.height!+row.descent!)
      renderHeight += row.height!
    })
  })
}

/**
 * 渲染
 */
const _render = () => {
  computeRowList() // 计算行的数据
  computeHeaderFooterBodyHeight() // 计算页眉，页脚，正文在每一页占用的高度
  computePageElmentList() // 计算正文中每一页的elment数据

  console.log('最终计算出来的数据：', _data)
  renderPage() // 渲染页面数据
}

/**
 * 绘制canvas
 */
export default function Draw(data: any) {
  // 初始化所有配置数据
  _data = data
  // 主体容器宽度需跟随纸张宽度
  _mainEdtiorContainer()
  // 创建第一页
  _createPage(0)
  // 开始渲染
  _render()
}
