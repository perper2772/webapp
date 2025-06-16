/*
 * @Author: actor
 * @Date: 2024-12-05 17:03:28
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-06-05 18:46:06
 * @FilePath: \wos-web\2.kernel\i-editor\src\dataset\mock\editorToolBarJson.ts
 * @Description:
 */

import { IEditorToolBar } from '../../interface/IToolBar'
import { IconClass } from '../enum/IconClass'
import { ElementType, editHandleType, BorderType } from '../enum/ElementType'
import { ActionType, EditType } from '../enum/EventType'
import { colorOptions } from '../constant/ElasticArea'
import { paperConfig } from '../constant/PaperConfig'

// 文件部分对应的数据结构
const file: IEditorToolBar[] = [
  {
    label: '选择模板',
    icon: IconClass.TEMPLATE,
    type: editHandleType.DIALOG,
  },
  {
    label: '保存',
    icon: IconClass.SAVE,
    keyboard: 'Ctr+S',
  },
  {
    label: '新建',
    icon: IconClass.NEW_ADD_TEMPLATE,
    keyboard: 'Ctr+N',
    type: editHandleType.DIALOG,
  },
  {
    label: '删除',
    icon: IconClass.REMOVE_TEMPLATE,
    isRightPartLine: true,
  },
  {
    label: '页边距',
    icon: IconClass.PAGE_MARGIN,
    type: editHandleType.DROP_DOWN,
    elementType: ElementType.PAGE_MARGIN,
    children: paperConfig.margin,
  },
  {
    label: '纸张大小',
    icon: IconClass.PAPER_SIZE,
    type: editHandleType.DROP_DOWN,
    elementType: ElementType.PAGE_SIZE,
    children: paperConfig.szie,
  },
  {
    label: '纸张方向',
    icon: IconClass.PAPER_ORIENTATION,
    type: editHandleType.DROP_DOWN,
    elementType: ElementType.PAGE_DIRECTION,
    isRightPartLine: true,
    children: paperConfig.direction,
  },
  {
    label: '插入页眉',
    icon: IconClass.PAPE_HEADER,
    type: editHandleType.DROP_DOWN,
  },
  {
    label: '插入页脚',
    icon: IconClass.PAPE_FOOTER,
    type: editHandleType.DROP_DOWN,
    isRightPartLine: true,
  },
  {
    label: '续打设置',
    icon: IconClass.SET_CONTINUE_PRINT,
  },
  {
    label: '打印预览',
    icon: IconClass.PRINT_PREVIEW,
  },
  {
    label: '打印',
    icon: IconClass.PRINT,
    isRightPartLine: true,
  },
  {
    label: '导出Pdf',
    icon: IconClass.VIEW_PDF,
  },
  {
    label: '预览PDF',
    icon: IconClass.VIEW_PDF,
  },
]

// 编辑部分对应的数据结构
const edit: IEditorToolBar[] = [
  {
    label: '撤销',
    icon: IconClass.UNDO,
    action: ActionType.EDIT,
    editType: EditType.UNDO,
  },
  {
    label: '重做',
    icon: IconClass.REDO,
    isRightPartLine: true,
    action: ActionType.EDIT,
    editType: EditType.REDO,
  },
  // {
  //   label: '正文',
  //   icon: IconClass.TEXT_OR_HEAD,
  //   type: editHandleType.DROP_DOWN,
  // },
  {
    label: '字体',
    icon: IconClass.FONT,
    type: editHandleType.DROP_DOWN,
    children: [
      { label: '宋体', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '新宋体', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '仿宋', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '微软雅黑', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '黑体', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '等线', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '等线 Light', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '楷体', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '幼圆', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '隶书', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '华文琥珀', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '华文细黑', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '华文楷体', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '华文彩云', editType: EditType.FONT, action: ActionType.EDIT },
      { label: '华文行楷', editType: EditType.FONT, action: ActionType.EDIT, isBottomPartLine: true },
      { label: 'Arial', editType: EditType.FONT, action: ActionType.EDIT },
      { label: 'STSong', editType: EditType.FONT, action: ActionType.EDIT },
      { label: 'Ink Free', editType: EditType.FONT, action: ActionType.EDIT },
      { label: 'Impact', editType: EditType.FONT, action: ActionType.EDIT },
      { label: 'PingFang SC', editType: EditType.FONT, action: ActionType.EDIT },
    ],
  },
  {
    label: '字体大小',
    icon: IconClass.FONT_SIZE,
    type: editHandleType.DROP_DOWN,
    children: [
      { label: '初号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '56' },
      { label: '小初', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '48' },
      { label: '一号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '34' },
      { label: '小一号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '32' },
      { label: '二号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '29' },
      { label: '小二号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '24' },
      { label: '三号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '21' },
      { label: '小三号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '20' },
      { label: '四号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '18' },
      { label: '小四号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '16' },
      { label: '五号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '14' },
      { label: '小五号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '12' },
      { label: '六号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '10' },
      { label: '小六号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '8' },
      { label: '七号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '7' },
      { label: '八号', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '6' },
      { label: '8', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '8' },
      { label: '9', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '9' },
      { label: '10', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '10' },
      { label: '11', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '11' },
      { label: '12', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '12' },
      { label: '14', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '14' },
      { label: '16', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '16' },
      { label: '18', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '18' },
      { label: '20', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '20' },
      { label: '22', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '22' },
      { label: '24', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '24' },
      { label: '26', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '26' },
      { label: '28', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '28' },
      { label: '30', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '30' },
      { label: '34', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '34' },
      { label: '38', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '38' },
      { label: '42', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '42' },
      { label: '46', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '46' },
      { label: '50', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '50' },
      { label: '72', editType: EditType.FONT_SIZE, action: ActionType.EDIT, value: '72' },
    ],
  },
  {
    label: '增大字号',
    icon: IconClass.FONT_ADD,
    action: ActionType.EDIT,
    editType: EditType.FONT_SIZE_ADD,
  },
  {
    label: '减小字号',
    icon: IconClass.FONT_MIN,
    action: ActionType.EDIT,
    editType: EditType.FONT_SIZE_SUBTRACT,
  },
  {
    label: '字体颜色',
    icon: IconClass.FONT_COLOR,
    type: editHandleType.DROP_DOWN,
    elementType: ElementType.FONT_COLOR,
    children: colorOptions,
    action: ActionType.EDIT,
    editType: EditType.FONT_COLOR,
  },
  {
    label: '背景色',
    icon: IconClass.FONT_BACKGROUND_COLOR,
    type: editHandleType.DROP_DOWN,
    elementType: ElementType.BACK_COLOR,
    children: colorOptions,
    action: ActionType.EDIT,
    editType: EditType.FONT_BACKGROUND_COLOR,
  },
  {
    label: '行距',
    icon: IconClass.LINE_HEIGHT,
    isRightPartLine: true,
    type: editHandleType.DROP_DOWN,
    children: [
      { label: '1', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '1.5', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '1.75', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '2', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '2.5', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '3', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '3.5', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '4', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '4.5', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
      { label: '5', editType: EditType.LINE_SPACE, action: ActionType.EDIT },
    ],
  },
  {
    label: '加粗',
    icon: IconClass.FONT_BOLD,
    action: ActionType.EDIT,
    editType: EditType.BOLD,
  },
  {
    label: '斜体',
    icon: IconClass.FONT_ITALIC,
    action: ActionType.EDIT,
    editType: EditType.ITALIC,
  },
  {
    label: '下划线',
    icon: IconClass.FONT_UNDERLINE,
    action: ActionType.EDIT,
    editType: EditType.UNDER_LINE,
  },
  {
    label: '删除线',
    icon: IconClass.FONT_STRIKE_THROUGH,
    action: ActionType.EDIT,
    editType: EditType.LINE_THROUTH,
  },
  {
    label: '上标',
    icon: IconClass.FONT_SUPERSCRIPT,
    action: ActionType.EDIT,
    editType: EditType.SUB,
  },
  {
    label: '下标',
    icon: IconClass.FONT_SUBSCRIPT,
    isRightPartLine: true,
    action: ActionType.EDIT,
    editType: EditType.SUPER,
  },
  {
    label: '居左',
    icon: IconClass.JUSTIFY_LEFT,
    action: ActionType.EDIT,
    editType: EditType.LEFT,
  },
  {
    label: '居中',
    icon: IconClass.JUSTIFY_CENTER,
    action: ActionType.EDIT,
    editType: EditType.CENTER,
  },
  {
    label: '居右',
    icon: IconClass.JUSTIFY_RIGHT,
    action: ActionType.EDIT,
    editType: EditType.RIGHT,
  },
  {
    label: '两端对齐',
    icon: IconClass.JUSTIFY_END,
    action: ActionType.EDIT,
    editType: EditType.END,
  },
  {
    label: '分散对齐',
    icon: IconClass.JUSTIFY_SPACE_AROUND,
    isRightPartLine: true,
    action: ActionType.EDIT,
    editType: EditType.SPACE_AROUND,
  },
  // {
  //   label: '首行缩进',
  //   icon: IconClass.INDENT_FIRST,
  //   action: ActionType.EDIT,
  // },
  // {
  //   label: '取消首行缩进',
  //   icon: IconClass.UNINDENT_FIRST,
  //   action: ActionType.EDIT,
  // },
  // {
  //   label: '增加缩进量',
  //   icon: IconClass.ADD_INDENT,
  //   action: ActionType.EDIT,
  // },
  // {
  //   label: '减少缩进量',
  //   icon: IconClass.min_INDENT,
  //   isRightPartLine: true,
  //   action: ActionType.EDIT,
  // },
  // {
  //   label: '有序列表',
  //   icon: IconClass.LIST_TO_NUM1,
  //   type: editHandleType.DROP_DOWN,
  //   elementType: ElementType.UL,
  //   children: [
  //     {
  //       label: '数字有序列表1',
  //       icon: IconClass.LIST_TO_NUM1,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '数字有序列表2',
  //       icon: IconClass.LIST_TO_NUM2,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '罗马数字有序列表1',
  //       icon: IconClass.LIST_TO_ROMAN_NUM1,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '罗马数字有序列表2',
  //       icon: IconClass.LIST_TO_ROMAN_NUM2,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '小写字母有序列表1',
  //       icon: IconClass.LIST_TO_LOW_LETTER1,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '小写字母有序列表2',
  //       icon: IconClass.LIST_TO_LOW_LETTER2,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '大写字母有序列表1',
  //       icon: IconClass.LIST_TO_CASE_LETTER1,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '大写字母有序列表2',
  //       icon: IconClass.LIST_TO_CASE_LETTER2,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '大写数字有序列表1',
  //       icon: IconClass.LIST_TO_CASE_NUM1,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '大写数字有序列表2',
  //       icon: IconClass.LIST_TO_CASE_NUM2,
  //       action: ActionType.EDIT,
  //     },
  //   ],
  // },
  // {
  //   label: '无序列表',
  //   icon: IconClass.DISORDER_LIST_TO_SOLID_DOT,
  //   type: editHandleType.DROP_DOWN,
  //   isRightPartLine: true,
  //   elementType: ElementType.OL,
  //   children: [
  //     {
  //       label: '空心菱形无序列表',
  //       icon: IconClass.DISORDER_LIST_TO_HOLLOW_DIAMOND,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '空心圆点无序列表',
  //       icon: IconClass.DISORDER_LIST_TO_HOLLOW_DOT,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '空心方点无序列表',
  //       icon: IconClass.DISORDER_LIST_TO_HOLLOW_SQUARE_DOT,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '实心菱形无序列表',
  //       icon: IconClass.DISORDER_LIST_TO_SOLID_DIAMOND,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '实心圆点无序列表',
  //       icon: IconClass.DISORDER_LIST_TO_SOLID_DOT,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '实心方点无序列表',
  //       icon: IconClass.DISORDER_LIST_TO_SOLID_SQUARE_DOT,
  //       action: ActionType.EDIT,
  //     },
  //     {
  //       label: '打勾无序列表',
  //       icon: IconClass.DISORDER_LIST_TO_TICK,
  //       isRightPartLine: true,
  //       action: ActionType.EDIT,
  //     },
  //   ],
  // },
  {
    label: '清除格式',
    icon: IconClass.CLEAR_STYLE,
    action: ActionType.EDIT,
    editType: EditType.CLEAR_STYLE,
  },
  {
    label: '清空',
    icon: IconClass.CLEAR,
    action: ActionType.EDIT,
    editType: EditType.CLEAR_ALL,
  },
  {
    label: '全选',
    icon: IconClass.SELECT_ALL,
    action: ActionType.EDIT,
    editType: EditType.SELECT_ALL,
  },
  {
    label: '复制',
    icon: IconClass.COPY,
    action: ActionType.EDIT,
    editType: EditType.COPY,
  },
  {
    label: '粘贴',
    icon: IconClass.PASTE,
    action: ActionType.EDIT,
    editType: EditType.PASTE,
  },
  {
    label: '剪切',
    icon: IconClass.SHEAR,
    action: ActionType.EDIT,
    editType: EditType.SHEAR,
  },
]

// 功能部分对应的数据结构
const feature: IEditorToolBar[] = [
  {
    label: '文本框',
    icon: IconClass.TEXT_BOX,
    elementType: ElementType.INPUT,
  },
  {
    label: '下拉框',
    icon: IconClass.DROP_DOWN_BOX,
    elementType: ElementType.DROP_DOWN_BOX,
    type: 'dropDownBox',
  },
  {
    label: '日期',
    icon: IconClass.DATE,
    elementType: ElementType.DATE,
    type: editHandleType.DIALOG,
  },
  {
    label: '复选框',
    icon: IconClass.CHECKBOX,
    elementType: ElementType.CHECKBOX,
  },
  {
    label: '单选框',
    icon: IconClass.RADIO,
    elementType: ElementType.RADIO,
  },
  {
    label: '图片',
    icon: IconClass.IMAGE,
    elementType: ElementType.IMAGE,
  },
  {
    label: '条形码',
    icon: IconClass.BAR_CODE,
    elementType: ElementType.BAR_CODE,
  },
  {
    label: '二维码',
    icon: IconClass.QR_CODE,
    elementType: ElementType.QR_CODE,
  },
  {
    label: '签名',
    icon: IconClass.SIGNATURE,
    elementType: ElementType.SIGNATURE,
    type: editHandleType.DIALOG,
  },
  {
    label: '分割线',
    icon: IconClass.PART_LINE,
    type: editHandleType.DROP_DOWN,
    elementType: ElementType.SEPARATOR,
    children: [
      {
        label: '实线',
        value: BorderType.SOLID,
      },
      {
        label: '虚线',
        value: BorderType.DASHED,
      },
      {
        label: '点线',
        value: BorderType.DOTTED,
      },
      {
        label: '双线',
        value: BorderType.DOUBLE,
      },
    ],
  },
  {
    label: '分页符',
    icon: IconClass.BREAK_PAGE_SYMBOL,
    elementType: ElementType.PAGE_BREAK,
  },
]

// 表达式部分对应的数据结构
const medicalExpression: IEditorToolBar[] = [
  {
    label: '体温单',
    icon: IconClass.TEMPERATURE,
  },
  {
    label: '新生儿体温单',
    icon: IconClass.NEW_BORN_TEMPERATURE,
  },
  {
    label: '产程图',
    icon: IconClass.PARTOGRAM,
    isRightPartLine: true,
  },
  {
    label: '月经史',
    icon: IconClass.MENSTRUAL,
  },
  {
    label: '牙位图',
    icon: IconClass.TOOTH,
  },
  {
    label: '胎心位置',
    icon: IconClass.FETAL_HEART,
    isRightPartLine: true,
  },
  {
    label: '特殊符号',
    icon: IconClass.SPECIAL_SYMBOL,
  },
]

const table: IEditorToolBar[] = [
  {
    label: '插入表格',
    elementType: ElementType.TABLE,
    icon: IconClass.TABLE,
    type: editHandleType.DROP_DOWN,
    isRightPartLine: true,
    children: [
      {
        label: '1',
        children: [
          { label: '1-1' },
          { label: '1-2' },
          { label: '1-3' },
          { label: '1-4' },
          { label: '1-5' },
          { label: '1-6' },
          { label: '1-7' },
          { label: '1-8' },
          { label: '1-9' },
          { label: '1-10' },
          { label: '1-11' },
          { label: '1-12' },
          { label: '1-13' },
          { label: '1-14' },
          { label: '1-15' },
        ],
      },
      {
        label: '2',
        children: [
          { label: '2-1' },
          { label: '2-2' },
          { label: '2-3' },
          { label: '2-4' },
          { label: '2-5' },
          { label: '2-6' },
          { label: '2-7' },
          { label: '2-8' },
          { label: '2-9' },
          { label: '2-10' },
          { label: '2-11' },
          { label: '2-12' },
          { label: '2-13' },
          { label: '2-14' },
          { label: '2-15' },
        ],
      },
      {
        label: '3',
        children: [
          { label: '3-1' },
          { label: '3-2' },
          { label: '3-3' },
          { label: '3-4' },
          { label: '3-5' },
          { label: '3-6' },
          { label: '3-7' },
          { label: '3-8' },
          { label: '3-9' },
          { label: '3-10' },
          { label: '3-11' },
          { label: '3-12' },
          { label: '3-13' },
          { label: '3-14' },
          { label: '3-15' },
        ],
      },
      {
        label: '4',
        children: [
          { label: '4-1' },
          { label: '4-2' },
          { label: '4-3' },
          { label: '4-4' },
          { label: '4-5' },
          { label: '4-6' },
          { label: '4-7' },
          { label: '4-8' },
          { label: '4-9' },
          { label: '4-10' },
          { label: '4-11' },
          { label: '4-12' },
          { label: '4-13' },
          { label: '4-14' },
          { label: '4-15' },
        ],
      },
      {
        label: '5',
        children: [
          { label: '5-1' },
          { label: '5-2' },
          { label: '5-3' },
          { label: '5-4' },
          { label: '5-5' },
          { label: '5-6' },
          { label: '5-7' },
          { label: '5-8' },
          { label: '5-9' },
          { label: '5-10' },
          { label: '5-11' },
          { label: '5-12' },
          { label: '5-13' },
          { label: '5-14' },
          { label: '5-15' },
        ],
      },
      {
        label: '6',
        children: [
          { label: '6-1' },
          { label: '6-2' },
          { label: '6-3' },
          { label: '6-4' },
          { label: '6-5' },
          { label: '6-6' },
          { label: '6-7' },
          { label: '6-8' },
          { label: '6-9' },
          { label: '6-10' },
          { label: '6-11' },
          { label: '6-12' },
          { label: '6-13' },
          { label: '6-14' },
          { label: '6-15' },
        ],
      },
      {
        label: '7',
        children: [
          { label: '7-1' },
          { label: '7-2' },
          { label: '7-3' },
          { label: '7-4' },
          { label: '7-5' },
          { label: '7-6' },
          { label: '7-7' },
          { label: '7-8' },
          { label: '7-9' },
          { label: '7-10' },
          { label: '7-11' },
          { label: '7-12' },
          { label: '7-13' },
          { label: '7-14' },
          { label: '7-15' },
        ],
      },
      {
        label: '8',
        children: [
          { label: '8-1' },
          { label: '8-2' },
          { label: '8-3' },
          { label: '8-4' },
          { label: '8-5' },
          { label: '8-6' },
          { label: '8-7' },
          { label: '8-8' },
          { label: '8-9' },
          { label: '8-10' },
          { label: '8-11' },
          { label: '8-12' },
          { label: '8-13' },
          { label: '8-14' },
          { label: '8-15' },
        ],
      },
      {
        label: '9',
        children: [
          { label: '9-1' },
          { label: '9-2' },
          { label: '9-3' },
          { label: '9-4' },
          { label: '9-5' },
          { label: '9-6' },
          { label: '9-7' },
          { label: '9-8' },
          { label: '9-9' },
          { label: '9-10' },
          { label: '9-11' },
          { label: '9-12' },
          { label: '9-13' },
          { label: '9-14' },
          { label: '9-15' },
        ],
      },
      {
        label: '10',
        children: [
          { label: '10-1' },
          { label: '10-2' },
          { label: '10-3' },
          { label: '10-4' },
          { label: '10-5' },
          { label: '10-6' },
          { label: '10-7' },
          { label: '10-8' },
          { label: '10-9' },
          { label: '10-10' },
          { label: '10-11' },
          { label: '10-12' },
          { label: '10-13' },
          { label: '10-14' },
          { label: '10-15' },
        ],
      },
    ],
  },
  {
    label: '上方插一行',
    icon: IconClass.INSERT_TOP_ROW,
  },
  {
    label: '下方插一行',
    icon: IconClass.INSERT_BOTTOM_ROW,
  },
  {
    label: '上方插多行',
    icon: IconClass.INSERT_TOP_MORE_ROW,
  },
  {
    label: '下方插多行',
    icon: IconClass.INSERT_BOTTOM_MORE_ROW,
  },
  {
    label: '左侧插入一列',
    icon: IconClass.INSERT_LEFT_COL,
  },
  {
    label: '右侧插入一列',
    icon: IconClass.INSERT_RIGHT_COL,
  },
  {
    label: '左侧插入多列',
    icon: IconClass.INSERT_LEFT_MORE_COL,
  },
  {
    label: '右侧插入多列',
    icon: IconClass.INSERT_RIGHT_MORE_COL,
    isRightPartLine: true,
  },
  {
    label: '合并单元格',
    icon: IconClass.TABLE_MERGE_CELL,
  },
  {
    label: '取消合并单元格',
    icon: IconClass.TABLE_CANCEL_MERGE_CELL,
  },
  {
    label: '向右合并',
    icon: IconClass.MERGE_Right,
  },
  {
    label: '向下合并',
    icon: IconClass.MERGE_BOTTOM,
    isRightPartLine: true,
  },
  {
    label: '所有边框',
    icon: IconClass.TABLE_All_BORDER,
  },
  {
    label: '无边框',
    icon: IconClass.TABLE_NO_BORDER,
  },
  {
    label: '外边框',
    icon: IconClass.TABLE_OUTSIDE_BORDER,
  },
  {
    label: '上边框',
    icon: IconClass.TABLE_TOP_BORDER,
  },
  {
    label: '下边框',
    icon: IconClass.TABLE_BOTTOM_BORDER,
  },
  {
    label: '右边框',
    icon: IconClass.TABLE_RIGHT_BORDER,
  },
  {
    label: '左边框',
    icon: IconClass.TABLE_LEFT_BORDER,
  },
  {
    label: '单元格外边框',
    icon: IconClass.TABLE_CELL_BORDER,
    isRightPartLine: true,
  },
  {
    label: '正斜线',
    icon: IconClass.TABLE_FORWARD_SLASH_LINE,
  },
  {
    label: '反斜线',
    icon: IconClass.TABLE_BACK_SLASH_LINE,
  },
  {
    label: '正中斜线',
    icon: IconClass.TABLE_MIDDLE_FORWARD_SLASH_LINE,
  },
  {
    label: '反中斜线',
    icon: IconClass.TABLE_MIDDLE_BACKSLASH_LINE,
  },
  {
    label: '左上双斜线',
    icon: IconClass.TOP_LEFT_DOUBLE_LINE,
  },
  {
    label: '左下双斜线',
    icon: IconClass.BOTTOM_LEFT_DOUBLE_LINE,
  },
  {
    label: '右上双斜线',
    icon: IconClass.TOP_RIGHT_DOUBLE_LINE,
  },
  {
    label: '右下双斜线',
    icon: IconClass.BOTTOM_RIGHT_DOUBLE_LINE,
    isRightPartLine: true,
  },
  {
    label: '删除表格',
    icon: IconClass.DELETE_TABLE,
  },
  {
    label: '删除行',
    icon: IconClass.DELETE_TABLE_ROW,
  },
  {
    label: '删除列',
    icon: IconClass.DELETE_TABLE_COL,
    isRightPartLine: true,
  },
  {
    label: '清空单元格',
    icon: IconClass.CLEAR_TABLE_CELL,
  },
]

// 工具栏目的数据
export const editorToolBarJson: IEditorToolBar[] = [
  {
    label: '文件',
    icon: IconClass.FILE,
    type: ElementType.FILE,
    children: file,
  },
  // {
  //   label: '编辑',
  //   icon: IconClass.EDIT,
  //   type: ElementType.EDIT,
  //   children: edit,
  // },
  {
    label: '功能',
    icon: IconClass.FEATURE,
    type: ElementType.CONTROL,
    children: feature,
  },
  {
    label: '表达式',
    icon: IconClass.EXPRESSION,
    type: ElementType.EXPRESSION,
    children: medicalExpression,
  },
  {
    label: '表格',
    icon: IconClass.TABLE,
    type: ElementType.TABLE,
    children: table,
  },
]

export const editorEdit: IEditorToolBar[] = edit
