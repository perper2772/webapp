/*
 * @Author: actor
 * @Date: 2024-12-05 17:03:28
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-09 18:49:32
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\dataset\mock\editorToolBarJson.ts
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
        icon: IconClass.DOCUMENT,
        type: ElementType.DIALOG,
      },
      {
        name: '保存',
        icon: IconClass.SAVE,
        keyboard: 'Ctr+S',
      },
      {
        name: '新建',
        icon: IconClass.NEW_ADD_DOCUMENT,
        keyboard: 'Ctr+N',
        type: ElementType.DIALOG,
      },
      {
        name: '删除',
        icon: IconClass.REMOVE_DOCUMENT,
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
        icon: IconClass.CONTINUE_PRINT,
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
        name: '预览PDF',
        icon: IconClass.VIEW_PDF,
      },
    ],
  },
  {
    name: '编辑',
    icon: IconClass.EDIT,
    children: [
      {
        name: '撤销',
        icon: IconClass.UNDO,
      },
      {
        name: '重做',
        icon: IconClass.REDO,
      },
      {
        name: '字体加粗',
        icon: 'fontBold',
      },
    ],
  },
  {
    name: '功能',
    icon: 'pageMargin',
    children: [
      {
        name: '文本框',
        icon: 'cancel',
      },
      {
        name: '下拉框',
        icon: 'redo',
      },
      {
        name: '日期',
        icon: 'fontBold',
      },
    ],
  },
  {
    name: '表达式',
    icon: 'pageMargin',
    children: [
      {
        name: '体温单',
        icon: 'cancel',
      },
      {
        name: '新生儿体温单',
        icon: 'redo',
      },
      {
        name: '产程图',
        icon: 'fontBold',
      },
    ],
  },
  {
    name: '表格',
    icon: 'pageMargin',
    children: [
      {
        name: '插入表格',
        icon: 'cancel',
      },
      {
        name: '上方插一行',
        icon: 'redo',
      },
      {
        name: '下方插一行',
        icon: 'fontBold',
      },
    ],
  },
  {
    name: '导入导出',
    icon: 'pageMargin',
    children: [
      {
        name: '导入Pdf',
        icon: 'cancel',
      },
      {
        name: '导出Word',
        icon: 'redo',
      },
      {
        name: '导入Word',
        icon: 'fontBold',
      },
    ],
  },
]
