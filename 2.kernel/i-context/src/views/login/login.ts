import { tool, func } from '@e-hit/shared--utils'
import { http } from '@e-hit/shared--utils'
import { APP_GLOBAL } from '@e-hit/shared--constants'

import { JSEncrypt } from 'jsencrypt'

const psCode =
  'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAhhZpHvvVnhxvJHaB+dUZkR5U/B7qt1rjJTpx8+bJV+2nWt0dvr8B1TST+qTPnn8SXmxJId+LKuUgCs+QekybIHm+1oKCbLHltNzh6+QhF1WftqJH62D7YMWmtPXUZ06bg7Lb6wgG4GofBz/yXuP7ozKnqNDyi8KlVGi9Dq6QohM7/GUytjnI+D6JBDpw0COTYkWh/h6XfGcKb7lLgilyPj1gOKhwwM7nM/efdFf6XeeIJPM4F9ESJ5Q7Ttwmdjwf9UHSCFh7IhKlWBSwI5CuAWia7hBLeNHgl3tZmK6Wzxcpd/HaWwDgTyiD9J1EHWj06AUrFry+kPbUrKnEIL8HVwIDAQAB'
// 创建加密实例
export const encryptor = new JSEncrypt()

encryptor.setPublicKey(psCode)

//用户登录验证
export const UA_VERIFY = (USER_CODE: string, USER_PWD: string, UA_ID: string, paramObj: any) => {
  return new Promise((resolve, reject) => {
    //用户密码验证
    const url = APP_GLOBAL.API['BASE']['login']
    const params = { loginName: USER_CODE, loginPassword: USER_PWD ? encryptor.encrypt(USER_PWD) : null, accId: UA_ID, ...paramObj }
    http
      .requestJSON('post', url, params)
      .then((response) => {
        resolve(response.data)
      })
      .catch((error) => {
        reject(error)
      })
  })
}

export function UA_FORMAT(USER: any, ACCESS: any) {
  let LOGON = {
    ...USER,
  }
  if (ACCESS) {
    LOGON['ACC.ID'] = USER.accId || '' // ACC.ID
    LOGON['ORG.ID'] = USER.orgId || '' //组织ID
    LOGON['ORG.CODE'] = USER.orgCode || '' //组织编码
    LOGON['ORG.NAME'] = USER.orgName || '' //组织名称
    LOGON['DEP.ID'] = USER.deptId || '' //部门、科室ID
    LOGON['DEP.CODE'] = USER.deptCode || '' //部门编码
    LOGON['DEP.NAME'] = USER.deptName || '' //部门名称
    LOGON['EMP.ID'] = USER.empId || '' //人员ID
    LOGON['EMP.EMPCODE'] = USER.empCode || '' //人员编码
    LOGON['EMP.NAME'] = USER.empName || '' //人员名称
    LOGON['POSITION.ID'] = USER.posId || ''
    LOGON['POSITION.CODE'] = USER.posCode || ''
    LOGON['POSITION.NAME'] = USER.posName || ''
    LOGON['STATION.ID'] = USER.stationId || ''
    LOGON['STATION.CODE'] = USER.stationCode || ''
    LOGON['STATION.NAME'] = USER.stationName || ''
    LOGON['ROLE.ID'] = USER.roleId || '' //角色ID
    LOGON['ROLE.CODE'] = USER.roleCode || '' //角色编码
    LOGON['ROLE.NAME'] = USER.roleName || '' //角色名称
    LOGON['ROLE.WF'] = USER.workFlowId || '' //角色工作流
    LOGON['ROLE.HOME'] = USER.home
    LOGON['USER.ID'] = USER.userId //用户ID
    LOGON['USER.CODE'] = USER.userLoginName //用户编码
    LOGON['USER.NAME'] = USER.userDisplayName //角色首页
    LOGON['deptType'] = USER.deptType // 科室名称
    LOGON['empType'] = USER.empType // 人员类型
    // LOGON['UA.ID'] = USER.L //权限ID
  }
  return LOGON
}

export function GET_DEFAULT_UA(ua_ary: any) {
  let def = {},
    first = {}
  for (let i = 0; i < ua_ary.length; i++) {
    const row = ua_ary[i]
    if (i == 0) {
      first = row
    }
    if (row['ISDEFAULT'] == 'Y') {
      def = row
      break
    }
  }
  if (JSON.stringify(def == '{}')) {
    def = first
  }
  return def
}
