/**
 * 通过value返回枚举对应的key、name
 * @param nameCodeEnum 枚举对象名
 * @param valueEnum value值
 * @param getName 是否返回name 默认不返回
 */

export function getEnumKey(nameCodeEnum: any, valueEnum: string | number, getName: boolean) {
  if (nameCodeEnum && valueEnum !== undefined) {
    let enumKey = null
    for (let key in nameCodeEnum) {
      if (!getName) {
        for (let k in nameCodeEnum[key]) {
          if (nameCodeEnum[key][k] == valueEnum) {
            enumKey = key
            return enumKey
          }
        }
      } else {
        if (nameCodeEnum[key].value == valueEnum) {
          return nameCodeEnum[key].label
        }
      }
    }
  }
}

export const MessageStatus = {
  UNREAD: { label: '未读', value: 0 },
  READ: { label: '已读', value: 1 },
}

export const NotifyType = {
  ALL: { label: '全部', value: '' },
  NOTICE_COMMON: { label: '普通', value: 0 },
  NOTICE_ORDER: { label: '医嘱', value: 1 },
  NOTICE_CONSULT: { label: '会诊', value: 2 },
  NOTICE_CRITICAL: { label: '危急值', value: 3 },
  NOTICE_REMOTE_CONSULTATION: { label: '远程会诊', value: 4 },
}
