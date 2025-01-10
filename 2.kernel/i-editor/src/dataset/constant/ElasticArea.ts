/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-10 11:16:16
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-10 17:04:45
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\ElasticArea.ts
 * @Description: 弹窗内容区默认数据
 */
import { ITextInput, IOptionsType, IdateInput } from '../../interface/IPopupData'

//文本框数据
export const textInput: ITextInput = {
  default: '',
  TextInputType: '',
}
export const textInputOptions: IOptionsType[] = [
  { label: '花括号', value: '{}' },
  { label: '中括号', value: '[]' },
  { label: '圆括号', value: '()' },
]

//时间选择框数据
export const dateInput: IdateInput = {
  layout: '',
  value: '',
}
//时间格式
export const dateLayout: IOptionsType[] = [
  { label: 'yyyy年MM月dd日 HH时mm分ss秒', value: 'yyyy年MM月dd日 HH时mm分ss秒' },
  { label: 'yyyy年MM月dd日 HH时mm分', value: 'yyyy年MM月dd日 HH时mm分' },
  { label: 'yyyy年MM月dd日 HH时', value: 'yyyy年MM月dd日 HH时' },
  { label: 'yyyy年MM月dd日', value: 'yyyy年MM月dd日' },
  { label: 'yyyy年MM月', value: 'yyyy年MM月' },
  { label: 'MM月dd日', value: 'MM月dd日' },
  { label: 'yyyy-MM-dd HH:mm:ss', value: 'yyyy-MM-dd HH:mm:ss' },
  { label: 'yyyy-MM-dd HH:mm', value: 'yyyy-MM-dd HH:mm' },
  { label: 'yyyy-MM-dd', value: 'yyyy-MM-dd' },
  { label: 'yyyy-MM', value: 'yyyy-MM' },
  { label: 'MM-dd', value: 'MM-dd' },
  { label: 'yyyy/MM/dd HH:mm:ss', value: 'yyyy/MM/dd HH:mm:ss' },
  { label: 'yyyy/MM/dd HH:mm', value: 'yyyy/MM/dd HH:mm' },
  { label: 'yyyy/MM/dd', value: 'yyyy/MM/dd' },
  { label: 'yyyy/MM', value: 'yyyy/MM' },
  { label: 'MM/dd', value: 'MM/dd' },
]
