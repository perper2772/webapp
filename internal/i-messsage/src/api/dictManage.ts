/*
 * @Author: zhaolin
 * @Date: 2024-05-30 14:22:24
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-05-31 11:31:24
 */
import { fetch } from '../utils/network/vHttp'

//诊断字典分页查询
export function diagnosisDictPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/diagnosis/findDiagnosisDictPage',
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

//手术字典分页查询
export function surgeryDictPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/surgery/findSurgeryDictPage',
    params,
  })
}

//手术字典新增修改
export function surgeryDictSave(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/surgery/saveOrUpdateSurgeryDict',
    params,
  })
}

//手术字典删除
export function surgeryDictDelete(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/surgery/removeSurgeryDict',
    params,
  })
}

//基础字典分页查询
export function dictCategoryPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/dict/queryDictionaryPage',
    params,
  })
}

//基础字典新增
export function dictCategoryAdd(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/dict/createDictionary',
    params,
  })
}

//基础字典修改
export function dictCategoryEdit(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/dict/updateDictionary',
    params,
  })
}

//基础字典删除
export function dictCategoryDelete(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: `/hos-emr/origin/emr/dict/deleteDictionaryById?id=${params.id}`,
    params,
  })
}

//基础字典小类分页查询
export function dictSubclassPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hos-emr/origin/emr/dict/queryDictionaryTree',
    params,
  })
}
