/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-05 11:16:48
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\core\frame\PaperSize.ts
 * @Description: 纸张相对于的规格
 */
import { ICurrentPaper, IPaperOption } from '../../interface/IPaperConfig'
import { IEditorConfig } from '../../interface/IEditor'
import { PaperDirection } from '../../dataset/enum/Editor'

// 返回对应纸张方向的宽度
export const getDirectionWidth = (flag: IEditorConfig): number => {
  let curPaper: ICurrentPaper = flag.currentPaper!
  return Math.floor(curPaper.direction.value === PaperDirection.VERTICAL ? curPaper.width! : curPaper.height!)
}

// 返回对应纸张方向的高度
export const getDirectionHeight = (flag: IEditorConfig): number => {
  let curPaper: ICurrentPaper = flag.currentPaper!
  return Math.floor(curPaper.direction.value === PaperDirection.VERTICAL ? curPaper.height! : curPaper.width!)
}

// 返回缩放比例下的宽度
export const getWidth = (flag: IEditorConfig): number => {
  return Math.floor(getDirectionWidth(flag) * flag.scale!)
}

// 返回缩放比例下的高度
export const getHeight = (flag: IEditorConfig): number => {
  return Math.floor(getDirectionHeight(flag) * flag.scale!)
}

// 返回内容绘制区域的宽度
export const getInnerWidth = (flag: IEditorConfig): number => {
  const width: number = getWidth(flag),
    margin: IPaperOption = flag.currentPaper?.margin!
  return Math.floor((width - margin.marginLeft! - margin.marginRight!) * flag.scale!)
}

// 返回内容绘制区域的高度
export const getInnerHeight = (flag: IEditorConfig): number => {
  const height: number = getHeight(flag),
    margin: IPaperOption = flag.currentPaper?.margin!
  return Math.floor((height - margin.marginTop! - margin.marginBottom!) * flag.scale!)
}

// 返回设备的像素比
export const getPagePixelRatio = (): number => {
  return window.devicePixelRatio
}

// 返回纸张四个角边界的大小
export const getMarginIndicatorSize = (flag: IEditorConfig): number => {
  return flag.marginIndicatorSize! * flag.scale!
}
