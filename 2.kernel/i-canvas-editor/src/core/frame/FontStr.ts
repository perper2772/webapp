/*
 * @Author: actor
 * @Date: 2024-12-11 16:01:22
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-11 16:52:49
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\core\frame\FontStr.ts
 * @Description: 拼接font字符串
 */
export const getFontStr = (el: any, _data: any) => {
  const { defaultFontSize, defaultFontFamily, scale } = _data,
    font = el.fontFamily || defaultFontFamily,
    size = el.fontSize || defaultFontSize

  return `${el.italic ? 'italic ' : ''}${el.bold ? 'bold ' : ''}${size * scale!}px ${font}`
}
