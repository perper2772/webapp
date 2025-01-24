/*
 * @Author: actor
 * @Date: 2023-12-25 10:10:03
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-24 11:01:37
 * @FilePath: \webapp\2.kernel\i-editor\src\utils\generateMixed.ts
 * @Description: 随机生产字母加数字的字符串
 */
/**
 * @param length 生成的长度
 */
export const generateRandomString = (length: number = 20) => {
  const characters: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789~@#$^&_'
  return Array.from({ length }, () => characters[Math.floor(Math.random() * characters.length)]).join('')
}
