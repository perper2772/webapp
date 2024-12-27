/*
 * @Author: actor
 * @Date: 2024-10-14 16:45:31
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-24 13:44:50
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IPaperConfig.ts
 * @Description: 纸张配置
 */
import { ILabelValue, IConstant } from './ICommon'

export interface IPaperOption extends ILabelValue, IConstant {
  marginTop?: number // 上边距尺寸
  marginBottom?: number // 下边距尺寸
  marginLeft?: number // 左边距尺寸
  marginRight?: number // 右边距尺寸
}

export interface ICurrentPaper extends IPaperOption {
  direction?: ILabelValue // 纵横向
  margin?: IPaperOption // 边距值
  // headerHeight: number                                     // 页眉高度
  // footerHeight: number                                     // 页脚高度
  // headerMaxHeight?: number // 页眉最大高度
  // footerMaxHeight?: number // 页脚最大高度
}

export interface IPaperConfig {
  currentPaper: ICurrentPaper // 当前默认的纸张
  direction: IPaperOption[] // 纸张方向选择数据
  szie: IPaperOption[] // 纸张尺寸大小选择数据
  margin: IPaperOption[] // 纸张边距选择数据
}
