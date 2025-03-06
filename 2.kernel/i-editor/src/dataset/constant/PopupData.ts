/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-03 11:55:13
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-16 14:31:05
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\popupData.ts
 * @Description:下拉弹出框数据定义
 */
import { IPopUp, IDropDownBox, IsideConfigForm } from '../../interface/IPopupData'

import { reactive } from 'vue'

// 弹出框数据定义
const popUp: IPopUp = reactive({
  visible: false,
  title: '测试',
  width: '300px',
  height: 'auto',
  top: '20%',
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
// 侧边配置表单定义
const sideConfigForm: IsideConfigForm = reactive({
  modelValue: false,
  data: {},
  elementType: '',
})

// 导出数据
export { dropDownBoxs, popUp, sideConfigForm }
