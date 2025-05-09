/*
 * @Author: zhaolin
 * @Date: 2024-05-30 14:22:24
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-05-31 11:31:24
 */
import { fetch } from '../utils/network/vHttp'

//诊断字典分页查询
export function messageChannelFindPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageChannel/findList',
    params,
  })
}
//诊断字典新增修改
export function diagnosisDictSave(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/diagnosis/saveOrUpdateDiagnosisDict',
    params,
  })
}

//诊断字典删除
export function diagnosisDictDelete(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/diagnosis/removeDiagnosisDict',
    params,
  })
}
