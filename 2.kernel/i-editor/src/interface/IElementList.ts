/*
 * @Author: actor
 * @Date: 2024-10-14 14:47:18
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-20 10:04:52
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IElementList.ts
 * @Description: 编辑画图的数据(canvas的页面内容)
 */
import { IWidthHeight } from './ICommon'

type Base64Image = any & {
  isBase64Image: true
}

export interface IAscentAndDescent {
  ascent?: number // 上升的距离（文本顶部到行框顶部的距离）
  // descent?: number // 下降的距离（文本底部到行框底部的距离）
}

export interface IMetrics extends IWidthHeight, IAscentAndDescent {
  fontBoundingBoxAscent?: number // 文本基线到行框最顶部的距离
  fontBoundingBoxDescent?: number // 文本基线到行框最底部的距离
  actualBoundingBoxAscent?: number // 文本基线到顶线的距离
  actualBoundingBoxDescent?: number // 文本基线到底线的距离
  actualBoundingBoxLeft?: number // 水平对齐方式的对齐点到行框最左边的距离
  actualBoundingBoxRight?: number // 水平对齐方式的对齐点到行框最右边的距离
}

export interface IElement extends IWidthHeight, IAscentAndDescent {
  id?: string // 节点element的Id
  code?: string // 标识
  relevancyCode?: string // 关联的标识
  controlId?: string // 控件ID
  controlParentId?: string // 控件父级控件的ID
  placeholder?: string // 描述值
  value?: string | number // el的value
  defaultValue?: string // 默认值
  fontFamily?: string // 字体
  fontSize?: number // 字体大小
  color?: string // 字体颜色
  backgroundColor?: string // 字体背景色
  lineSpace?: number // 行高距
  bold?: boolean // 字体加粗
  italic?: boolean // 字体斜体
  underLine?: boolean // 字体下划线
  lineThrough?: boolean // 字体删除线
  sub?: boolean // 下标
  super?: boolean // 上标
  actualSize?: number // 上下标字体大小
  textAlign?: string // 文字对齐方式
  minWidth?: number // 最小宽度
  border?: string // 边框（all：四周边框，top: 上边框, bottom：下边框, left:左边框, right:右边框)
  borderWidth?: number // 边框大小
  borderColor?: string // 边框颜色
  borderType?: string //  边框类型
  borderRadius?: string // 圆角
  style?: string // font属性(文本样式canvas通过font属性进行设置)
  format?: string // 格式
  required?: boolean // 是不是必填项
  isEdit?: boolean // 是否可编辑
  isSelection?: boolean // 是否多选
  metrics?: IMetrics // 测量的信息
  type?: string // element类型
  url?: Base64Image // 图片地址、超链接地址等等
  controlType?: number // 文本框类型， 1花括号， 2中括号

  component?: string // 组件种类(比如有序列表，无序列表，签名图片，牙位图片...)

  colgroup?: IWidthHeight[] // 表格的宽度
  trArr?: any // 表格的行内容
  columnHeights?: any
  columnWidths?: any
  mergedCells?: any

  tempIndex?: number // 文书索引号（主要来区分多个文书的数据合并到body，来区分那一块的数据是哪一个文书的）
  option?: any // 选项值
  [key: string]: any
}

export interface IRowList extends IWidthHeight, IAscentAndDescent {
  elementList?: IElement[] // elment数据
  elementLists?: IElement[] // elment数据
  textAlign?: string // 当前行对齐方式
  // originHeight?: number // 应用行高的原始高度
  // descent?: number // 以字体的大小计算当前行高文本顶部到行框顶部的距离和文本底部部到行框底部的距离
  // startOffsetX?: number // X轴开始绘制的位置(以绘制元素的基线为标准)
  // startOffsetY?: number // Y轴开始绘制的位置(以绘制元素的基线为标准)
}

export interface IHeaderFooterOption extends IRowList {
  rowList?: IRowList[] // 每一行的数据
}

export interface IBodyOption extends IRowList {
  rowList?: IRowList[] // 每一行的数据
  pageElmentList?: IRowList[][] // 每一页的element数据
}

export interface IElementList {
  header?: IHeaderFooterOption // 页眉数据
  body?: IBodyOption // 正文数据
  footer?: IHeaderFooterOption // 页脚数据
  [key: string]: any
}

export interface IDrawPagePayload {
  elementList?: IElement[] // elment数据
  pageNo?: number // 绘制的页数
}
