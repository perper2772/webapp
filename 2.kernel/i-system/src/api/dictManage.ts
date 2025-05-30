import { fetch } from '../utils/network/vHttp'

//基础字典分页查询
export function dictCategoryPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/origin/system/dict/queryDictionaryPage',
    params,
  })
}

//基础字典新增
export function dictCategoryAdd(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/origin/system/dict/createDictionary',
    params,
  })
}

//基础字典修改
export function dictCategoryEdit(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/origin/system/dict/updateDictionary',
    params,
  })
}

//基础字典删除
export function dictCategoryDelete(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: `/origin/system/dict/deleteDictionaryById?id=${params.id}`,
  })
}

//基础字典小类分页查询
export function dictSubclassPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/origin/system/dict/queryDictionaryTree',
    params,
  })
}
