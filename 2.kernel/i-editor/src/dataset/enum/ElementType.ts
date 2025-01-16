/*
 * @Author: actor
 * @Date: 2024-10-14 14:47:18
 * @email: 395593455@qq.com
<<<<<<< HEAD
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-15 16:54:19
=======
 * @LastEditors: actor
 * @LastEditTime: 2025-01-15 18:39:50
>>>>>>> fe667f9935fedb75566f22da4f461045977fb3ac
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\enum\ElementType.ts
 * @Description: 绘制canvas节点的类型
 */
export enum ElementType {
  INPUT = 'input', // 文本框
  DROP_DOWN_BOX = 'dropDownBox', // 下拉框
  DATE = 'date', // 日期
  TEXT = 'text', // 文本文字
  IMAGE = 'image', // 图片
  BAR_CODE = 'barCode', //条形码
  QR_CODE = 'qrCode', //二维码
  TABLE = 'table', // 表格
  HYPER_LINK = 'hyperLink', // 超链接
  SUPER = 'super', // 上标
  SUB = 'sub', // 下标
  SEPARATOR = 'separator', // 分隔符(横线)
  PAGE_BREAK = 'pageBreak', // 分页符
  TEXTAREA = 'textarea', // 多行文本输入框(编辑区)
  CHECKBOX = 'checkbox', // 复选框
  RADIO = 'radio', // 单选框
  BLOCK = 'block', // 块级元素
  LINE_BLOCK = 'lineBlock', // 行类块级元素
  DIALOG = 'dialog', // 弹框
  FILE = 'file', // 文件
  EDIT = 'edit', // 编辑

  CONTROL = 'control', // 功能控件
  CHECKBOX_GROUP = 'checkboxGroup', // 复选框组
  RADIO_GROUP = 'radioGroup', // 单选框组
  SIGNATURE = 'signature', // 签名
  PH_SYMBOL = 'phSymbol', // 占位符号， 例如：控件的{ }等

  FONT_COLOR = 'fontColor', //字体颜色
  BACK_COLOR = 'backColor', //背景颜色
  LIST = 'list', // 列表
  UL = 'ul', // 有序列表
  OL = 'ol', // 无序列表

  EXPRESSION = 'expression', // 表达式（例如体温单， 月经史等之类的）
  TOOTH = 'tooth', // 牙位图
  MENSTRUAL = 'menstrual', // 月经图
  FETUS = 'fetus', // 胎位图
}

export enum editHandleType {
  DROP_DOWN = 'dropDown', // 下拉框（指可以有option类的选择下拉框）
  DIALOG = 'dialog', // 弹框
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
  DASHED = 'dashed', // 虚线
  DOTTED = 'dotted', // 点线
  DOUBLE = 'double', // 双线
  INSIDE_BORDER = 'inside_border', // 内边框（只要针对表格）
  OUTSIDE_BORDER = 'outside_border', // 外边框（只要针对表格）
  NONE = 'none', // 无边框
}

export enum BorderPosition {
  TOP = 'top', // 上边框
  BOTTOM = 'bottom', // 下边框
  LEFT = 'left', // 左边框
  RIGHT = 'right', // 右边框
}
