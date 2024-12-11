/**
 * 拼接font字符串
 */
export const FontStr = (el: any, _data: any) => {
  const { defaultFontSize, defaultFontFamily, scale } = _data,
    font = el.fontFamily || defaultFontFamily,
    size = el.fontSize || defaultFontSize

  return `${el.italic ? 'italic ' : ''}${el.bold ? 'bold ' : ''}${size * scale!}px ${font}`
}
