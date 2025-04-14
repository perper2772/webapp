/*
 * @Author: actor
 * @Date: 2025-01-21 17:12:14
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-02-21 14:31:30
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IPosition.ts
 * @Description: 相关的位置和高度
 */
export interface IPosition {
  // headerOffsetX: number // 页眉数据绘制X轴的起始点 (相当于左边距)
  // headerOffsetY: number // 页眉数据绘制Y轴的起始点
  // headerHeight: number // 页眉的高度
  // bodyOffsetX: number // 正文数据绘制X轴的起始点 (相当于左边距)
  // bodyOffsetY: number // 正文数据绘制Y轴的起始点
  // bodyHeight: number // 正文的高度
  // footerOffsetX: number // 页脚数据绘制X轴的起始点 (相当于左边距)
  // footerOffsetY: number // 页脚数据绘制Y轴的起始点
  // footerHeight: number // 页脚的高度
  offsetX: number // 数据绘制X轴的起始点 (相当于左边距)
  minTopBottomMargin: number // 上下最小的边界
  headerHeight: number // 页眉的高度
  bodyHeight: number // 正文的高度
  footerHeight: number // 页脚的高度
}
