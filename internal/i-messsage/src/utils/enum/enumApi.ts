// 模板类型
export const messageTypeOptions = {
  NOTICE: { label: '通知', value: 'NOTICE' },
  BUSINESS: { label: '业务处理', value: 'BUSINESS' },
}
// EMR 业务类型
export const businessEMRTypeOptions = {
  EMR_SIGN_CHECK: { label: '电子病历签名审核', value: 'EMR_SIGN_CHECK' },
  EMR_QUALITY: { label: '电子病历质控', value: 'EMR_QUALITY' },
}
// HIS 业务类型
export const businessHISTypeOptions = {
  NOTICE_COMMON: { label: '普通', value: 0 },
  NOTICE_ORDER: { label: '医嘱', value: 1 },
  NOTICE_CONSULT: { label: '会诊', value: 2 },
  NOTICE_CRITICAL: { label: '危急值', value: 3 },
  NOTICE_EMR_TEMPLATE_REVIEW: { label: '电子病历模版审核', value: 9 },
}
// 应用类型
export const applyTypeOptions = {
  HIS: { label: 'HIS', value: 'HIS' },
  EMR: { label: '电子病历', value: 'EMR' },
}
// 链接类型
export const linkTypeOptions = {
  NL: { label: '内链', value: '1' },
  WL: { label: '外链', value: '2' },
}
export const EffectiveState = {
  SUCCESS: { label: '已生效', value: 1 },
  ERROR: { label: '未生效', value: 0 },
}

// 通知类型
export const NotificationType = {
  XTTZ: { label: '系统通知', value: 1 },
  GG: { label: '公告', value: 2 },
}
// 通知推送状态
export const PushStatus = {
  WTS: { label: '未推送', value: 0 },
  YTS: { label: '已推送', value: 1 },
}

// 业务消息阅读状态
export const ReadState = {
  WCL: { label: '未阅读', value: 0 },
  YCL: { label: '已阅读', value: 1 },
}

export function getEnumName(nameCodeEnum: any, valueEnum: string | number, getKey: boolean = false) {
  if (nameCodeEnum && valueEnum !== undefined) {
    let enumKey = null
    for (let key in nameCodeEnum) {
      if (getKey) {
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

/**
 * 根据 code 从列表中获取指定字段的值
 * @param {Array} list - 数据列表
 * @param {string} code - 查询的 code
 * @param {string} field - 要返回的字段名，默认 'name'
 * @returns {any|null}
 */
export function getValueByCode(list: any, code: any, field = 'name') {
  const item = list.find((item: any) => item.code === code)
  return item ? item[field] : ''
}

export const recursiveAddNewKey = (item: any, keyArr: string[], valArr: string[]): void => {
  // item: 每一条数据
  // keyArr： 需要在每一条数据去新增的字段
  // valArr： 在每条新增字段与keyArr相对应取item中字段的值
  //添加树菜单的label和value字段
  for (let i: number = 0; i < keyArr.length; i++) {
    if (!!item[valArr[i]]) {
      item[keyArr[i]] = item[valArr[i]]
    }
  }
  // 如果有子菜单项，递归处理
  if (item.children) {
    item.children = JSON.parse(JSON.stringify(item.children))
    item.children.forEach((child: any): void => recursiveAddNewKey(child, keyArr, valArr))
  }
}

// =================【 字典code对象】======================
export const GlobalDictCode: any = {
  TEXT_MESSAGE_TYPE: 'TEXT_MESSAGE_TYPE', // 短信类型
  MESSAGE_TEMPLATE_TYPE: 'MESSAGE_TEMPLATE_TYPE', // 站内消息类型
  BUSINESS_TYPE: 'BUSINESS_TYPE', // 站内消息模板应用类型
  IN_MESSAGE_LINK_TYPE: 'IN_MESSAGE_LINK_TYPE', // 站内消息链接类型
  SYSTEM_NOTIIC_TYPE: 'SYSTEM_NOTIIC_TYPE', // 系统通知类型
}
