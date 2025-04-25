/*
 * @Author: actor
 * @Date: 2024-12-09 11:58:12
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-25 18:14:31
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\enum\IconClass.ts
 * @Description: 图标数据
 */
export enum File {}

export enum IconClass {
  SAVE = 'save', // 保存
  FILE = 'file', // 文件
  TEMPLATE = 'template', // 选择模版
  EDIT = 'edit', // 编辑
  NEW_ADD_TEMPLATE = 'newAddTemplate', // 新建模板
  REMOVE_TEMPLATE = 'removeTemplate', // 删除模板
  PAPER_SIZE = 'paperSize', // 纸张大小
  PAPER_ORIENTATION = 'paperOrientation', // 纸张方向
  SET_CONTINUE_PRINT = 'setContinuePrint', // 续打设置
  PRINT_PREVIEW = 'printPreview', // 打印预览
  PRINT = 'print', // 打印
  PAGE_MARGIN = 'pageMargin', // 页边距
  PAPE_HEADER = 'pageHeader', // 页眉
  PAPE_FOOTER = 'pageFooter', // 页脚
  FEATURE = 'feature', // 功能
  EXPRESSION = 'medicalExpression', // 医学表达式
  MEDICAL_RECORD_MARK = 'medicalRecordMark', // 病历留痕
  HYPER_LINK = 'hyperlink', // 超链接
  POSTIL = 'postil', // 批注
  FULL_SCREEN = 'fullScreen', // 全屏
  EXIT_FULL_SCREEN = 'exitFullScreen', // 退出全屏
  MARK = 'mark', // 文档水印
  REVISE = 'revise', // 修订
  IMPORT_EXPORT = 'importExport', // 导入导出

  TABLE = 'table', // 表格
  DELETE_TABLE = 'deleteTable', // 删除表格
  DELETE_TABLE_ROW = 'deleteTableRow', // 删除表格行
  DELETE_TABLE_COL = 'deleteTableCol', // 删除表格列
  TABLE_All_BORDER = 'tableAllBorder', // 表格所有边框
  TABLE_NO_BORDER = 'tableNoBorder', // 表格无边框
  TABLE_OUTSIDE_BORDER = 'tableOutsideBorder', // 表格外边框
  TABLE_INSIDE_BORDER = 'tableInsideBorder', // 表格内边框
  TABLE_CELL_BORDER = 'tableCellBorder', // 表格单元格外边框
  TABLE_TOP_BORDER = 'tableTopBorder', // 表格上边框
  TABLE_BOTTOM_BORDER = 'tableBottomBorder', // 表格下边框
  TABLE_LEFT_BORDER = 'tableLeftBorder', // 表格左边框
  TABLE_RIGHT_BORDER = 'tableRightBorder', // 表格右边框

  TABLE_FORWARD_SLASH_LINE = 'tableForwardSlashLine', // 表格正斜线
  TABLE_BACK_SLASH_LINE = 'tableBackslashLine', // 表格反斜线
  TABLE_MIDDLE_FORWARD_SLASH_LINE = 'tableMiddleForwardSlashLine', // 表格正中斜线
  TABLE_MIDDLE_BACKSLASH_LINE = 'tableMiddleBackslashLine', // 表格反中斜线
  TOP_RIGHT_DOUBLE_LINE = 'topRightDoubleLine', // 表格右上双斜线
  BOTTOM_RIGHT_DOUBLE_LINE = 'bottomRightDoubleLine', // 表格右下双斜线
  BOTTOM_LEFT_DOUBLE_LINE = 'bottomLeftDoubleLine', // 表格左下双斜线
  TOP_LEFT_DOUBLE_LINE = 'topLeftDoubleLine', // 表格左上双斜线

  INSERT_TOP_MORE_ROW = 'insertTopMoreRow', // 表格上方插入多行
  INSERT_BOTTOM_MORE_ROW = 'insertBottomMoreRow', // 表格下方插入多行
  INSERT_BOTTOM_ROW = 'insertBottomRow', // 表格下方插入一行
  INSERT_TOP_ROW = 'insertTopRow', // 表格上方插入一行
  INSERT_RIGHT_COL = 'inserRightCol', // 表格右侧插入一列
  INSERT_LEFT_COL = 'insertLeftCol', // 表格左侧插入一列
  INSERT_LEFT_MORE_COL = 'insertLeftMoreCol', // 表格左侧插入多列
  INSERT_RIGHT_MORE_COL = 'inserRightMoreCol', // 表格右侧插入多列

  MERGE_BOTTOM = 'mergeBottom', // 表格向下合并
  MERGE_Right = 'mergeRight', // 表格向右合并
  TABLE_MERGE_CELL = 'tableMergeCell', // 表格合并单元格
  TABLE_CANCEL_MERGE_CELL = 'tableCancelMergeCell', // 表格取消合并单元格

  CLEAR_TABLE_CELL = 'clearTableCell', // 清空表格单元格

  TABLE_VERTICAL_TOP = 'tableVerticalTop', // 表格顶端对齐
  TABLE_VERTICAL_BOTTOM = 'tableVerticalBottom', // 表格底端对齐
  TABLE_VERTICAL_CENTER = 'tableVerticalCenter', // 表格垂直居中对齐

  ARROW_TOP = 'arrowTop', // 上箭头
  ARROW_BOTTOM = 'arrowBottom', // 下箭头
  ARROW_RIGHT = 'arrowRight', // 右箭头
  ARROW_LEFT = 'arrowLeft', // 左箭头
  ADD = 'add', // 增加/增大（加号）
  MIN = 'min', // 减少/缩小（减号）
  CLOSE = 'close', // 关闭
  LINK_PAGE = 'linkPage', // 连页
  BREAK_PAGE = 'breakPage', // 分页
  BREAK_PAGE_SYMBOL = 'breakPageSymbol', // 分页符
  BAR_CODE = 'barCode', // 条形码
  QR_CODE = 'qrCode', // 二维码
  SPECIAL_SYMBOL = 'specialSymbol', // 特殊符号
  IMPORT_WORD = 'importWord', // 导入Word
  EXPORT_WORD = 'exportWord', // 导出Word
  EXPORT_PDF = 'exportPdf', // 导出PDF
  VIEW_PDF = 'viewPdf', // 查看PDF

  TEXT_BOX = 'textBox', // 文本框
  DROP_DOWN_BOX = 'dropDownBox', // 下拉框
  PARTOGRAM = 'partogram', //  产程图
  TEMPERATURE = 'temperature', //  体温单
  NEW_BORN_TEMPERATURE = 'newBornTemperature', //  新生儿体温单
  FETAL_HEART = 'fetalHeart', //  胎心位置
  MENSTRUAL = 'menstrual', //  月经史
  TOOTH = 'tooth', //  牙位图
  DATE = 'date', //  日期
  SIGNATURE = 'signature', //  签名
  RADIO = 'radio', // 单选框
  CHECKBOX = 'checkBox', // 复选框
  IMAGE = 'image', // 图片
  PART_LINE = 'partLine', // 分割线

  DISORDER_LIST_TO_TICK = 'DisorderListToTick', // 打勾无序列表
  DISORDER_LIST_TO_HOLLOW_DIAMOND = 'DisorderListToHollowDiamond', // 空心菱形无序列表
  DISORDER_LIST_TO_HOLLOW_DOT = 'DisorderListToHollowDot', // 空心圆点无序列表
  DISORDER_LIST_TO_HOLLOW_SQUARE_DOT = 'DisorderListToHollowSquareDot', // 空心方点无序列表
  DISORDER_LIST_TO_SOLID_DIAMOND = 'DisorderListToSolidDiamond', // 实心菱形无序列表
  DISORDER_LIST_TO_SOLID_DOT = 'DisorderListToSolidDot', // 实心圆点无序列表
  DISORDER_LIST_TO_SOLID_SQUARE_DOT = 'DisorderListToSolidSquareDot', // 实心方点无序列表

  LIST_TO_NUM1 = 'ListToNum1', // 数字有序列表1
  LIST_TO_NUM2 = 'ListToNum2', // 数字有序列表2
  LIST_TO_ROMAN_NUM1 = 'ListToRomanNum1', // 罗马数字有序列表1
  LIST_TO_ROMAN_NUM2 = 'ListToRomanNum2', // 罗马数字有序列表2
  LIST_TO_LOW_LETTER1 = 'ListToLowLetter1', // 小写字母有序列表1
  LIST_TO_LOW_LETTER2 = 'ListToLowLetter2', // 小写字母有序列表2
  LIST_TO_CASE_LETTER1 = 'ListToCaseLetter1', // 大写字母有序列表1
  LIST_TO_CASE_LETTER2 = 'ListToCaseLetter2', // 大写字母有序列表2
  LIST_TO_CASE_NUM1 = 'ListToCaseNum1', // 大写数字有序列表1
  LIST_TO_CASE_NUM2 = 'ListToCaseNum2', // 大写数字有序列表2

  UNDO = 'undo', // 撤销
  REDO = 'redo', // 重做
  SELECT_ALL = 'selectAll', // 全选
  COPY = 'copy', // 复制
  SHEAR = 'shear', // 剪切
  PASTE = 'paste', // 粘贴
  FONT = 'font', // 字体
  TEXT_OR_HEAD = 'TextOrHead', // 正文或标题
  FONT_COLOR = 'fontColor', // 字体颜色
  FONT_SIZE = 'fontSize', // 字体大小
  FONT_MIN = 'fontMin', // 字体减小
  FONT_ADD = 'fontAdd', // 字体增大
  FONT_BACKGROUND_COLOR = 'fontBackgroundColor', // 字体背景色
  FONT_BOLD = 'fontBold', // 字体加粗
  FONT_ITALIC = 'fontItalic', // 字体斜体
  FONT_SUBSCRIPT = 'fontSubscript', // 字体下标
  FONT_SUPERSCRIPT = 'fontSuperscript', // 字体上标
  FONT_UNDERLINE = 'fontUnderline', // 字体下划线
  FONT_STRIKE_THROUGH = 'fontStrikeThrough', // 字体删除线
  LINE_HEIGHT = 'lineHeight', // 字体行距
  JUSTIFY_LEFT = 'justifyLeft', // 左对齐
  JUSTIFY_RIGHT = 'justifyRight', // 右对齐
  JUSTIFY_CENTER = 'justifyCenter', // 居中对齐
  JUSTIFY_END = 'justifyEnd', // 两端对齐
  JUSTIFY_SPACE_AROUND = 'justifySpaceAround', // 分散对齐
  INDENT_FIRST = 'indentFirst', // 首行缩进
  UNINDENT_FIRST = 'unIndentFirst', // 取消首行缩进
  ADD_INDENT = 'addIndent', // 增加缩进量
  min_INDENT = 'minIndent', // 减少缩进量
  CLEAR_STYLE = 'clearStyle', // 清除格式
  CLEAR = 'clear', // 清空
}
