/*
 * @Author: actor
 * @Date: 2024-12-18 11:02:13
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-24 09:57:58
 * @FilePath: \webapp\2.kernel\i-editor\src\interface\IDraw.ts
 * @Description:
 */
import { IElementList } from './IElementList'
export interface IDrawOption {
  curIndex?: number // 当前绘制的canvas是哪一个
  isSetCursor?: boolean // 是否设置光标
  isSubmitHistory?: boolean // 是否提交历史记录
  isComputeElment?: boolean // 是否需要计算测量文档信息
  isComputeRowAndPage?: boolean // 是否需要计算文档信息
  isLazy?: boolean // 是否懒加载
  isInit?: boolean // 是否需要初始化
  isUpdateCanvasAttr?: boolean // 是否跟新画布节点相关属性
  isSourceHistory?: boolean // 是否来源于历史记录
  isFirstRender?: boolean // 是否首次就渲染
  evtType?: string // 通过什么操作事件来定位鼠标光标位置的
  loadPage?: number //懒加载页数
  isDrawSelection?: boolean // 是否绘制选区
}

export interface IComputeRowList extends IElementList {
  innerWidth: number //  文本可以绘制的宽度
  innerHeight: number
  isPagingMode?: boolean // 是否分页
}
