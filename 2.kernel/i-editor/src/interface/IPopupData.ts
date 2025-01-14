/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-03 13:51:06
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-14 10:13:43
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IPopupData.TS
 * @Description: 操作数据配置
 */

// 弹窗数据配置
export interface IPopUp {
  visible: boolean
  title?: string
  width?: string
  height?: string
  button?: boolean
  buttonText?: string
  elementType?: string
  top?: string
  data?: any
}
// 下拉框数据
export interface IDropDownBox {
  modelValue: boolean //是否显示
  data?: Array<any> //数据
  label?: string //标签
  value?: string //值
  width?: string //宽度
  columnNumber?: number //列数
  mousePosition?: any //鼠标位置
  labelStyle?: any //标签样式
  style?: any //样式
}

// 文本框数据配置
export interface ITextInput {
  code: string // 标识
  value: string // 对应的值
  defaultValue: string // 默认值
  placeholder: string // 描述值
  controlId: string // 控件ID(需要特顶设，传给编辑器会随机动态生成)
  controlType: number // 文本框类型， 1花括号， 2中括号
  editHandleType: string // 操作的类型
}
//时间选择数据配置
export interface IdateInput {
  layout?: string
  value?: string
}
//签名配置
export interface ISignature {
  width?: number
  height?: number
  value?: string
}

// 选择数据通用配置
export interface IOptionsType {
  label?: string
  value?: string
}
