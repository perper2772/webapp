/*
 * @Author: actor
 * @Date: 2023-12-25 10:10:03
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-14 12:41:23
 * @FilePath: \webapp\2.kernel\i-editor\src\utils\generateMixed.ts
 * @Description: 随机生产字母加数字的字符串
 */
/**
 * @param length 生成的长度
 */
export const generateRandomString = (length: number = 30) => {
  const characters: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  return Array.from({ length }, () => characters[Math.floor(Math.random() * characters.length)]).join('')
}
