/*
 * @Author: actor
 * @Date: 2024-10-14 14:47:18
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-10 09:48:34
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\enum\ElementType.ts
 * @Description: 绘制canvas节点的类型
 */
export enum ElementType {
  TEXT = 'text', // 文本文字
  IMAGE = 'image', // 图片
  TABLE = 'table', // 表格
  HYPER_LINK = 'hyperLink', // 超链接
  SUPER = 'super', // 上标
  SUB = 'sub', // 下标
  SEPARATOR = 'separator', // 分隔符(横线)
  PAGE_BREAK = 'pageBreak', // 分页符
  INPUT = 'input', // 文本输入框
  TEXTAREA = 'textarea', // 多行文本输入框(编辑区)
  CHECKBOX = 'checkbox', // 复选框
  RADIO = 'radio', // 单选框
  DATE = 'date', // 日期
  BLOCK = 'block', // 块级元素
  LINE_BLOCK = 'lineBlock', // 行类块级元素
  LIST = 'list', // 列表
  DROP_DOWN = 'dropDown', // 下拉框（指可以有option类的选择下拉框）
  DIALOG = 'dialog', // 弹框
  FILE = 'file', // 文件
  EDIT = 'edit', // 编辑
  CONTROL = 'control', // 功能控件
  EXPRESSION = 'expression', // 表达式（例如体温单， 月经史等之类的）
  PH_SYMBOL = 'phSymbol', // 占位符号， 例如：控件的{ }等
}
export enum editHandleType {
  DROP_DOWN = 'dropDown', // 下拉框（指可以有option类的选择下拉框）
  DIALOG = 'dialog', // 弹框
  FILE = 'file', // 文件
  EDIT = 'edit', // 编辑
  CONTROL = 'control', // 功能控件
  EXPRESSION = 'expression', // 表达式（例如体温单， 月经史等之类的）
  TABLE = 'table', // 表格
}
export enum Component {
  UL = 'ul', // 有序列表
  OL = 'ol', // 无序列表
  CHECKBOX_GROUP = 'checkboxGroup', // 复选框组
  RADIO_GROUP = 'radioGroup', // 单选框组
  SIGNATURE = 'signature', // 签名
  TOOTH = 'tooth', // 牙位图
  MENSTRUAL = 'menstrual', // 月经图
  FETUS = 'fetus', // 胎位图
}

export enum textAlign {
  LEFT = 'left', // 左对齐
  RIGHT = 'right', // 右对齐
  CENTER = 'center', // 居中对齐
  END = 'end', // 两端对齐
  SPACE_AROUND = 'spaceAround', // 分散对齐
}

export enum BorderType {
  SOLID = 'solid', // 实线
  INSIDE_BORDER = 'inside_border', // 内边框
  OUTSIDE_BORDER = 'outside_border', // 外边框
  DASHED = 'dashed', // 虚线
  NONE = 'none', // 无边框
}

export enum BorderPosition {
  TOP = 'top_border', // 上边框
  BOTTOM = 'bottom_border', // 下边框
  LEFT = 'left_border', // 左边框
  RIGHT = 'right_border', // 右边框
}
