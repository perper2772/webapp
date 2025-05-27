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
