/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-13 18:55:51
 * @FilePath: \webapp\2.kernel\i-editor\src\utils\objectsEqualExcept.ts
 * @Description: 对象比较
 */
const isIncludesKey = (ignoredPropArr: string[], str: string) => {
  for (const key of ignoredPropArr) {
    if (key === str) return true
  }
  return false
}

/**
 * 验证两个对象除开某些属性，其他属性以及值是否相同
 * @param obj1 比较对象1
 * @param obj2 比较对象2
 * @param ignoredPropArr 除开的属性
 * */
export const objectsEqualExcept = (obj1: any, obj2: any, ignoredPropArr: string[]) => {
  // 获取两个对象的所有键
  const keys1 = Object.keys(obj1)
  const keys2 = Object.keys(obj2)

  // 如果键的数量不同，对象不可能相等
  if (keys1.length !== keys2.length) {
    return false
  }

  // 检查所有非忽略键是否相等
  for (const key of keys1) {
    if (!isIncludesKey(ignoredPropArr, key)) {
      if (!obj2.hasOwnProperty(key) || obj1[key] !== obj2[key]) {
        return false
      }
    }
  }
  return true
}
