/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-18 15:21:40
 * @FilePath: \wos-web\2.kernel\i-editor\src\utils\objectsEqualExcept.ts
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
  let keys1 = Object.keys(obj1)
  let keys2 = Object.keys(obj2)

  /// 比较值钱线删除不需要比较的属性
  if (!!ignoredPropArr.length) {
    keys1 = keys1.filter((str: string) => !ignoredPropArr.includes(str))
    keys2 = keys2.filter((str: string) => !ignoredPropArr.includes(str))
  }

  // 如果键的数量不同，对象不可能相等
  if (keys1.length !== keys2.length) {
    return false
  }

  // 检查所有非忽略键是否相等(数组和对象转成字符串比较)
  for (const key of keys1) {
    if (!isIncludesKey(ignoredPropArr, key)) {
      // if (
      //   !obj2.hasOwnProperty(key) ||
      //   (typeof obj1[key] == 'string' && obj1[key] !== obj2[key]) ||
      //   (typeof obj1[key] == 'object' && JSON.stringify(obj1[key]) !== JSON.stringify(obj2[key]))
      // ) {
      //   return false
      // }
      if (
        !obj2.hasOwnProperty(key) ||
        (typeof obj1[key] == 'object' && JSON.stringify(obj1[key]) !== JSON.stringify(obj2[key])) ||
        obj1[key] !== obj2[key]
      ) {
        return false
      }
    }
  }
  return true
}
