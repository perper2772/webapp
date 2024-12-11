/*
 * @Author: actor
 * @Date: 2024-12-09 11:58:12
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-10 15:55:08
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\dataset\enum\IconClass.ts
 * @Description: 图标数据
 */
export enum File {}

export enum IconClass {
  FILE = 'file', // 文件
  EDIT = 'Edit', // 编辑
  FEATURE = 'feature', // /功能
  TABLE = 'table', // 表格
  EXPRESSION = 'medicalExpression', // 医学表达式
  IMPORT_EXPORT = 'importExport', // 导入导出

  // ----文件类
  DOCUMENT = 'Document', // 文书模板
  SAVE = 'save', // 保存
  NEW_ADD_DOCUMENT = 'newAddDocument', // 新增文书
  REMOVE_DOCUMENT = 'removeDocument', // 删除文书
  PAGE_LAYOUT = 'pageLayout', // 页面布局
  PAGE_MARGIN = 'pageMargin', // 页边距
  PAPER_SIZE = 'paperSize', // 纸张大小
  PAPER_ORIENTATION = 'paperOrientation', // 纸张方向
  PAPE_HEADER = 'pageHeader', // 页眉
  PAPE_FOOTER = 'pageFooter', // 页脚
  CONTINUE_PRINT = 'continuePrint', // 续打设置
  PRINT_PREVIEW = 'printPreview', // 打印预览
  PRINT = 'print', // 打印
  INSERT_LINE_BOTTOM = 'insertLineBottom', // 下方插入一行
  INSERT_LINE_LEFT = 'insertColumnLeft', // 左侧插入一列
  INSERT_LINE_RIGHT = 'insertColumnRight', // 右侧插入一列
  INSERT_LINE_TOP = 'insertLineTop', // 上方插入一行
  TOP_LEFT_TWO_OBLIQUE_LINE = 'topLeftTwoObliqueLine', // 表格左上双斜线
  BOTTOM_LEFT_TWO_OBLIQUE_LINE = 'bottomLeftTwoObliqueLine', // 表格左下双斜线
  TOP_RIGHT_TWO_OBLIQUE_LINE = 'topRightTwoObliqueLine', // 表格右上双斜线
  BOTTOM_RIGHT_TWO_OBLIQUE_LINE = 'bottomRightTwoObliqueLine', // 表格右下双斜线
  TABLE_MIDDLE_FORWARD_SLASH_LINE = 'tableMiddleForwardSlashLine', // 表格正中斜线
  TABLE_MIDDLE_BACKSLASH_LINE = 'tableMiddleBackslashLine', // 表格反中斜线
  TABLE_FORWARD_SLASH_LINE = 'tableForwardSlashLine', // 表格正斜线
  TABLE_BACKSLASH_LINE = 'tableBackslashLine', // 表格反斜线
  TABLE_RIMLESS = 'tableRimless', // 表格无边框
  TABLE_OUTSIDE_BORDER = 'tableOutsideBorder', // 表格外边框
  TABLE_All_BORDER = 'tableAllBorder', // 表格所有边框
  TABLE_BOTTOM_BORDER = 'tableBottomBorder', // 表格下边框
  TABLE_TOP_BORDER = 'tableTopBorder', // 表格上边框
  TABLE_LEFT_BORDER = 'tableLeftBorder', // 表格左边框
  TABLE_RIGHT_BORDER = 'tableRightBorder', // 表格右边框
  TABLE_CELL_BORDER = 'tableCellBorder', // 表格单元格外边框

  DELETE_TABLE_COL = 'deleteTableCol', // 删除表格列
  DELETE_TABLE_ROW = 'deleteTableRow', // 删除表格行
  DELETE_TABLE = 'deleteTable', // 删除表格
  CLEAR_TABLE_CELL = 'clearTableCell', // 清空表格单元格
  TABLE_MERGE_CELLS = 'tableMergeCells', // 表格合并单元格
  TABLE_CANCEL_MERGE_CELLS = 'tableCancelMergeCells', // 表格取消合并单元格
  TABLE_VERTICAL_TOP = 'tableVerticalTop', // 表格顶端对齐
  TABLE_VERTICAL_BOTTOM = 'tableVerticalBottom', // 表格底端对齐
  TABLE_VERTICAL_CENTER = 'tableVerticalCenter', // 表格垂直居中对齐

  UNDO = 'undo', // 撤销
  REDO = 'redo', // 重做
  FONT_INCREASE = 'fontIncrease', // 字体加大
  FONT_MINISH = 'fontMinish', // 字体减小
  FONT_BOLD = 'fontBold', // 字体加粗
  FONT_UNDERLINE = 'fontUnderline', // 字体下划线
  FONT_ITALIC = 'fontItalic', // 字体斜体
  FONT_STRIKE_THROUGH = 'fontStrikeThrough', // 字体删除线
  FONT_SUBSCRIPT = 'fontSubscript', // 字体下标
  FONT_SUPERSCRIPT = 'fontSuperscript', // 字体上标
  FONT_COLOR = 'fontColor', // 字体颜色
  FONT_BACKGROUND_COLOR = 'fontBackgroundColor', // 字体背景色
  FONT_JUSTIFY_CENTER = 'fontJustifyCenter', // 居中对齐
  FONT_JUSTIFY_ENDS = 'fontJustifyEnds', // 两端对齐
  FONT_JUSTIFY_LEFT = 'fontJustifyLeft', // 左对齐
  FONT_JUSTIFY_RIGHT = 'fontJustifyRight', // 右对齐
  FONT_JUSTIFY_SPACE_AROUND = 'fontJustifySpaceAround', // 分散对齐
  FONT_LINE_HEIGHT = 'fontLineHeight', // 分散对齐
  SOLID_SQUARE_LIST = 'solidSquareList', // 空心方块列表
  CHECKBOX_LIST = 'checkBoxList', // 复选框列表
  REDIOBOX_LIST = 'radioboxList', // 单选选框列表
  SOLIDE_DOT_LIST = 'solidDotList', // 实心圆点列表
  HOLLOW_DOT_LIST = 'hollowDotList', // 空心圆点列表
  NUMBER_LIST = 'numberList', // 数字列表
  LETTER_LIST = 'letterList', // 字母列表
  PART_LINE = 'partLine', // 分割线
  HYPER_LINK = 'hyperlink', // 超链接
  PICTURE = 'picture', // 图片
  FULL_SCREEN = 'fullScreen', // 全屏
  EXIT_FULL_SCREEN = 'exitFullScreen', // 退出全屏
  CLEAR = 'clear', // 清空
  SHEAR = 'shear', // 剪切
  SELECT_ALL = 'selectAll', // 全选
  COPY = 'copy', // 复制
  PASTE = 'paste', // 粘贴
  MARK = 'mark', // 文档水印
  COMMENT = 'comment', // 批注
  REVISE_OR_LEAVEMARK_OR_COMMENT = 'reviseOrLeaveMarkOrComment', // 查看修订/病历留痕
  VIEW = 'view', // 查阅
  VIEW_PDF = 'viewPdf', // 查看PDF
  INSERT_CONTROL = 'insertControl', // 插入控件
  TEXT_BOX = 'textBox', // 文本框
  DROP_DOWN_BOX = 'dropDownBox', // 下拉框
  ARROW_RIGHT = 'arrowRight', // 右箭头
  ARROW_LEFT = 'arrowLeft', // 左箭头
  ARROW_BOTTOM = 'arrowBottom', // 下箭头
  ARROW_TOP = 'arrowTop', // 上箭头
  CLOSE = 'close', // 关闭
}
