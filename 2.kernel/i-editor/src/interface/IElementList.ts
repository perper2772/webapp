/*
 * @Author: actor
 * @Date: 2024-10-14 14:47:18
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-22 17:04:29
 * @FilePath: \wos-web\2.kernel\i-editor\src\interface\IElementList.ts
 * @Description: 编辑画图的数据(canvas的页面内容)
 */
import { IWidthHeight } from './ICommon'

type Base64Image = any & {
  isBase64Image: true
}

export interface IAscentAndDescent {
  ascent?: number // 上升的距离（文本顶部到行框顶部的距离）
  // descent?: number // 下降的距离（文本底部到行框底部的距离）
  isZeroWidth?: boolean // 当前元素是否实际占用画布的宽度（主要用于判断有咩有超过最大宽度）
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
  isCode?: boolean // 那个值作为显示（在配置公共标识的时候， 选择的时候，数据中有isCode字段，然后知晓是显示name的值还是code的值）
  interlinkKey?: string[] // 控件有关联的字段字符串数组（修改当前控件时同时需要修改对应字段的name和code）
  valueAttr?: any // 绑定值的属性，一般是一个对象，包含当前数据的name和code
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
  option?: any // 选项值
  selectValue?: string // 单选框 和 复选框 被选中后存的值'["选项1"]'
  isSelectIcon?: boolean // 单选框 和 复选框 选框框框标识
  isSelect?: boolean // 单选框 和 复选框 是否被选中（true被选中，false未选中）
  selectGroupId?: string // 单选框和多选框 控件中 每一组的组id(那些选项是一组的)
  diffMinWidth?: number // 记录控件的事件宽度与最小宽度的差值
  eventAttr?: string | string[] // 事件属性 和 表格每列对应的时间属性

  // component?: string // 组件种类(比如有序列表，无序列表，签名图片，牙位图片...)
  colgroup?: IWidthHeight[] // 表格的宽度
  trArr?: any // 表格的行内容
  columns?: string[] // 表格列对应渲染的字段
  tableStartLoadingRowIndex?: number // 通过数据动态加载循环表格，从第几行开始循环加载（如果不存在的时候，就从第1行）(最小值为1)

  tempIndex?: number // 文书索引号（主要来区分多个文书的数据合并到body，来区分那一块的数据是哪一个文书的）
  [key: string]: any
}

export interface IRowList extends IWidthHeight, IAscentAndDescent {
  elementList?: IElement[] // elment数据
  // elementLists?: IElement[] // elment数据
  textAlign?: string // 当前行对齐方式
  renderCoordinate?: any // 保存当前行数据的页数和y轴位置
  rowI?: number // 行的索引
}

export interface IHeaderBodyFooterOption extends IRowList {
  rowList?: IRowList[] // 每一行的数据
}

export interface IElementList {
  header?: IHeaderBodyFooterOption // 页眉数据
  body?: IHeaderBodyFooterOption // 正文数据
  footer?: IHeaderBodyFooterOption // 页脚数据
  [key: string]: any
}

export interface IDrawPagePayload {
  elementList?: IElement[] // elment数据
  pageNo?: number // 绘制的页数
}
export interface ICursorElement {
  inComponent?: boolean //是否组件内
  optionsType?: number // 1:小括号 2: 大括号,0正文区域
  inheritedStyle?: IElement //继承的样式
  inheritedTableStyle?: IElement //表格继承的属性配置
  elementIndex?: number //索引
  zoneWidth?: number //宽度
}
//表格单元格数据配置
export interface ITableCell {
  borderType?: string //边框类型
  specialLine?: string //单元格内特殊线条
  borderPosition?: string //边框位置如：上边框等
  merged?: string //边框位置如：上边框等
  elementList?: IElement[] //边框位置如：上边框等
}
