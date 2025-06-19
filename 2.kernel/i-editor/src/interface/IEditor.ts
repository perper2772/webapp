/*
 * @Author: actor
 * @Date: 2024-10-14 14:47:18
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-06-18 11:05:32
 * @FilePath: \wos-web\2.kernel\i-editor\src\interface\IEditor.ts
 * @Description: editor 相关的配置约束
 */
import { EditorMode } from '../dataset/enum/Editor'
import { PxMmRate } from '../dataset/enum/ConvertRate'
import { ICurrentPaper } from '../interface/IPaperConfig'
import { IElementList, IElement } from './IElementList'

export interface IEditorOption {
  [key: string]: any // 循环对象对应的key
  // --------------------
  mode?: EditorMode // 编辑器模式。默认：编辑模式
  defaultBackGroundColor?: string // 编辑器的背景颜色。默认：#ffffff
  defaultFontColor?: string // 默认字体颜色。默认：#000000
  defaultFontFamily?: string // 默认字体。默认：SimSun（宋体）
  defaultFontSize?: number // 默认字号。默认：16（小四）
  minFontSize?: number // 最小字号。默认：5
  maxFontSize?: number // 最大字号。默认：72
  defaultFontlineHeight?: number // 默认行高值。默认：16(对应行间距为1)
  defaultFontlineSpace?: number // 默认行高倍数。默认：1.5
  defaultTextAlgin?: string // 默认对齐的方式（两端对齐）
  currentPaper?: ICurrentPaper // 当前的纸张配置。纸张的边界margin最小为8mm， 默认是中等大小
  minTopBottomMargin?: number // 纸张的上下最小边界值(页眉和页脚到纸张上下边界的距离)， 默认为8mm
  rate?: PxMmRate // mm 和px之间的转换率。 转换率：96/25.4
  scale?: number // 缩放比例。默认：1
  pageGap?: number // 纸张间隔。默认：15
  marginIndicatorSize?: number // 页边距四个角直角折线的大小(宽高)。默认：30
  marginIndicatorColor?: string // 页边距四个角直角折线的颜色。默认：#999999
  pagePixelRatio?: number | null // 页面的像素比。 默认是window的像素比
  pageNo?: number // 当前所在页的页码， 默认为：0 (因为处理循环数据的时候所有都是从0开始的， 如果要显示出来，则+1即可)
  pageMode?: string // 纸张模式：连页、分页。默认：分页
  isHeaderDisabled?: boolean // 页眉是否处于可以操作或编辑的状态，默认：false，不可操作和编辑
  isFooterDisabled?: boolean // 页脚是否处于可以操作或编辑的状态，默认：false，不可操作和编辑
  controlColor?: string // 控件符号颜色
  controlBackGroundColor?: string //控件背景色颜色
  controlDescriptorColor?: string // 控件描述语字体颜色
}

export interface IEditorConfig extends IEditorOption {
  container?: HTMLDivElement // 加载画图的目标元素
  editorOption?: IEditorOption // 编辑器的配置项
  pageCanvasList?: HTMLCanvasElement | null // canvas画布Element列表
  ctxCanvasList?: CanvasRenderingContext2D | null // canvas画布Context列表
  elementList?: IElementList // 编辑画图的数据(canvas的页面内容)
  json?: any // 模板文书对应的json数据
}

export interface ICursorRecordData {
  x?: number // 鼠标x轴的位置
  y?: number // 鼠标y轴的位置
  h?: number // 鼠标的高度
  page?: number // 页数
  colsIndex?: number // 鼠标放置在表格的列线上
  rowsIndex?: number // 鼠标放置在表格的行线上
  currentElement?: IElement // 当前光标所在的元素
  dataSetCurrent?: any // 当前行
  currentRowElementIndex?: number // 当前元素所在行的索引(如果是在表格中， 指的是表格单元格当前元素行行的索引)
  currentRowIndex?: number // 当前行的索引(当前触发最外层rowList的索引， 如果触发的不是表格内，currentRowElementIndex和currentRowIndex是相等的)
  prevEl?: IElement // 光标前元素
  nxetEl?: IElement // 光标后元素
  tableId?: string | null // 光标触发的那一个表格id
  colIndex?: string | number // 光标触发的表格的列数索引(tr中td的索引)
  rowIndex?: string | number // 光标触发的表格的行数索引(tr的索引)
  temlIndex?: string | number // 当前点击触发在那一份文书（主要针对多文书）
  tableConfigAttr?: any // 表格的相关属性
}

export interface IMouseDowanStartData {
  loc?: any // 按下的x,y轴的坐标
  page?: number // 在那一页上
}
