/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-03 13:48:44
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-15 16:09:17
 * @FilePath: \webapp\2.kernel\i-editor\src\core\module\popup.ts
 * @Description: 下拉框、弹出框、侧边栏数据操作
 */
import { IsideConfigForm, IPopUp, IDropDownBox } from '../../interface/IPopupData'
import { popUp, sideConfigForm, dropDownBoxs } from '../../dataset/constant/PopupData'
import { ElementType } from '../../dataset/enum/ElementType'
import { textdateInput, textImageInput } from '../../dataset/constant/ElasticArea' // 引入默认数据
// 修改弹出框数据
export const alterpopUp = (value: IPopUp) => {
  Object.assign(popUp, value)
}
export const sideConfigFormUp = (value: IsideConfigForm) => {
  Object.assign(sideConfigForm, value)
  if (value.modelValue) {
    console.log('侧边框数据:', value)
  }
}
export const popUpConfirmed = () => {
  console.log('确定数据', popUp) // 根据 PopUp.elementType 进行处理数据
  if (ElementType.DATE == popUp.elementType) {
    // 选择时间确定
    sideConfigFormUp({
      modelValue: true,
      data: { ...textdateInput, ...{ defaultValue: popUp.data.value, format: popUp.data.format } },
      elementType: popUp.elementType,
    })
  } else if (ElementType.IMAGE == popUp.elementType) {
    // 选择时间确定
    sideConfigFormUp({
      modelValue: true,
      data: { ...textImageInput },
      elementType: popUp.elementType,
    })
  } else {
    sideConfigFormUp({
      modelValue: false,
      data: {},
      elementType: popUp.elementType,
    })
  }
}
// 初始化弹出框数据
export const dataRecovery = () => {
  let value = {
    visible: false,
    title: '',
    width: '300px',
    height: 'auto',
    top: '20%',
    button: true,
    buttonText: '确定',
  }
  setTimeout(() => {
    Object.assign(popUp, value)
  }, 100)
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
  dropDownBoxs.modelValue = false
  dataRecovery()
}
