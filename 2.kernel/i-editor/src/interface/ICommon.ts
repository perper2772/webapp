/*
 * @Author: actor
 * @Date: 2024-10-14 16:45:31
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-14 16:30:01
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\ICommon.ts
 * @Description: 公共常量的配置约束
 */
export interface ILabelValue {
  label?: string | number // label名称(展示)
  value?: string | number // 选中值
}

export interface IWidthHeight {
  defaultWidth?: number // 默认宽度(PX)
  width?: number // 宽度(PX)
  height?: number // 高度(PX)
  surplusWidth?: number // 剩余宽度(PX)
}

export interface IConstant extends IWidthHeight {
  name?: string // 名称
  rate?: number // mm和px转换率
  isDivideLine?: boolean // 分组分界线的标识(比如：下拉选项某一组区分隔开用横线标识划分)
}
