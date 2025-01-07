/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-03 13:51:06
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-06 10:52:47
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IPopupData.TS
 * @Description: 下拉弹出框数据配置
 */
export interface IPopUp {
  visible: boolean
  title?: string
  width?: string
  height?: string
  button?: boolean
  buttonText?: string
}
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
