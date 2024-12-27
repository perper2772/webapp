/*
 * @Author: actor
 * @Date: 2024-12-05 17:03:28
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-27 18:30:03
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\mock\editorToolBarJson.ts
 * @Description:
 */

import { IEditorToolBar } from '../../interface/IToolBar'
import { IconClass } from '../enum/IconClass'
import { ElementType } from '../enum/ElementType'

export const editorToolBarJson: IEditorToolBar[] = [
  {
    name: '文件',
    icon: IconClass.FILE,
    type: ElementType.FILE,
    children: [
      {
        name: '选择模板',
        icon: IconClass.TEMPLATE,
        type: ElementType.DIALOG,
      },
      {
        name: '保存',
        icon: IconClass.SAVE,
        keyboard: 'Ctr+S',
      },
      {
        name: '新建',
        icon: IconClass.NEW_ADD_TEMPLATE,
        keyboard: 'Ctr+N',
        type: ElementType.DIALOG,
      },
      {
        name: '删除',
        icon: IconClass.REMOVE_TEMPLATE,
        isRightPartLine: true,
      },
      {
        name: '页边距',
        icon: IconClass.PAGE_MARGIN,
        type: ElementType.DROP_DOWN,
      },
      {
        name: '纸张大小',
        icon: IconClass.PAPER_SIZE,
        type: ElementType.DROP_DOWN,
      },
      {
        name: '纸张方向',
        icon: IconClass.PAPER_ORIENTATION,
        type: ElementType.DROP_DOWN,
        isRightPartLine: true,
      },
      {
        name: '插入页眉',
        icon: IconClass.PAPE_HEADER,
        type: ElementType.DROP_DOWN,
      },
      {
        name: '插入页脚',
        icon: IconClass.PAPE_FOOTER,
        type: ElementType.DROP_DOWN,
        isRightPartLine: true,
      },
      {
        name: '续打设置',
        icon: IconClass.SET_CONTINUE_PRINT,
      },
      {
        name: '打印预览',
        icon: IconClass.PRINT_PREVIEW,
      },
      {
        name: '打印',
        icon: IconClass.PRINT,
        isRightPartLine: true,
      },
      {
        name: '导出Pdf',
        icon: IconClass.VIEW_PDF,
      },
      {
        name: '预览PDF',
        icon: IconClass.VIEW_PDF,
      },
    ],
  },
  {
    name: '编辑',
    icon: IconClass.EDIT,
    type: ElementType.EDIT,
    children: [
      {
        name: '撤销',
        icon: IconClass.UNDO,
      },
      {
        name: '重做',
        icon: IconClass.REDO,
        isRightPartLine: true,
      },
      {
        name: '正文',
        icon: IconClass.TEXT_OR_HEAD,
        type: ElementType.DROP_DOWN,
      },
      {
        name: '字体',
        icon: IconClass.FONT,
        type: ElementType.DROP_DOWN,
      },
      {
        name: '字体大小',
        icon: IconClass.FONT_SIZE,
        type: ElementType.DROP_DOWN,
      },
      {
        name: '字体减小',
        icon: IconClass.FONT_MIN,
      },
      {
        name: '字体增大',
        icon: IconClass.FONT_ADD,
      },

      {
        name: '背景色',
        icon: IconClass.FONT_BACKGROUND_COLOR,
        type: ElementType.DROP_DOWN,
      },
      {
        name: '颜色',
        icon: IconClass.FONT_COLOR,
        type: ElementType.DROP_DOWN,
      },
      {
        name: '行距',
        icon: IconClass.LINE_HEIGHT,
        isRightPartLine: true,
      },
      {
        name: '加粗',
        icon: IconClass.FONT_BOLD,
      },
      {
        name: '斜体',
        icon: IconClass.FONT_ITALIC,
      },
      {
        name: '下划线',
        icon: IconClass.FONT_UNDERLINE,
      },
      {
        name: '删除线',
        icon: IconClass.FONT_STRIKE_THROUGH,
      },
      {
        name: '上标',
        icon: IconClass.FONT_SUPERSCRIPT,
      },
      {
        name: '下标',
        icon: IconClass.FONT_SUBSCRIPT,
        isRightPartLine: true,
      },
      {
        name: '居左',
        icon: IconClass.JUSTIFY_LEFT,
      },
      {
        name: '居中',
        icon: IconClass.JUSTIFY_CENTER,
      },
      {
        name: '居右',
        icon: IconClass.JUSTIFY_RIGHT,
      },
      {
        name: '两端对齐',
        icon: IconClass.JUSTIFY_END,
      },
      {
        name: '分散对齐',
        icon: IconClass.JUSTIFY_SPACE_AROUND,
        isRightPartLine: true,
      },
      {
        name: '首行缩进',
        icon: IconClass.INDENT_FIRST,
      },
      {
        name: '取消首行缩进',
        icon: IconClass.UNINDENT_FIRST,
      },
      {
        name: '增加缩进量',
        icon: IconClass.ADD_INDENT,
      },
      {
        name: '减少缩进量',
        icon: IconClass.min_INDENT,
        isRightPartLine: true,
      },
      {
        name: '数字有序列表1',
        icon: IconClass.LIST_TO_NUM1,
      },
      {
        name: '数字有序列表2',
        icon: IconClass.LIST_TO_NUM2,
      },
      {
        name: '罗马数字有序列表1',
        icon: IconClass.LIST_TO_ROMAN_NUM1,
      },
      {
        name: '罗马数字有序列表2',
        icon: IconClass.LIST_TO_ROMAN_NUM2,
      },
      {
        name: '小写字母有序列表1',
        icon: IconClass.LIST_TO_LOW_LETTER1,
      },
      {
        name: '小写字母有序列表2',
        icon: IconClass.LIST_TO_LOW_LETTER2,
      },
      {
        name: '大写字母有序列表1',
        icon: IconClass.LIST_TO_CASE_LETTER1,
      },
      {
        name: '大写字母有序列表2',
        icon: IconClass.LIST_TO_CASE_LETTER2,
      },
      {
        name: '大写数字有序列表1',
        icon: IconClass.LIST_TO_CASE_NUM1,
      },
      {
        name: '大写数字有序列表2',
        icon: IconClass.LIST_TO_CASE_NUM2,
      },
      {
        name: '空心菱形无序列表',
        icon: IconClass.DISORDER_LIST_TO_HOLLOW_DIAMOND,
      },
      {
        name: '空心圆点无序列表',
        icon: IconClass.DISORDER_LIST_TO_HOLLOW_DOT,
      },
      {
        name: '空心方点无序列表',
        icon: IconClass.DISORDER_LIST_TO_HOLLOW_SQUARE_DOT,
      },
      {
        name: '实心菱形无序列表',
        icon: IconClass.DISORDER_LIST_TO_SOLID_DIAMOND,
      },
      {
        name: '实心圆点无序列表',
        icon: IconClass.DISORDER_LIST_TO_SOLID_DOT,
      },
      {
        name: '实心方点无序列表',
        icon: IconClass.DISORDER_LIST_TO_SOLID_SQUARE_DOT,
      },
      {
        name: '打勾无序列表',
        icon: IconClass.DISORDER_LIST_TO_TICK,
        isRightPartLine: true,
      },
      {
        name: '清除格式',
        icon: IconClass.CLEAR_STYLE,
      },
      {
        name: '清空',
        icon: IconClass.CLEAR,
      },
      {
        name: '全选',
        icon: IconClass.SELECT_ALL,
      },
      {
        name: '复制',
        icon: IconClass.COPY,
      },
      {
        name: '剪切',
        icon: IconClass.SHEAR,
      },
      {
        name: '粘贴',
        icon: IconClass.PASTE,
      },
    ],
  },
  {
    name: '功能',
    icon: IconClass.FEATURE,
    type: ElementType.CONTROL,
    children: [
      {
        name: '文本框',
        icon: IconClass.TEXT_BOX,
      },
      {
        name: '下拉框',
        icon: IconClass.DROP_DOWN_BOX,
      },
      {
        name: '日期',
        icon: IconClass.DATE,
      },
      {
        name: '复选框',
        icon: IconClass.CHECKBOX,
      },
      {
        name: '单选框',
        icon: IconClass.RADIO,
      },
      {
        name: '图片',
        icon: IconClass.PICTURE,
      },
      {
        name: '条形码',
        icon: IconClass.BAR_CODE,
      },
      {
        name: '二维码',
        icon: IconClass.QR_CODE,
      },
      {
        name: '签名',
        icon: IconClass.SIGNATURE,
      },
      {
        name: '分割线',
        icon: IconClass.PART_LINE,
      },
      {
        name: '分页符',
        icon: IconClass.BREAK_PAGE_SYMBOL,
      },
    ],
  },
  {
    name: '表达式',
    icon: IconClass.EXPRESSION,
    type: ElementType.EXPRESSION,
    children: [
      {
        name: '体温单',
        icon: IconClass.TEMPERATURE,
      },
      {
        name: '新生儿体温单',
        icon: IconClass.NEW_BORN_TEMPERATURE,
      },
      {
        name: '产程图',
        icon: IconClass.PARTOGRAM,
        isRightPartLine: true,
      },
      {
        name: '月经史',
        icon: IconClass.MENSTRUAL,
      },
      {
        name: '牙位图',
        icon: IconClass.TOOTH,
      },
      {
        name: '胎心位置',
        icon: IconClass.FETAL_HEART,
        isRightPartLine: true,
      },
      {
        name: '特殊符号',
        icon: IconClass.SPECIAL_SYMBOL,
      },
    ],
  },
  {
    name: '表格',
    icon: IconClass.TABLE,
    type: ElementType.TABLE,
    children: [
      {
        name: '插入表格',
        icon: IconClass.TABLE,
        type: ElementType.DROP_DOWN,
        isRightPartLine: true,
      },
      {
        name: '上方插一行',
        icon: IconClass.INSERT_TOP_ROW,
      },
      {
        name: '下方插一行',
        icon: IconClass.INSERT_BOTTOM_ROW,
      },
      {
        name: '上方插多行',
        icon: IconClass.INSERT_TOP_MORE_ROW,
      },
      {
        name: '下方插多行',
        icon: IconClass.INSERT_BOTTOM_MORE_ROW,
      },
      {
        name: '左侧插入一列',
        icon: IconClass.INSERT_LEFT_COL,
      },
      {
        name: '右侧插入一列',
        icon: IconClass.INSERT_RIGHT_COL,
      },
      {
        name: '左侧插入多列',
        icon: IconClass.INSERT_LEFT_MORE_COL,
      },
      {
        name: '右侧插入多列',
        icon: IconClass.INSERT_RIGHT_MORE_COL,
        isRightPartLine: true,
      },
      {
        name: '合并单元格',
        icon: IconClass.TABLE_MERGE_CELL,
      },
      {
        name: '取消合并单元格',
        icon: IconClass.TABLE_CANCEL_MERGE_CELL,
      },
      {
        name: '向右合并',
        icon: IconClass.MERGE_Right,
      },
      {
        name: '向下合并',
        icon: IconClass.MERGE_BOTTOM,
        isRightPartLine: true,
      },
      {
        name: '所有边框',
        icon: IconClass.TABLE_All_BORDER,
      },
      {
        name: '无边框',
        icon: IconClass.TABLE_NO_BORDER,
      },
      {
        name: '外边框',
        icon: IconClass.TABLE_OUTSIDE_BORDER,
      },
      {
        name: '上边框',
        icon: IconClass.TABLE_TOP_BORDER,
      },
      {
        name: '下边框',
        icon: IconClass.TABLE_BOTTOM_BORDER,
      },
      {
        name: '右边框',
        icon: IconClass.TABLE_RIGHT_BORDER,
      },
      {
        name: '左边框',
        icon: IconClass.TABLE_LEFT_BORDER,
      },
      {
        name: '单元格外边框',
        icon: IconClass.TABLE_CELL_BORDER,
        isRightPartLine: true,
      },
      {
        name: '正斜线',
        icon: IconClass.TABLE_FORWARD_SLASH_LINE,
      },
      {
        name: '反斜线',
        icon: IconClass.TABLE_BACK_SLASH_LINE,
      },
      {
        name: '正中斜线',
        icon: IconClass.TABLE_MIDDLE_FORWARD_SLASH_LINE,
      },
      {
        name: '反中斜线',
        icon: IconClass.TABLE_MIDDLE_BACKSLASH_LINE,
      },
      {
        name: '左上双斜线',
        icon: IconClass.TOP_LEFT_DOUBLE_LINE,
      },
      {
        name: '左下双斜线',
        icon: IconClass.BOTTOM_LEFT_DOUBLE_LINE,
      },
      {
        name: '右上双斜线',
        icon: IconClass.TOP_RIGHT_DOUBLE_LINE,
      },
      {
        name: '右下双斜线',
        icon: IconClass.BOTTOM_RIGHT_DOUBLE_LINE,
        isRightPartLine: true,
      },
      {
        name: '删除表格',
        icon: IconClass.DELETE_TABLE,
      },
      {
        name: '删除行',
        icon: IconClass.DELETE_TABLE_ROW,
      },
      {
        name: '删除列',
        icon: IconClass.DELETE_TABLE_COL,
        isRightPartLine: true,
      },
      {
        name: '清空单元格',
        icon: IconClass.CLEAR_TABLE_CELL,
      },
    ],
  },
]
