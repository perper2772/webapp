/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-03 11:55:13
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-10 15:09:29
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\popupData.ts
 * @Description:下拉弹出框数据定义
 */
import { IPopUp, IDropDownBox } from '../../interface/IPopupData'
import { reactive } from 'vue'

// 弹出框数据定义
const popUp: IPopUp = reactive({
  visible: false,
  title: '测试',
  width: '400px',
  height: '300px',
  button: true,
  buttonText: '确定',
  elementType: '',
  data: {},
})

// 下拉框数据定义
const dropDownBoxs: IDropDownBox = reactive({
  modelValue: false,
  data: [],
  label: '下拉框',
  value: '',
  width: '100px',
  columnNumber: 1,
  mousePosition: {},
  labelStyle: {},
  style: {},
})

// 修改弹出框数据
export const alterpopUp = (value: IPopUp) => {
  popUp.visible = false
  setTimeout(() => {
    Object.assign(popUp, value)
  }, 10)
}

// 修改下拉框数据
export const alterDropDownBoxs = (value: IDropDownBox) => {
  dropDownBoxs.modelValue = false
  setTimeout(() => {
    Object.assign(dropDownBoxs, value)
  }, 10)
}
//  隐藏弹出框和数据下拉框
export const conceal = () => {
  popUp.visible = false
  dropDownBoxs.modelValue = false
}

// 导出数据
export { dropDownBoxs, popUp }
