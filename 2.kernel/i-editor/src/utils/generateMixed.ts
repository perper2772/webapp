/*
 * @Author: actor
 * @Date: 2023-12-25 10:10:03
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-06-03 15:05:35
 * @FilePath: \wos-web\2.kernel\i-editor\src\utils\generateMixed.ts
 * @Description: 随机生产字母加数字的字符串
 */
/**
 * @param length 生成的长度
 */
export const generateRandomString = (length: number = 20, isOnlyLetter?: boolean) => {
  const characters: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789~@#$^&_',
    characters2: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

  if (!!isOnlyLetter) {
    return Array.from({ length }, () => characters2[Math.floor(Math.random() * characters2.length)]).join('')
  } else {
    return Array.from({ length }, () => characters[Math.floor(Math.random() * characters.length)]).join('')
  }
}
