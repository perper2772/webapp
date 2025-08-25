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

//站内消息的模板配置删除
export function removeInnerMessageTemplate(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/innerMessage/removeInnerMessageTemplate',
    params,
  })
}

//站内消息记录分页查询
export function findInnerMessageRecordPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/innerMessageRecord/findInnerMessageRecordPage',
    params,
  })
}

//站内消息一键阅读
export function updateBatchReadStatus(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/innerMessageRecord/updateBatchReadStatus',
    params,
  })
}

//系统通知分页查询
export function findSystemNotificationPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/systemNotification/findSystemNotificationPage',
    params,
  })
}

//系统通知新增
export function saveSystemNotification(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/systemNotification/saveSystemNotification',
    params,
  })
}

//系统通知修改
export function updateSystemNotification(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/systemNotification/updateSystemNotification',
    params,
  })
}
//系统通知删除
export function removeSystemNotificationById(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/systemNotification/removeSystemNotificationById',
    params,
  })
}
//推送系统通知
export function pushSystemNotification(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/systemNotification/pushSystemNotification',
    params,
  })
}

// 获取患者信息
export function getPatientInfo(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: `/hit-message/visitRecord/getPatientInfo?visitRecordNo=${params.visitRecordNo}`,
  })
}

// 根据code查询字典项
export function dictQueryDictionaryList(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/system/dict/queryDictionaryList',
    params,
  })
}

// 查询未读消息数量
export function queryNoReadCount(params: any): Promise<unknown> {
  return fetch({
    method: 'get',
    url: '/hit-message/innerMessageRecord/queryNoReadCount',
    params,
  })
}
