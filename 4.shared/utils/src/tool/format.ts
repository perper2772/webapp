import { useDictStore } from '@e-hit/shared--stores'
export const dateformat = function (date: Date = new Date(), formatstr: string) {
  var result = ''

  if (!date) return
  var _year = date.getFullYear() + ''
  var _month = date.getMonth() + 1 + ''
  _month = (_month.length == 1 ? '0' : '') + _month
  var _date = date.getDate() + ''
  _date = (_date.length == 1 ? '0' : '') + _date
  var _hour = date.getHours() > 9 ? date.getHours().toString() : '0' + date.getHours()
  var _minute = date.getMinutes() > 9 ? date.getMinutes().toString() : '0' + date.getMinutes()
  var _second = date.getSeconds() > 9 ? date.getSeconds().toString() : '0' + date.getSeconds()
  var format = formatstr || 'yyyymmdd'
  format = format.toLowerCase()
  switch (format) {
    case 'yyyy-mm-dd':
      result = _year + '-' + _month + '-' + _date
      break
    case 'y-m-d':
      result = _year + '-' + _month + '-' + _date
      break
    case 'yyyy-mm':
      result = _year + '-' + _month
      break
    case 'dd/mm/yyyy':
      result = _date + '/' + _month + '/' + _year
      break
    case 'mm/dd/yyyy':
      result = _month + '/' + _date + '/' + _year
      break
    case 'mm/dd/yyyy hh:mm:ss':
      result = _month + '/' + _date + '/' + _year + ' ' + _hour + ':' + _minute + ':' + _second
      break
    case 'yyyy-mm-dd hh:mm:ss':
      result = _year + '-' + _month + '-' + _date + ' ' + _hour + ':' + _minute + ':' + _second
      break
    case 'hh:mm:ss':
      result = _hour + ':' + _minute + ':' + _second
      break
    case 'yyyymm':
      result = _year + _month
      break
    case 'yyyymmddhhmmss':
      result = _year + _month + _date + _hour + _minute + _second
      break
    case 'yymm':
      result = _year.substr(2, 2) + _month
      break
    case 'yyyy':
      result = _year
      break
    case 'yyyymmdd':
      result = _year + _month + _date
      break
    default:
      result = _year + _month + _date
  }
  return result
}

export const dayFormat = () => {}
/**
 * 对象取值
 * @param obj obj对象
 */
export const pointer = (obj, path = []) => {
  return new Proxy(() => {}, {
    get(target, property) {
      return pointer(obj, path.concat(property))
    },
    apply(target, self, args) {
      let val = obj
      let parent
      for (let i = 0; i < path.length; i++) {
        if (val === null || val === undefined) break
        parent = val
        val = val[path[i]]
      }
      if (val === null || val === undefined) {
        val = args[0]
      }
      return val
    },
  })
}

export const numberToFixed = (value, fixed = 2) => {
  return isNumber(value) ? value.toFixed(fixed) : value
}

/**
 * 返回当前指定日期天数
 * @param num 指定天 1 1天前, -2 2天后
 * @param startEnd start 起始时间 end结束时间
 * @param date 当前时间 默认当天
 */

export const appointDay = (num = 0, startEnd = '', date = null) => {
  let defaultDateFormat = 'YYYY-MM-DD'
  // let dates = moment(date ? date : new Date())
  //   .subtract(num, 'days')
  //   .format(defaultDateFormat)
  // if (startEnd == 'start') {
  //   dates += ' 00:00:00'
  // } else if (startEnd == 'end') {
  //   dates += ' 23:59:59'
  // }
  // return dates
}

/**
 *  公共字典根据 code 编码返回公共字典文本显示内容
 */
export const dictName = (code) => {
  if (!code) return
  const DictStore = useDictStore()
  return DictStore.GET_NAME(code)
}
