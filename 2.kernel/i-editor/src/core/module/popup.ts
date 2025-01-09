/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-03 13:48:44
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-06 10:10:28
 * @FilePath: \webapp\2.kernel\i-editor\src\core\module\popup.ts
 * @Description: 下拉弹出框模块类
 */
import { IPopUp, IDropDownBox } from '../../interface/IPopupData'
import { alterpopUp, alterDropDownBoxs } from '../../dataset/constant/PopupData'

export function dropDownBoxShow(value: IDropDownBox) {
  alterDropDownBoxs(value)
}
