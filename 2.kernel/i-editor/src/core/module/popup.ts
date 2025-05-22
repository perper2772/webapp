/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-03 13:48:44
 * @LastEditors: actor
 * @LastEditTime: 2025-05-12 16:34:46
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\module\popup.ts
 * @Description: 下拉框、弹出框、侧边栏数据操作
 */
import { IsideConfigForm, IPopUp, IDropDownBox } from '../../interface/IPopupData'
import { popUp, sideConfigForm, dropDownBoxs, resetConfigAttr } from '../../dataset/constant/PopupData'
import { ElementType } from '../../dataset/enum/ElementType'
import { textdateInput, textImageInput } from '../../dataset/constant/ElasticArea' // 引入默认数据
import { EventType } from '../../dataset/enum/EventType'
import EditorInstance from '../../editor/Index'
import { CONTROL_TYPE } from '../../dataset/constant/Common'
// 修改弹出框数据
export const alterpopUp = (value: IPopUp) => {
  Object.assign(popUp, value)
}
//插入编辑器
export const initialization = (value: IsideConfigForm) => {
  if (value.modelValue) {
    EditorInstance().getInsertNewData().insertAfterData(value.data, EventType.INSERT_ELMENT)
  }
}
export const initializations = (value: IsideConfigForm) => {
  EditorInstance().getInsertNewData().insertAfterData(value.data, EventType.INSERT_ELMENT)
}
//侧边栏编辑
export const sideConfigFormUp = (value: IsideConfigForm) => {
  Object.assign(sideConfigForm, value)
}
export const sideConfirmUp = () => {
  if (sideConfigForm.data.controlType === CONTROL_TYPE.TYPE2) {
    Object.assign(sideConfigForm.data, resetConfigAttr)
  }
  EditorInstance().getEditData().editElementArr(sideConfigForm.data)
  // sideConfigFormUp({
  //   modelValue: false,
  //   data: {},
  // })
}
// 弹出框确定
export const popUpConfirmed = () => {
  if (ElementType.DATE == popUp.elementType) {
    // 选择时间确定
    initialization({
      modelValue: true,
      data: { ...popUp.data, defaultValue: popUp.data.value },
      elementType: popUp.elementType,
    })
  } else if (ElementType.IMAGE == popUp.elementType || ElementType.SIGNATURE == popUp.elementType) {
    // 选择图片
    initialization({
      modelValue: true,
      data: { ...popUp.data },
      elementType: popUp.elementType,
    })
  } else {
    initialization({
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
