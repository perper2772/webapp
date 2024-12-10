export interface IToolBar {
  name?: string // 名称
  icon?: string // 图标
  type?: string // 类型
  children?: any // 子集元素
  keyboard?: string // 快捷键
  isRightPartLine?: boolean // 右侧分割线
}

export interface IEditorToolBar extends IToolBar {
  children?: IToolBar[] // 子集元素
}
