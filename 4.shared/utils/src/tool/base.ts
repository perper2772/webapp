/**
 * 获取数据类型
 * @param {any} value 需要判断的值
 * @return "String","Object","Array"...
 */
export const getType = function (value) {
  return Object.prototype.toString.call(value).slice(8, -1)
}

export const isDef = function (val) {
  return val !== undefined && val !== null
}

export const isNumberStr = function (str) {
  return /^[+-]?(0|([1-9]\d*))(\.\d+)?$/g.test(str)
}

export const deepClone = function (obj) {
  const _toString = Object.prototype.toString
  // null, undefined, non-object, function
  if (!obj || typeof obj !== 'object') {
    return obj
  }
  // DOM Node
  if (obj.nodeType && 'cloneNode' in obj) {
    return obj.cloneNode(true)
  }
  // Date
  if (_toString.call(obj) === '[object Date]') {
    return new Date(obj.getTime())
  }
  // RegExp
  if (_toString.call(obj) === '[object RegExp]') {
    const flags = []
    if (obj.global) {
      flags.push('g')
    }
    if (obj.multiline) {
      flags.push('m')
    }
    if (obj.ignoreCase) {
      flags.push('i')
    }

    return new RegExp(obj.source, flags.join(''))
  }
  const result = Array.isArray(obj) ? [] : obj.constructor ? new obj.constructor() : {}
  for (const key in obj) {
    result[key] = deepClone(obj[key])
  }
  return result
}

/**
 * 身份证出生日期正则判断
 * @param val
 * @returns {boolean}
 */
export const IsIdCard = function (val) {
  var pattern = /^(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)$/
  if (pattern.test(val)) {
    var year = val.substring(0, 4)
    var month = val.substring(4, 6)
    var date = val.substring(6, 8)
    var date2 = new Date(year + '-' + month + '-' + date)
    if (date2 && date2.getMonth() == parseInt(month) - 1) {
      return true
    }
  }
  return false
}

/**
 * 身份证后几位正则判断
 * @param val
 * @returns {boolean}
 */
export const checkCode = function (val) {
  var p = /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/
  var factor = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
  var parity = [1, 0, 'X', 9, 8, 7, 6, 5, 4, 3, 2]
  var code = val.substring(17)
  if (p.test(val)) {
    var sum = 0
    for (var i = 0; i < 17; i++) {
      sum += val[i] * factor[i]
    }
    if (parity[sum % 11] == code.toUpperCase()) {
      return true
    }
  }
  return false
}

/**
 * 身份证获取年龄
 * @param idCard 身份证号
 */
export const idCardToAge = (idCard) => {
  var reg = /^\d{17}[\dXx]$/

  if (!reg.test(idCard)) return
  // 获取出生日期
  const yearBirth = idCard.substring(6, 10)
  const monthBirth = idCard.substring(10, 12)
  const dayBirth = idCard.substring(12, 14)

  // 获取当前年月日并计算年龄
  const myDate = new Date()
  const monthNow = myDate.getMonth() + 1
  const dayNow = myDate.getDate()
  let age = myDate.getFullYear() - yearBirth

  if (monthNow < monthBirth || (monthNow == monthBirth && dayNow < dayBirth)) {
    age--
  }

  return age
}

/**
   * 
  
   *
   * @param birthDay 出身日期
   * @returns {string} 年龄 大于1年显示x岁，小于一年显示x月x天
   */
export const birthdayToAge = (birthday) => {
  if (birthday) {
    birthday = new Date(birthday.replace(/-/g, '/'))
    birthday = [birthday.getFullYear(), birthday.getMonth() + 1, birthday.getDate()]
    // 新建日期对象
    let date = new Date()
    // 今天日期，数组，同 birthday
    let today = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    // 分别计算年月日差值
    let age = today.map((val, index) => {
      return val - birthday[index]
    })
    // 当天数为负数时，月减 1，天数加上月总天数
    if (age[2] < 0) {
      // 简单获取上个月总天数的方法，不会错
      let lastMonth = new Date(today[0], today[1], 0)
      age[1]--
      age[2] += lastMonth.getDate()
    }
    // 当月数为负数时，年减 1，月数加上 12
    if (age[1] < 0) {
      age[0]--
      age[1] += 12
    }
    var fullAge = ''
    // 大于一年显示多少岁
    if (age[0]) {
      fullAge = age[0] + '岁'
      return fullAge
    }
    // 小于一年显示多少个月多少天
    if (age[1]) {
      fullAge = age[1] + '月'
    }
    if (age[2]) {
      fullAge += age[2] + '天'
    }
    return fullAge
  }
}

/**
 * 获取url参数值
 * @param {String} name 参数名称(不传则返回一个全部参数对象)
 */
export const getUrlParam = function (name?, href = (window?.rawWindow || window).location.href) {
  let i = href.indexOf('?')
  if (i < 0) return null
  let str = href.slice(i)
  if (!str) return null
  let arr = str.match(/([^?&=#]+)=([^?&=#/]*)/g)
  if (!arr) return null
  let obj = {}
  arr.forEach((v) => {
    let temp = v.split('=')
    if (temp.length > 0) {
      obj[temp[0]] = decodeURI(temp[1])
    }
  })
  if (name) return obj[name]
  return obj
}

export const isParent = function (obj, parentObj) {
  while (obj != undefined && obj != null && obj.tagName.toUpperCase() != 'BODY') {
    if (obj == parentObj) {
      return true
    }
    obj = obj.parentNode
  }
  return false
}

/**
 * 扁平数据转树
 * @param data 数据对象
 * @param id 数据id属性名
 * @param pid 上一级数据id属性名
 * @param root 根节点值
 */
export const convert2Tree = (data, id = 'id', pid = 'pid', root = '') => {
  if (!id) return console.warn('convert2Tree方法需要传入数据id')
  if (!pid) return console.warn('convert2Tree方法需要传入数据pid')
  let cache = {}
  data.forEach((item) => {
    item.children = []
    cache[item[id]] = item
  })
  return data.filter((item) => {
    if (item[pid] !== root) {
      if (item[pid]) cache[item[pid]].children.push(item)
      return false
    }
    return true
  })
}

/**
 * 对象深度copy赋值
 * @param target 要赋值得对象
 * @param source 取值对象
 */
export const deepAssignObj = (target, source) => {
  for (const k in target) {
    if (target[k] && Object.prototype.toString.call(target[k]) == '[object Object]') {
      if (source[k]) deepAssignObj(target[k], source[k])
    } else if (source.hasOwnProperty(k)) {
      if (source[k] !== null) {
        target[k] = source[k]
      }
    }
  }
}

/***
 * 根据系统字体计算宽度
 * @param {size} size px 、 %  、 rem
 * @returns
 */
export const sizeCalc = (size: number | string) => {
  const themFontSize: number | string = window.sessionStorage.getItem('fontSize') || ''
  const baseFont = parseInt(themFontSize) || ''

  if (!baseFont) return size
  let formatNum // 设置长度的数字值
  let lastPrex // 长度单位 px 、 %  、 rem 、

  // 当为字符串时拆分单位
  if (typeof size === 'string') {
    formatNum = parseInt(size)
    lastPrex = size.substring(formatNum.toString().length)
  }

  //
  if (typeof size === 'number') formatNum = size

  if (formatNum) {
    // 根据当前主题字体比例设置相对大小
    const calcSize = Math.round((baseFont / 12) * formatNum)
    return lastPrex ? `${calcSize}${lastPrex}` : calcSize
  }
  return size
}

/**
 * 下载文件方法
 * @param {string|Blob} file - 文件地址或 blob 对象
 * @param {string} [fileName] - 下载文件名（可选）
 */
export function downloadFile(res: Response) {
  const fileName = res.headers.get('Content-Disposition')?.match(/filename="(.+)"/)?.[1] || 'download.xlsx'

  const file = res.data

  if (typeof file === 'string') {
    // 情况 1：文件是 URL 地址
    const link = document.createElement('a')
    link.href = file
    link.download = fileName || ''
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  } else if (file instanceof Blob) {
    // 情况 2：Blob 文件（如接口返回数据）
    const blobUrl = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = fileName || 'download'
    link.click()
    URL.revokeObjectURL(blobUrl) // 释放内存
  } else {
    console.error('Unsupported file type')
  }
}
