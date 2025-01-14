/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-10 11:16:16
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-14 10:08:47
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\ElasticArea.ts
 * @Description: 弹窗内容区默认数据
 */
import { ITextInput, IOptionsType, IdateInput, ISignature } from '../../interface/IPopupData'

//文本框数据
const textInput: ITextInput = {
  code: '', // 标识
  value: '', // 对应的值
  defaultValue: '', // 默认值
  placeholder: '', // 描述值
  controlId: '', // 控件ID(需要特顶设，传给编辑器会随机动态生成)
  controlType: 1, // 文本框类型， 1花括号， 2中括号
  editHandleType: '', // 操作的类型
}
//文本框类型选项数据
const textInputOptions: IOptionsType[] = [
  { label: '{}', value: '1' },
  { label: '「」', value: '2' },
]

//时间选择框数据
const dateInput: IdateInput = {
  layout: '',
  value: '',
}
//签名数据,图片数据
const Signature: ISignature = {
  width: 0,
  height: 0,
  value: '',
}
//时间格式
const dateLayout: IOptionsType[] = [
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
export { textInput, textInputOptions, dateInput, Signature, dateLayout }
