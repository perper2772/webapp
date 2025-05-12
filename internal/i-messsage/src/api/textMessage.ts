/*
 * @Author: zhaolin
 * @Date: 2024-05-30 14:22:24
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-05-31 11:31:24
 */
import { fetch } from '../utils/network/vHttp'

//短信渠道条件查询
export function findMessageChannelList(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageChannel/findMessageChannelList',
    params,
  })
}
//短信渠道分页查询
export function findMessageChannelPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageChannel/findMessageChannelPage',
    params,
  })
}
//短信渠道ID查询
export function getMessageChannelById(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageChannel/getMessageChannelById',
    params,
  })
}
//短信渠道ID删除
export function removeMessageChannelById(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageChannel/removeMessageChannelById',
    params,
  })
}
//短信渠道保存
export function saveMessageChannel(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageChannel/saveMessageChannel',
    params,
  })
}
//短信渠道根据ID修改
export function updateMessageChannel(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageChannel/updateMessageChannel',
    params,
  })
}

//短信渠道保存or根据ID修改
export function saveOrUpdateMessageChannel(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageChannel/saveOrUpdateMessageChannel',
    params,
  })
}

//短信模板条件查询
export function findMessageTemplateList(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageTemplate/findMessageTemplateList',
    params,
  })
}
//短信模板分页查询
export function findMessageTemplatePage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageTemplate/findMessageTemplatePage',
    params,
  })
}
//短信模板ID查询
export function getMessageTemplateById(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageTemplate/getMessageTemplateById',
    params,
  })
}
//短信模板ID删除
export function removeMessageTemplateById(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageTemplate/removeMessageTemplateById',
    params,
  })
}
//短信模板保存
export function saveMessageTemplate(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageTemplate/saveMessageTemplate',
    params,
  })
}
//短信模板根据ID修改
export function updateMessageTemplate(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageTemplate/updateMessageTemplate',
    params,
  })
}

//短信模板保存or根据ID修改
export function saveOrUpdateMessageTemplate(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageTemplate/saveOrUpdateMessageTemplate',
    params,
  })
}

//短信日志条件查询
export function findMessageLogList(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageLog/findMessageLogList',
    params,
  })
}
//短信日志分页查询
export function findMessageLogPage(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageLog/findMessageLogPage',
    params,
  })
}
//短信日志ID查询
export function getMessageLogById(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageLog/getMessageLogById',
    params,
  })
}
//短信日志ID删除
export function removeMessageLogById(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageLog/removeMessageLogById',
    params,
  })
}
//短信日志保存
export function saveMessageLog(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageLog/saveMessageLog',
    params,
  })
}
//短信日志根据ID修改
export function updateMessageLog(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageLog/updateMessageLog',
    params,
  })
}

//短信日志保存or根据ID修改
export function saveOrUpdateMessageLog(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/messageLog/saveOrUpdateMessageLog',
    params,
  })
}

// 发送短信
export function smsSend(params: any): Promise<unknown> {
  return fetch({
    method: 'post',
    url: '/hit-message/sms/send',
    params,
  })
}
