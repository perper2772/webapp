/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-03 13:51:06
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-13 17:38:06
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IPopupData.TS
 * @Description: 下拉弹出框数据配置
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
// 弹窗文本框数据配置
export interface ITextInput {
  default?: string
  description?: string
  TextInputType?: string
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
