/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-04-09 17:26:03
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-11 16:40:01
 * @FilePath: \editor\2.kernel\i-editor\src\dataset\mock\rightMenuData.ts
 * @Description: 右键菜单数据
 */
import { IEditorToolBar } from '../../interface/IToolBar'

import { IconClass } from '../../dataset/enum/IconClass'
//通用数据
export const general: IEditorToolBar[] = [
  { label: '复制', icon: IconClass.COPY, value: IconClass.COPY, forbidden: false },
  { label: '剪切', icon: IconClass.SHEAR, value: IconClass.SHEAR, forbidden: false },
  { label: '粘贴', icon: IconClass.PASTE, value: IconClass.PASTE, forbidden: false },
  { label: '撤销', icon: IconClass.UNDO, value: IconClass.UNDO, forbidden: false },
  { label: '全选', icon: IconClass.SELECT_ALL, value: IconClass.SELECT_ALL, forbidden: false, isBottomPartLine: true },
]
//表格数据
export const unselectedTable: IEditorToolBar[] = [
  {
    label: '插入',
    icon: IconClass.INSERT_TOP_ROW,
    value: IconClass.INSERT_TOP_ROW,
    forbidden: false,
    children: [
      { label: '上方插一行', icon: IconClass.INSERT_TOP_ROW, value: IconClass.INSERT_TOP_ROW, forbidden: false },
      { label: '下方插一行', icon: IconClass.INSERT_BOTTOM_ROW, value: IconClass.INSERT_BOTTOM_ROW, forbidden: false },
      { label: '上方插多行', icon: IconClass.INSERT_TOP_MORE_ROW, value: IconClass.INSERT_TOP_MORE_ROW, forbidden: false },
      { label: '下方插多行', icon: IconClass.INSERT_BOTTOM_MORE_ROW, value: IconClass.INSERT_BOTTOM_MORE_ROW, forbidden: false },
      { label: '左侧插入一列', icon: IconClass.INSERT_LEFT_COL, value: IconClass.INSERT_LEFT_COL, forbidden: false },
      { label: '右侧插入一列', icon: IconClass.INSERT_RIGHT_COL, value: IconClass.INSERT_RIGHT_COL, forbidden: false },
      { label: '左侧插入多列', icon: IconClass.INSERT_LEFT_MORE_COL, value: IconClass.INSERT_LEFT_MORE_COL, forbidden: false },
      {
        label: '右侧插入多列',
        icon: IconClass.INSERT_RIGHT_MORE_COL,
        value: IconClass.INSERT_RIGHT_MORE_COL,
        forbidden: false,
      },
    ],
  },
  {
    label: '合并',
    icon: IconClass.TABLE_MERGE_CELL,
    value: IconClass.TABLE_MERGE_CELL,
    forbidden: false,
    children: [
      { label: '合并单元格', icon: IconClass.TABLE_MERGE_CELL, value: IconClass.TABLE_MERGE_CELL, forbidden: false },
      {
        label: '取消合并单元格',
        icon: IconClass.TABLE_CANCEL_MERGE_CELL,
        value: IconClass.TABLE_CANCEL_MERGE_CELL,
        forbidden: false,
      },
      { label: '向右合并', icon: IconClass.MERGE_Right, value: IconClass.MERGE_Right, forbidden: false },
      { label: '向下合并', icon: IconClass.MERGE_BOTTOM, value: IconClass.MERGE_BOTTOM, forbidden: false },
      { label: '向右合并', icon: IconClass.MERGE_Right, value: IconClass.MERGE_Right, forbidden: false },
    ],
  },
  {
    label: '边框设置',
    icon: IconClass.TABLE_NO_BORDER,
    value: IconClass.TABLE_NO_BORDER,
    forbidden: false,
    children: [
      { label: '所有边框', icon: IconClass.TABLE_All_BORDER, value: IconClass.TABLE_All_BORDER, forbidden: false },
      { label: '无边框', icon: IconClass.TABLE_NO_BORDER, value: IconClass.TABLE_NO_BORDER, forbidden: false },
      { label: '外边框', icon: IconClass.TABLE_OUTSIDE_BORDER, value: IconClass.TABLE_OUTSIDE_BORDER, forbidden: false },
      { label: '上边框', icon: IconClass.TABLE_TOP_BORDER, value: IconClass.TABLE_TOP_BORDER, forbidden: false },
      { label: '下边框', icon: IconClass.TABLE_BOTTOM_BORDER, value: IconClass.TABLE_BOTTOM_BORDER, forbidden: false },
      { label: '右边框', icon: IconClass.TABLE_RIGHT_BORDER, value: IconClass.TABLE_RIGHT_BORDER, forbidden: false },
      { label: '左边框', icon: IconClass.TABLE_LEFT_BORDER, value: IconClass.TABLE_LEFT_BORDER, forbidden: false },
      {
        label: '单元格外边框',
        icon: IconClass.TABLE_CELL_BORDER,
        value: IconClass.TABLE_CELL_BORDER,
        forbidden: false,
      },
    ],
  },
  {
    label: '插入线条',
    icon: IconClass.TABLE_FORWARD_SLASH_LINE,
    value: IconClass.TABLE_FORWARD_SLASH_LINE,
    forbidden: false,
    children: [
      { label: '正斜线', icon: IconClass.TABLE_FORWARD_SLASH_LINE, value: IconClass.TABLE_FORWARD_SLASH_LINE, forbidden: false },
      { label: '反斜线', icon: IconClass.TABLE_BACK_SLASH_LINE, value: IconClass.TABLE_BACK_SLASH_LINE, forbidden: false },
      {
        label: '正中斜线',
        icon: IconClass.TABLE_MIDDLE_FORWARD_SLASH_LINE,
        value: IconClass.TABLE_MIDDLE_FORWARD_SLASH_LINE,
        forbidden: false,
      },
      {
        label: '反中斜线',
        icon: IconClass.TABLE_MIDDLE_BACKSLASH_LINE,
        value: IconClass.TABLE_MIDDLE_BACKSLASH_LINE,
        forbidden: false,
      },
      { label: '左上双斜线', icon: IconClass.TOP_LEFT_DOUBLE_LINE, value: IconClass.TOP_LEFT_DOUBLE_LINE, forbidden: false },
      {
        label: '左下双斜线',
        icon: IconClass.BOTTOM_LEFT_DOUBLE_LINE,
        value: IconClass.BOTTOM_LEFT_DOUBLE_LINE,
        forbidden: false,
      },
      { label: '右上双斜线', icon: IconClass.TOP_RIGHT_DOUBLE_LINE, value: IconClass.TOP_RIGHT_DOUBLE_LINE, forbidden: false },
      {
        label: '右下双斜线',
        icon: IconClass.BOTTOM_RIGHT_DOUBLE_LINE,
        value: IconClass.BOTTOM_RIGHT_DOUBLE_LINE,
        forbidden: false,
      },
    ],
  },
  {
    label: '删除',
    icon: IconClass.DELETE_TABLE,
    value: IconClass.DELETE_TABLE,
    forbidden: false,
    children: [
      { label: '删除表格', icon: IconClass.DELETE_TABLE, value: IconClass.DELETE_TABLE, forbidden: false },
      { label: '删除行', icon: IconClass.DELETE_TABLE_ROW, value: IconClass.DELETE_TABLE_ROW, forbidden: false },
      { label: '删除列', icon: IconClass.DELETE_TABLE_COL, value: IconClass.DELETE_TABLE_COL, forbidden: false },
      { label: '清空单元格', icon: IconClass.CLEAR_TABLE_CELL, value: IconClass.CLEAR_TABLE_CELL, forbidden: false },
    ],
  },
]
