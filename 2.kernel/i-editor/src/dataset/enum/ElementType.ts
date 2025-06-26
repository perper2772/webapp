/*
 * @Author: actor
 * @Date: 2024-10-14 14:47:18
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-25 18:17:24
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
  PAGE_DIRECTION = 'pageDirection', // 纸张方向
  PAGE_SIZE = 'pageSize', // 纸张大小
  PAGE_MARGIN = 'pageMargin', // 纸张边距
  PAGE_BREAK = 'pageBreak', // 分页符
  TEXTAREA = 'textarea', // 多行文本输入框(编辑区)
  CHECKBOX = 'checkbox', // 复选框
  RADIO = 'radio', // 单选框
  BLOCK = 'block', // 块级元素
  LINE_BLOCK = 'lineBlock', // 行类块级元素
  DIALOG = 'dialog', // 弹框
  FILE = 'file', // 文件
  EDIT = 'edit', // 编辑
  MENSTRUAL_HISTORY = 'menstrualHistory', // 月经史
  TOOTH_POSITION = 'toothPosition', // 牙位图
  FETAL_HEART_POSITION = 'fetalHeartPosition', // 胎心位置
  SPECIAL_SYMBOL = 'specialSymbol', // 特殊符号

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
  NONE = 'none', // 无边框
}

export enum BorderPosition {
  INSIDE_BORDER = 'inside_border', // 内边框（只要针对表格）
  OUTSIDE_BORDER = 'outside_border', // 外边框（只要针对表格）
  TOP = 'top', // 上边框
  BOTTOM = 'bottom', // 下边框
  LEFT = 'left', // 左边框
  RIGHT = 'right', // 右边框
}
export enum RightClickOperation {
  UNDO = 'undo', // 撤销
  REDO = 'redo', // 重做
  SELECT_ALL = 'selectAll', // 全选
  COPY = 'copy', // 复制
  SHEAR = 'shear', // 剪切
  PASTE = 'paste', // 粘贴
}

export enum TableInsertion {
  INSERT_TOP_MORE_ROW = 'insertTopMoreRow', // 表格上方插入多行
  INSERT_BOTTOM_MORE_ROW = 'insertBottomMoreRow', // 表格下方插入多行
  INSERT_BOTTOM_ROW = 'insertBottomRow', // 表格下方插入一行
  INSERT_TOP_ROW = 'insertTopRow', // 表格上方插入一行
  INSERT_RIGHT_COL = 'inserRightCol', // 表格右侧插入一列
  INSERT_LEFT_COL = 'insertLeftCol', // 表格左侧插入一列
  INSERT_LEFT_MORE_COL = 'insertLeftMoreCol', // 表格左侧插入多列
  INSERT_RIGHT_MORE_COL = 'inserRightMoreCol', // 表格右侧插入多列
}
export enum FormMerging {
  MERG = 'merge', // 合并
  MERGE_BOTTOM = 'mergeBottom', // 表格向下合并
  MERGE_Right = 'mergeRight', // 表格向右合并
  TABLE_MERGE_CELL = 'tableMergeCell', // 表格合并单元格
  TABLE_CANCEL_MERGE_CELL = 'tableCancelMergeCell', // 表格取消合并单元格
}

export enum TableBorders {
  TABLE_All_BORDER = 'tableAllBorder', // 表格所有边框
  TABLE_NO_BORDER = 'tableNoBorder', // 表格无边框
  TABLE_OUTSIDE_BORDER = 'tableOutsideBorder', // 表格外边框
  TABLE_INSIDE_BORDER = 'tableInsideBorder', // 表格内边框
  TABLE_CELL_BORDER = 'tableCellBorder', // 表格单元格外边框
  TABLE_TOP_BORDER = 'tableTopBorder', // 表格上边框
  TABLE_BOTTOM_BORDER = 'tableBottomBorder', // 表格下边框
  TABLE_LEFT_BORDER = 'tableLeftBorder', // 表格左边框
  TABLE_RIGHT_BORDER = 'tableRightBorder', // 表格右边框
}

export enum TableLine {
  TABLE_INSIDE_LINE = 'tableInside', // 表格内线
  TABLE_FORWARD_SLASH_LINE = 'tableForwardSlashLine', // 表格正斜线
  TABLE_BACK_SLASH_LINE = 'tableBackslashLine', // 表格反斜线
  TABLE_MIDDLE_FORWARD_SLASH_LINE = 'tableMiddleForwardSlashLine', // 表格正中斜线
  TABLE_MIDDLE_BACKSLASH_LINE = 'tableMiddleBackslashLine', // 表格反中斜线
  TOP_RIGHT_DOUBLE_LINE = 'topRightDoubleLine', // 表格右上双斜线
  BOTTOM_RIGHT_DOUBLE_LINE = 'bottomRightDoubleLine', // 表格右下双斜线
  BOTTOM_LEFT_DOUBLE_LINE = 'bottomLeftDoubleLine', // 表格左下双斜线
  TOP_LEFT_DOUBLE_LINE = 'topLeftDoubleLine', // 表格左上双斜线
}
export enum TableDeletion {
  DELETE_TABLE = 'deleteTable', // 删除表格
  DELETE_TABLE_ROW = 'deleteTableRow', // 删除表格行
  DELETE_TABLE_COL = 'deleteTableCol', // 删除表格列
  CLEAR_TABLE_CELL = 'clearTableCell', // 清空表格单元格
}
