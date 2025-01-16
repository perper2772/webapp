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
