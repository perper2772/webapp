/*
 * @Author: actor
 * @Date: 2025-04-03 14:47:37
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-29 18:38:52
 * @FilePath: \wos-web\2.kernel\i-editor\src\utils\index.ts
 * @Description:
 */
import { EXCLUDE_ATTR } from '../dataset/constant/Attr'
/**
 * 防抖函数，限制函数的调用频率
 * */
export const debounceFn = <T extends unknown[]>(func: (...arg: T) => unknown, delay: number) => {
  let timer: number
  return function (this: unknown, ...args: T) {
    if (timer) {
      window.clearTimeout(timer)
    }
    timer = window.setTimeout((): void => {
      func.apply(this, args)
    }, delay)
  }
}

/**
 * 判断元素中是否存要排除的某个属性
 * @param obj 当前对象
 * */
export const excludeAttrFn = (obj: any = {}): boolean => {
  let isExist: boolean = false
  if (Object.keys(obj).length > 0) {
    for (let key in obj) {
      if (EXCLUDE_ATTR.includes(key)) {
        isExist = EXCLUDE_ATTR.includes(key)
        break
      }
    }
  }
  return isExist
}

/**
 * 拆分具有占位符 ${xxx} 字符串数据
 * @param str 当前的字符串
 * @param type 返回的类型，1: 只返回排除占位符外的拆开的字符串数组
 *                        2：返回拆开的字符串数组，包含占位符的名字
 *                        3：只返回占位符的字符串数组
 * */
export const splitWithPlaceholders = (payload: any): string[] | undefined => {
  const regex_12 = /([^${}]+)|(\$\{[^{}]*\})/g,
    regex_3 = /\$\{([^}]+)\}/g,
    { str, type = 1 } = payload,
    isLastPlaceholderSymbol: boolean = /\$\{[^}]*\}$/.test(str) // 字符串最后是不是以占位符结束的

  if (type == 1) {
    let matches = [],
      match
    while ((match = regex_12.exec(str)) !== null) {
      if (match[1]) matches.push(match[1])
    }
    if (isLastPlaceholderSymbol) matches.push('')
    return matches
  } else {
    let parts = str.match(type == 2 ? regex_12 : regex_3)
    let matches = parts ? parts.filter((part: string) => part !== '') : []
    if (isLastPlaceholderSymbol && type == 2) matches.push('')
    return matches
  }
}
// export const splitWithPlaceholdersArr = (payload: any): any => {
//   const { json, type = 1, key } = payload
//   if (typeof json === 'string') {
//     return splitWithPlaceholders(json, type)
//   } else {
//     // for (let key in json) {
//     //   json[key] = splitWithPlaceholders(json[key], type)
//     // }
//     // for (let obj of json) {
//     //   if (!!key) {
//     //     obj[key] = splitWithPlaceholders(obj[key], type)
//     //   } else if (obj.hasOwnProperty('value')) {
//     //     obj.value = splitWithPlaceholders(obj.value, type)
//     //   }
//     // }
//     return json
//   }
// }

/**
 * 返回所有json对象所有key的一个字符串
 * @param arr 循环处理的数组对象
 * */
export const findObjKey = (arr: any, key: string): string[] => {
  let keyStrArr: string[] = []
  if (!!arr && arr.length > 0) {
    for (let obj of arr) {
      if (obj.hasOwnProperty(key) && !!obj[key]) {
        keyStrArr.push(obj[key])
      }
    }
  }
  return keyStrArr
}
