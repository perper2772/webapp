import { fetch } from '../utils/network/vHttp'

//公共字典查询
export function getComKeyValue(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/origin/emr/dictCom/getComKeyValue',
    params,
  })
}

//基础字典查询
export function getDictDataEle(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/origin/emr/dictCom/getDictDataEle',
    params,
  })
}

// 查询行政区域数据
export function areaInfoQuery(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/origin/emr/area/queryAreaInfo',
    params,
  })
}
