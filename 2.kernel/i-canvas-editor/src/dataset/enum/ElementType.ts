/*
 * @Author: actor
 * @Date: 2024-10-14 14:47:18
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-11-07 15:27:14
 * @FilePath: \canvas-editor-for-me\src\editor\dataset\enum\ElementType.ts
 * @Description: 绘制canvas节点的类型
 */
export enum ElementType {
  TEXT = 'text', // 文本文字
  IMAGE = 'image', // 图片
  TABLE = 'table', // 表格
  HYPERLINK = 'hyperlink', // 超链接
  SUPERSCRIPT = 'superscript', // 上标
  SUBSCRIPT = 'subscript', // 下标
  SEPARATOR = 'separator', // 分隔符(横线)
  PAGE_BREAK = 'pageBreak', // 分页符
  INPUT = 'input', // 文本输入框
  TEXTAREA = 'textarea', // 多行文本输入框(编辑区)
  CHECKBOX = 'checkbox', // 复选框
  RADIO = 'radio', // 单选框
  DATE = 'date', // 日期
  BLOCK = 'block', // 块级元素
  LIST = 'list', // 列表
}

export enum Component {
  UL = 'ul', //  有序列表
  OL = 'ol', //  无序列表
  CHECKBOXUL = 'checkbox_group', // 复选框组
  RADIOUL = 'radio_group', // 单选框组
  SIGNATURE = 'signature', // 签名
  TOOTH = 'tooth', // 牙位图
  MENSTRUAL = 'menstrual', // 月经图
  FETUS = 'fetus', // 胎位图
}
