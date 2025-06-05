/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-04-03 16:19:48
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-08 14:06:55
 * @FilePath: \webapp\2.kernel\i-editor\src\api\eventAttribute.ts
 * @Description: 接口
 */
import { fetch } from '../utils/network/vHttp'

//公共字典查询
export function getComKeyValue(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/dictCom/getComKeyValue',
    params,
  })
}

//基础字典查询
export function getDictDataEle(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/dictCom/getDictDataEle',
    params,
  })
}

// 查询行政区域数据
export function areaInfoQuery(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/area/queryAreaInfo',
    params,
  })
}

export function queryDataElementTree(): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/dataEle/queryDataElementTree',
  })
}

//患者诊断查询
export function selectDiagnoseRecordList(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/hospitalizedRegister/selectDiagnoseRecordList',
    params,
  })
}

//签名保存
export function saveSign(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/sign/saveSign',
    params,
  })
}

//删除签名
export function deleteSign(id: number): Promise<unknown> {
  return fetch({
    method: 'post',
    url: `/hos-emr/origin/emr/sign/deleteSignById?id=${id}`,
  })
}

//签名列表查询
export function querySignList(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/sign/querySignList',
    params,
  })
}

//账号查询用户
export function beforeLoginGetUserName(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: window.APP_GLOBAL.CONFIG.BASE_URL + '/hit-basis/origin/system/sysUser/beforeLoginGetUserName',
    params,
  })
}

//用户登录验证
export function beforeLoginGetRoleList(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: window.APP_GLOBAL.CONFIG.BASE_URL + '/hit-basis/origin/system/sysUser/beforeLoginGetRoleList',
    params,
    config: { noPrompt: true },
  })
}
