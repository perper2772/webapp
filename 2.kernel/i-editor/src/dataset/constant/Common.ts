/*
 * @Author: actor
 * @Date: 2024-12-18 18:17:23
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-20 16:58:42
 * @FilePath: \wos-web\2.kernel\i-editor\src\dataset\constant\Common.ts
 * @Description: 公共的一些配置
 */
export const ZERO = '\u200B' // 零宽度空格符
export const WRAP = '\n' // 表示换行符
export const PAGE = '\f' // 表示换页

export const HORIZON_TAB = '\t' // 表示一个制表符（Tab键产生的空格）
export const NBSP = '\u0020' // 空格字符
export const NON_BREAKING_SPACE = '&nbsp;' // 不换行空格
export const PUNCTUATION_LIST = [
  // 符号
  '·',
  '、',
  ':',
  '：',
  ',',
  '，',
  '.',
  '。',
  ';',
  '；',
  '?',
  '？',
  '!',
  '！',
]

export const CONTROL_TYPE = {
  TYPE1: 1, // 小括号
  TYPE2: 2, // 大括号
}

// 控件作为哪一个字段的值为显示在编辑器中
export const SHOW_KEY_VAL = {
  CODE_KEY: '编码',
  NAME_KEY: '值域/名称',
}

export const CONTROL_SYMBOL = {
  CONTROL_TYPE_1: '{}',
  CONTROL_TYPE_2: '[]',
}

export const INHERIT_STYLE = [
  'fontFamily',
  'fontSize',
  'color',
  'backgroundColor',
  'lineSpace',
  'bold',
  'italic',
  'underLine',
  'lineThrough',
  'textAlign',
]
