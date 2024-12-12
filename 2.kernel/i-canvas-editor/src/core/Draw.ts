/*
 * @Author: actor
 * @Date: 2024-10-21 14:56:37
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-11 16:54:59
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\core\Draw.ts
 * @Description: 根据数据画图canvans
 */
import { IRowList, IHeaderOption, IBodyOption } from '../interface/IElementList'
import { IEditorConfig } from '../interface/IEditor'
import { IPaperOption } from '../interface/IPaperConfig'
import { EditorMode } from '../dataset/enum/Editor'
import { getWidth, getHeight, getPagePixelRatio } from './frame/Size'
import { getMargin } from './frame/Margin'
import { getRowList } from './frame/RowList'
import { getHeaderFooterBodyHeight } from './frame/HeaderFooterBodyHeight'
import { getPageElmentList } from './frame/PageElmentList'

/**
 * 初始化绘制编辑页面的数据
 */
let _data: IEditorConfig = {}

/**
 * 主体容器宽度需跟随纸张宽度
 */
const mainEdtiorContainer = (): void => {
  let width: number = getWidth(_data),
    mainEdtiorContainer = _data.container?.parentNode as HTMLDivElement
  mainEdtiorContainer!.style.position = 'relative'
  mainEdtiorContainer!.style.width = `${width}px`
  mainEdtiorContainer!.style.margin = '0 auto'
}

/**
 * 初始化上下文配置
 */
const initPageContext = (ctx: CanvasRenderingContext2D): void => {
  const dpr: number = getPagePixelRatio()
  ctx.scale(dpr, dpr)
  // 重置以下属性是因部分浏览器(chrome)会应用css样式
  ctx.letterSpacing = '0px'
  ctx.wordSpacing = '0px'
  ctx.direction = 'ltr'
}

/**
 * 创建纸张
 */
const createPage = (pageNo: number) => {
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
  initPageContext(ctx)

  // 绘制纸张四个角边界的辅助线（打印模式下不绘制）
  if (_data.mode != EditorMode.PRINT) {
    getMargin(_data, ctx)
  }

  // 缓存上下文
  _data.pageCanvasList!.push(canvas)
  _data.ctxCanvasList!.push(ctx)
}

/**
 * 绘制每一行的数据
 */
const renderRow = (ctx: CanvasRenderingContext2D, renderHeight: number, row: IRowList) => {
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
      ctx.fillText(item.value, renderWidth, renderHeight + row.height!)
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
      createPage(pageIndex)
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
const render = () => {
  _data = getRowList(_data) // 计算行的数据
  _data = getHeaderFooterBodyHeight(_data) // 计算每一页页眉，正文，页脚所占用的高度
  _data = getPageElmentList(_data) // 计算每一页正文的数据

  console.log('最终计算出来的数据：', _data)
  renderPage() // 渲染页面数据
}

/**
 * 绘制canvas
 */
export default function Draw(data: IEditorConfig) {
  // 初始化所有配置数据
  _data = data
  // 主体容器宽度需跟随纸张宽度
  mainEdtiorContainer()
  // 创建第一页
  createPage(0)
  // 开始渲染
  render()
}
