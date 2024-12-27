/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-27 17:03:46
 * @FilePath: \webapp\2.kernel\i-editor\src\editor\Index.ts
 * @Description: 初始化构造编辑器
 */

import { IEditorConfig } from '../interface/IEditor'
import { IEditorOption } from '../interface/IEditor'
import { elementList, json } from '../dataset/constant/Element'
import { editorOption } from '../dataset/constant/Editor'
import Editor from '../core/Editor'

// 初始化编辑器实例
let inst: any = null

export default function EditorInstance(container: HTMLElement, tmplData: any, isRender: boolean) {
  // 处理画图的数据，有数据返回则加载返回的数据， 无则添加初始化默认的数据
  // 初始化为新的文书（新增文书）
  if (isRender) {
    let _elementList: IEditorConfig = elementList,
      _editorOption: IEditorOption = editorOption,
      _json: any = json

    // 判断是否已有文书模板
    if (!!tmplData && Object.keys(tmplData).length > 0) {
      // 已有文书模板
      _elementList = {
        header: {
          elementList: tmplData.elementList.header,
          rowList: [],
        },
        body: {
          elementList: tmplData.elementList.body,
          rowList: [],
          pageElmentList: [],
        },
        footer: {
          elementList: tmplData.elementList.footer,
          rowList: [],
        },
      }
      _editorOption = {
        ..._editorOption,
        ...tmplData.editorOption,
      }
      _json = tmplData.json
    }

    //  初始化编辑器数据
    let data: IEditorConfig = {
      elementList: _elementList,
      editorOption: _editorOption,
      json: _json,
    }
    console.log('----------处理之后编辑器器的数据', data)

    // 初始化编辑器实例
    inst = new Editor(container, data)
  }

  console.log('实例:', inst)
  return inst
}
