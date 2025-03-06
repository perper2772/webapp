/*
 * @Author: actor
 * @Date: 2025-01-15 13:47:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-15 17:22:28
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\Attr.ts
 * @Description: 新元素需要继承的属性
 */

// 'placeholder',
// 'defaultValue',
// 'minWidth',
// 'borderColor',
// 'borderWidth',
// 'borderType',
// 'borderRadius',
// 'controlType',
// 'required',
// 'isEdit',
// 'format',
// 'isSelection',
// 'type',

// 继承的属性
export const EXTENTS_ATTR: string[] = [
  // 继承控件的属性
  'code',
  'controlId',
  'controlParentId',

  // 继承样式属性
  'fontFamily',
  'color',
  'fontSize',
  'backgroundColor',
  'lineSpace',
  'bold',
  'italic',
  'underLine',
  'lineThrough',
  'textAlign',
]

// 排除的属性
export const EXCLUDE_ATTR: string[] = ['tempIndex']
