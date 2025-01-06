/*
 * @Author: actor
 * @Date: 2024-10-14 16:45:31
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-31 16:38:41
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IToolBar.ts
 * @Description: 工具配置
 */

import { ILabelValue } from './ICommon'
export interface IToolBar extends ILabelValue {
  icon?: string // 图标
  type?: string // 类型
  children?: any // 子集元素
  keyboard?: string // 快捷键
  isRightPartLine?: boolean // 右侧分割线
  isBottomPartLine?: boolean // 下侧分割线
  width?: string // 宽度
  columnNumber?: number // 列数
}

export interface IEditorToolBar extends IToolBar {
  children?: IToolBar[] // 子集元素
}
