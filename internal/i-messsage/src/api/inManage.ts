/*
 * @Author: fangxia
 * @Date: 2025-05-09 13:36:24
 * @LastEditors: fangxia
 * @LastEditTime: 2024-05-09 14:31:24
 */
import { fetch } from '../utils/network/vHttp'

//站内消息的模板配置分页查询
export function findInnerMessageTemplatePage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/innerMessage/findInnerMessageTemplatePage',
    params,
  })
}

//站内消息的模板配置新增
export function saveInnerMessageTemplate(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/innerMessage/saveInnerMessageTemplate',
    params,
  })
}
//站内消息的模板配置修改
export function updateInnerMessageTemplate(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/innerMessage/updateInnerMessageTemplate',
    params,
  })
}

//诊断字典删除
export function removeInnerMessageTemplate(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/innerMessage/removeInnerMessageTemplate',
    params,
  })
}
