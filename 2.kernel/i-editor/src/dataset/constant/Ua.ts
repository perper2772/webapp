/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-19 14:15:49
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-19 14:16:47
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\ua.ts
 * @Description: 苹果系统监控配置
 */
export const isApple = typeof navigator !== 'undefined' && /Mac OS X/.test(navigator.userAgent) //苹果系统

export const isIOS = typeof navigator !== 'undefined' && /iPad|iPhone/.test(navigator.userAgent) //ios系统
