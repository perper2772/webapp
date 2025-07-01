/*
 * @Author: actor
 * @Date: 2024-10-14 16:45:31
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-17 14:53:01
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IToolBar.ts
 * @Description: 工具配置
 */

import { ILabelValue } from './ICommon'
import { IPaperOption } from './IPaperConfig'

export interface IToolBar extends ILabelValue, IPaperOption {
  icon?: string // 图标
  type?: string // 操作类型(例如: 触发下拉框组件， 弹窗组件。。。)
  elementType?: string // 当前元素的标识类型（例如：是文本框，下拉框。。。）
  children?: any // 子集元素
  keyboard?: string // 快捷键
  isRightPartLine?: boolean // 右侧分割线
  isBottomPartLine?: boolean // 下侧分割线
  width?: number // 宽度
  columnNumber?: number // 列数
  forbidden?: boolean //禁用 默认false
  num?: number // 数目，例如 插入多行时  表示
  action?: string // 工具栏目操作的类型
  editType?: string // 编辑操作的类型
}

export interface IEditorToolBar extends IToolBar {
  children?: IToolBar[] // 子集元素
}
