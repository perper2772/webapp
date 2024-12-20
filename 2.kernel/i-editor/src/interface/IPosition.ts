export interface IPosition {
  headerOffsetX: number // 页眉数据绘制X轴的起始点 (相当于左边距)
  headerOffsetY: number // 页眉数据绘制Y轴的起始点
  headerHeight: number // 页眉的高度
  bodyOffsetX: number // 正文数据绘制X轴的起始点 (相当于左边距)
  bodyOffsetY: number // 正文数据绘制Y轴的起始点
  bodyHeight: number // 正文的高度
  footerOffsetX: number // 页脚数据绘制X轴的起始点 (相当于左边距)
  footerOffsetY: number // 页脚数据绘制Y轴的起始点
  footerHeight: number // 页脚的高度
}
