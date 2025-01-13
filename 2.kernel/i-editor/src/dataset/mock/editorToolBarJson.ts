/*
 * @Author: actor
 * @Date: 2024-12-05 17:03:28
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-13 16:16:34
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\mock\editorToolBarJson.ts
 * @Description:
 */

import { IEditorToolBar } from '../../interface/IToolBar'
import { IconClass } from '../enum/IconClass'
import { ElementType, editHandleType } from '../enum/ElementType'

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
  },
  {
    label: '纸张大小',
    icon: IconClass.PAPER_SIZE,
    type: editHandleType.DROP_DOWN,
  },
  {
    label: '纸张方向',
    icon: IconClass.PAPER_ORIENTATION,
    type: editHandleType.DROP_DOWN,
    isRightPartLine: true,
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
  },
  {
    label: '重做',
    icon: IconClass.REDO,
    isRightPartLine: true,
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
      { label: '宋体' },
      { label: '新宋体' },
      { label: '仿宋' },
      { label: '微软雅黑' },
      { label: '黑体' },
      { label: '等线' },
      { label: '等线 Light' },
      { label: '楷体' },
      { label: '幼圆' },
      { label: '隶书' },
      { label: '华文琥珀' },
      { label: '华文细黑' },
      { label: '华文楷体' },
      { label: '华文彩云' },
      { label: '华文行楷', isBottomPartLine: true },
      { label: 'Arial' },
      { label: 'STSong' },
      { label: 'Ink Free' },
      { label: 'Impact' },
      { label: 'PingFang SC' },
    ],
  },
  {
    label: '字体大小',
    icon: IconClass.FONT_SIZE,
    type: editHandleType.DROP_DOWN,
    children: [
      { label: '初号', value: '56' },
      { label: '一号', value: '34' },
      { label: '二号', value: '29' },
      { label: '小二号', value: '24' },
      { label: '三号', value: '21' },
      { label: '四号', value: '18' },
      { label: '小四号', value: '16' },
      { label: '五号', value: '14' },
      { label: '小五号', value: '12' },
      { label: '六号', value: '7.5' },
      { label: '小六号', value: '6' },
      { label: '七号', value: '5.5' },
      { label: '八号', value: '5.5' },
      { label: '8' },
      { label: '9' },
      { label: '10' },
      { label: '11' },
      { label: '12' },
      { label: '14' },
      { label: '16' },
      { label: '18' },
      { label: '20' },
      { label: '22' },
      { label: '24' },
      { label: '26' },
      { label: '28' },
      { label: '30' },
      { label: '34' },
      { label: '38' },
      { label: '42' },
      { label: '46' },
      { label: '50' },
      { label: '72' },
    ],
  },
  {
    label: '字体增大',
    icon: IconClass.FONT_ADD,
  },
  {
    label: '字体减小',
    icon: IconClass.FONT_MIN,
  },
  {
    label: '字体颜色',
    icon: IconClass.FONT_COLOR,
    type: editHandleType.DROP_DOWN,
    value: 'fontColor',
    children: [
      {
        label: '黑色',
        value: '#000000',
        children: [
          { label: '黑色1', value: '#000000' },
          { label: '黑色2', value: '#222' },
          { label: '黑色3', value: '#444' },
          { label: '黑色4', value: '#666' },
          { label: '黑色5', value: '#888' },
          { label: '黑色6', value: '#ccc' },
          { label: '黑色7', value: '#eee' },
          { label: '黑色8', value: '#fff' },
        ],
      },
      {
        label: '红色',
        value: '#FF0000',
        children: [
          { label: '红色1', value: '#FF0000' },
          { label: '红色2', value: '#FF1E1E' },
          { label: '红色3', value: '#FF3F3F' },
          { label: '红色4', value: '#FF5A5A' },
          { label: '红色5', value: '#FE7979' },
          { label: '红色6', value: '#FE9797' },
          { label: '红色7', value: '#FFAEAE' },
          { label: '红色8', value: '#FFE4E4' },
        ],
      },
      {
        label: '绿色',
        value: '#027E08',
        children: [
          { label: '绿色1', value: '#027E08' },
          { label: '绿色2', value: '#118817' },
          { label: '绿色3', value: '#258C2A' },
          { label: '绿色4', value: '#388F3C' },
          { label: '绿色5', value: '#49934C' },
          { label: '绿色6', value: '#70B473' },
          { label: '绿色7', value: '#90CC93' },
          { label: '绿色8', value: '#C4E8C6' },
        ],
      },
      {
        label: '蓝色',
        value: '#007DFE',
        children: [
          { label: '蓝色1', value: '#007DFE' },
          { label: '蓝色2', value: '#409EFF' },
          { label: '蓝色3', value: '#5AABFF' },
          { label: '蓝色4', value: '#6FB5FE' },
          { label: '蓝色5', value: '#8BC3FE' },
          { label: '蓝色6', value: '#AAD3FE' },
          { label: '蓝色7', value: '#CCE4FE' },
          { label: '蓝色8', value: '#EDF6FF' },
        ],
      },
      {
        label: '黄色',
        value: '#FFD700',
        children: [
          { label: '黄色1', value: '#FFD700' },
          { label: '黄色2', value: '#FCEE21' },
          { label: '黄色3', value: '#FAF136' },
          { label: '黄色4', value: '#F8F550' },
          { label: '黄色5', value: '#F6F965' },
          { label: '黄色6', value: '#F4FA7A' },
          { label: '黄色7', value: '#F2FA8F' },
          { label: '黄色8', value: '#F0FBAA' },
        ],
      },
      {
        label: '青色',
        value: '#00FFFF',
        children: [
          { label: '青色1', value: '#00FFFF' },
          { label: '青色2', value: '#33FFFF' },
          { label: '青色3', value: '#66FFFF' },
          { label: '青色4', value: '#99FFFF' },
          { label: '青色5', value: '#CCFFFF' },
          { label: '青色6', value: '#E5FFFF' },
          { label: '青色7', value: '#F0FFFF' },
          { label: '青色8', value: '#F5FFFF' },
        ],
      },
      {
        label: '紫色',
        value: '#8A0396',
        children: [
          { label: '紫色1', value: '#8A0396' },
          { label: '紫色2', value: '#A51BB1' },
          { label: '紫色3', value: '#BC36C8' },
          { label: '紫色4', value: '#CB4CD6' },
          { label: '紫色5', value: '#DD68E7' },
          { label: '紫色6', value: '#ED8BF5' },
          { label: '紫色7', value: '#F3ACF9' },
          { label: '紫色8', value: '#F4CBF8' },
        ],
      },
      {
        label: '粉色',
        value: '#FF69B4',
        children: [
          { label: '粉色1', value: '#FF69B4' },
          { label: '粉色2', value: '#FCA3C5' },
          { label: '粉色3', value: '#FCC7D8' },
          { label: '粉色4', value: '#FCEAEF' },
          { label: '粉色5', value: '#FDF0F4' },
          { label: '粉色6', value: '#FDF5F8' },
          { label: '粉色7', value: '#FDF9FA' },
          { label: '粉色8', value: '#FEFBFC' },
        ],
      },
    ],
  },
  {
    label: '背景色',
    icon: IconClass.FONT_BACKGROUND_COLOR,
    type: editHandleType.DROP_DOWN,
    value: 'backColor',
    children: [
      {
        label: '黑色',
        value: '#000000',
        children: [
          { label: '黑色1', value: '#000' },
          { label: '黑色2', value: '#222' },
          { label: '黑色3', value: '#444' },
          { label: '黑色4', value: '#666' },
          { label: '黑色5', value: '#888' },
          { label: '黑色6', value: '#ccc' },
          { label: '黑色7', value: '#eee' },
          { label: '黑色8', value: '#fff' },
        ],
      },
      {
        label: '红色',
        value: '#FF0000',
        children: [
          { label: '红色1', value: '#FF0000' },
          { label: '红色2', value: '#FF1E1E' },
          { label: '红色3', value: '#FF3F3F' },
          { label: '红色4', value: '#FF5A5A' },
          { label: '红色5', value: '#FE7979' },
          { label: '红色6', value: '#FE9797' },
          { label: '红色7', value: '#FFAEAE' },
          { label: '红色8', value: '#FFE4E4' },
        ],
      },
      {
        label: '绿色',
        value: '#027E08',
        children: [
          { label: '绿色1', value: '#027E08' },
          { label: '绿色2', value: '#118817' },
          { label: '绿色3', value: '#258C2A' },
          { label: '绿色4', value: '#388F3C' },
          { label: '绿色5', value: '#49934C' },
          { label: '绿色6', value: '#70B473' },
          { label: '绿色7', value: '#90CC93' },
          { label: '绿色8', value: '#C4E8C6' },
        ],
      },
      {
        label: '蓝色',
        value: '#007DFE',
        children: [
          { label: '蓝色1', value: '#007DFE' },
          { label: '蓝色2', value: '#409EFF' },
          { label: '蓝色3', value: '#5AABFF' },
          { label: '蓝色4', value: '#6FB5FE' },
          { label: '蓝色5', value: '#8BC3FE' },
          { label: '蓝色6', value: '#AAD3FE' },
          { label: '蓝色7', value: '#CCE4FE' },
          { label: '蓝色8', value: '#EDF6FF' },
        ],
      },
      {
        label: '黄色',
        value: '#FFD700',
        children: [
          { label: '黄色1', value: '#FFD700' },
          { label: '黄色2', value: '#FCEE21' },
          { label: '黄色3', value: '#FAF136' },
          { label: '黄色4', value: '#F8F550' },
          { label: '黄色5', value: '#F6F965' },
          { label: '黄色6', value: '#F4FA7A' },
          { label: '黄色7', value: '#F2FA8F' },
          { label: '黄色8', value: '#F0FBAA' },
        ],
      },
      {
        label: '青色',
        value: '#00FFFF',
        children: [
          { label: '青色1', value: '#00FFFF' },
          { label: '青色2', value: '#33FFFF' },
          { label: '青色3', value: '#66FFFF' },
          { label: '青色4', value: '#99FFFF' },
          { label: '青色5', value: '#CCFFFF' },
          { label: '青色6', value: '#E5FFFF' },
          { label: '青色7', value: '#F0FFFF' },
          { label: '青色8', value: '#F5FFFF' },
        ],
      },
      {
        label: '紫色',
        value: '#8A0396',
        children: [
          { label: '紫色1', value: '#8A0396' },
          { label: '紫色2', value: '#A51BB1' },
          { label: '紫色3', value: '#BC36C8' },
          { label: '紫色4', value: '#CB4CD6' },
          { label: '紫色5', value: '#DD68E7' },
          { label: '紫色6', value: '#ED8BF5' },
          { label: '紫色7', value: '#F3ACF9' },
          { label: '紫色8', value: '#F4CBF8' },
        ],
      },
      {
        label: '粉色',
        value: '#FF69B4',
        children: [
          { label: '粉色1', value: '#FF69B4' },
          { label: '粉色2', value: '#FCA3C5' },
          { label: '粉色3', value: '#FCC7D8' },
          { label: '粉色4', value: '#FCEAEF' },
          { label: '粉色5', value: '#FDF0F4' },
          { label: '粉色6', value: '#FDF5F8' },
          { label: '粉色7', value: '#FDF9FA' },
          { label: '粉色8', value: '#FEFBFC' },
        ],
      },
    ],
  },
  {
    label: '行距',
    icon: IconClass.LINE_HEIGHT,
    isRightPartLine: true,
    type: editHandleType.DROP_DOWN,
    children: [
      { label: '1' },
      { label: '1.15' },
      { label: '1.5' },
      { label: '1.75' },
      { label: '2' },
      { label: '2.5' },
      { label: '3' },
    ],
  },
  {
    label: '加粗',
    icon: IconClass.FONT_BOLD,
  },
  {
    label: '斜体',
    icon: IconClass.FONT_ITALIC,
  },
  {
    label: '下划线',
    icon: IconClass.FONT_UNDERLINE,
  },
  {
    label: '删除线',
    icon: IconClass.FONT_STRIKE_THROUGH,
  },
  {
    label: '上标',
    icon: IconClass.FONT_SUPERSCRIPT,
  },
  {
    label: '下标',
    icon: IconClass.FONT_SUBSCRIPT,
    isRightPartLine: true,
  },
  {
    label: '居左',
    icon: IconClass.JUSTIFY_LEFT,
  },
  {
    label: '居中',
    icon: IconClass.JUSTIFY_CENTER,
  },
  {
    label: '居右',
    icon: IconClass.JUSTIFY_RIGHT,
  },
  {
    label: '两端对齐',
    icon: IconClass.JUSTIFY_END,
  },
  {
    label: '分散对齐',
    icon: IconClass.JUSTIFY_SPACE_AROUND,
    isRightPartLine: true,
  },
  {
    label: '首行缩进',
    icon: IconClass.INDENT_FIRST,
  },
  {
    label: '取消首行缩进',
    icon: IconClass.UNINDENT_FIRST,
  },
  {
    label: '增加缩进量',
    icon: IconClass.ADD_INDENT,
  },
  {
    label: '减少缩进量',
    icon: IconClass.min_INDENT,
    isRightPartLine: true,
  },
  {
    label: '有序列表',
    icon: IconClass.LIST_TO_NUM1,
    type: editHandleType.DROP_DOWN,
    children: [
      {
        label: '数字有序列表1',
        icon: IconClass.LIST_TO_NUM1,
      },
      {
        label: '数字有序列表2',
        icon: IconClass.LIST_TO_NUM2,
      },
      {
        label: '罗马数字有序列表1',
        icon: IconClass.LIST_TO_ROMAN_NUM1,
      },
      {
        label: '罗马数字有序列表2',
        icon: IconClass.LIST_TO_ROMAN_NUM2,
      },
      {
        label: '小写字母有序列表1',
        icon: IconClass.LIST_TO_LOW_LETTER1,
      },
      {
        label: '小写字母有序列表2',
        icon: IconClass.LIST_TO_LOW_LETTER2,
      },
      {
        label: '大写字母有序列表1',
        icon: IconClass.LIST_TO_CASE_LETTER1,
      },
      {
        label: '大写字母有序列表2',
        icon: IconClass.LIST_TO_CASE_LETTER2,
      },
      {
        label: '大写数字有序列表1',
        icon: IconClass.LIST_TO_CASE_NUM1,
      },
      {
        label: '大写数字有序列表2',
        icon: IconClass.LIST_TO_CASE_NUM2,
      },
    ],
  },
  {
    label: '无序列表',
    icon: IconClass.DISORDER_LIST_TO_SOLID_DOT,
    type: editHandleType.DROP_DOWN,
    isRightPartLine: true,
    children: [
      {
        label: '空心菱形无序列表',
        icon: IconClass.DISORDER_LIST_TO_HOLLOW_DIAMOND,
      },
      {
        label: '空心圆点无序列表',
        icon: IconClass.DISORDER_LIST_TO_HOLLOW_DOT,
      },
      {
        label: '空心方点无序列表',
        icon: IconClass.DISORDER_LIST_TO_HOLLOW_SQUARE_DOT,
      },
      {
        label: '实心菱形无序列表',
        icon: IconClass.DISORDER_LIST_TO_SOLID_DIAMOND,
      },
      {
        label: '实心圆点无序列表',
        icon: IconClass.DISORDER_LIST_TO_SOLID_DOT,
      },
      {
        label: '实心方点无序列表',
        icon: IconClass.DISORDER_LIST_TO_SOLID_SQUARE_DOT,
      },
      {
        label: '打勾无序列表',
        icon: IconClass.DISORDER_LIST_TO_TICK,
        isRightPartLine: true,
      },
    ],
  },
  {
    label: '清除格式',
    icon: IconClass.CLEAR_STYLE,
  },
  {
    label: '清空',
    icon: IconClass.CLEAR,
  },
  {
    label: '全选',
    icon: IconClass.SELECT_ALL,
  },
  {
    label: '复制',
    icon: IconClass.COPY,
  },
  {
    label: '剪切',
    icon: IconClass.SHEAR,
  },
  {
    label: '粘贴',
    icon: IconClass.PASTE,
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
  },
  {
    label: '单选框',
    icon: IconClass.RADIO,
  },
  {
    label: '图片',
    icon: IconClass.IMAGE,
    elementType: ElementType.IMAGE,
  },
  {
    label: '条形码',
    icon: IconClass.BAR_CODE,
  },
  {
    label: '二维码',
    icon: IconClass.QR_CODE,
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
  },
  {
    label: '分页符',
    icon: IconClass.BREAK_PAGE_SYMBOL,
    type: editHandleType.DROP_DOWN,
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
    value: 'insertTable',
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
    type: editHandleType.FILE,
    children: file,
  },
  {
    label: '编辑',
    icon: IconClass.EDIT,
    type: editHandleType.EDIT,
    children: edit,
  },
  {
    label: '功能',
    icon: IconClass.FEATURE,
    type: editHandleType.CONTROL,
    children: feature,
  },
  {
    label: '表达式',
    icon: IconClass.EXPRESSION,
    type: editHandleType.EXPRESSION,
    children: medicalExpression,
  },
  {
    label: '表格',
    icon: IconClass.TABLE,
    type: editHandleType.TABLE,
    children: table,
  },
]
