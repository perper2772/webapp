/*
 * @Author: actor
 * @Date: 2024-10-21 14:56:37
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-05 11:14:39
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\editor\CreateCanvasEdtior.ts
 * @Description: 构建canvans编辑器
 */
import { editorOption } from '../dataset/constant/Editor'
// import { PxMmRate } from '../dataset/enum/ConvertRate'
// import { PaperMinMarin } from '../dataset/enum/Editor'
import { elementList } from '../dataset/constant/Element'
import { IEditorConfig } from '../interface/IEditor'
// import { IElementList, IElement, IRowList, IHeaderOption, IBodyOption, IFooterOption } from '../interface/IElementList'
import Draw from '../core/Draw'

export default function createCanvasEdtior(data: IEditorConfig) {
  // 是否有创建编辑器的容器节点
  if (!data.container) return

  // 处理画图的数据，有数据返回则加载返回的数据， 无则添加初始化默认的数据
  data.elementList = {
    ...elementList,
    ...data.elementList,
  }
  let _data: IEditorConfig = {
    ...editorOption,
    ...data,
    ctxCanvasList: [],
    pageCanvasList: [],
  }

  // 开始绘制
  Draw(_data)
}
