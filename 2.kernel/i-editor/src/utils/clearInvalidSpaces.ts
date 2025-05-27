/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-16 16:00:11
 * @FilePath: \wos-web\2.kernel\i-editor\src\utils\clearInvalidSpaces.ts
 * @Description: 清空无效空格
 */
export const clearInvalidStrArrSpaces = (strArr: string[]): string[] => {
  // 删除空格项
  let filteredArray1: string[] = strArr.filter((item: string) => item.trim().length > 0)
  // 删除每项开始和结束的空格
  let filteredArray2 = filteredArray1.map((item) => item.replace(/^\s+|\s+$/g, ''))
  return filteredArray2
}
