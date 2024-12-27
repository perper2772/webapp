/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-26 18:07:31
 * @FilePath: \webapp\2.kernel\i-editor\src\editor\Index.ts
 * @Description: 初始化构造编辑器
 */

import { IEditorConfig } from '../interface/IEditor'
import { ICurrentPaper } from '../interface/IPaperConfig'
import { elementList, json } from '../dataset/constant/Element'
import { editorOption } from '../dataset/constant/Editor'
import Editor from '../core/Editor'

export default function EditorInstance(container: HTMLElement, tmplData: any, isRender: boolean) {
  // 处理画图的数据，有数据返回则加载返回的数据， 无则添加初始化默认的数据
  // 初始化为新的文书（新增文书）
  let element: IEditorConfig = elementList,
    curPaper: ICurrentPaper = editorOption.currentPaper!,
    tempJson: any = json

  // 判断是否已有文书模板
  if (!!tmplData && Object.keys(tmplData).length > 0) {
    // 已有文书模板
    element = {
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
    curPaper = tmplData.currentPaper
    tempJson = tmplData.json
  }

  //  初始化编辑器数据
  let data: IEditorConfig = {
    elementList: element,
    editorOption: {
      ...editorOption,
      currentPaper: curPaper,
    },
    json: tempJson,
  }

  // let currentPaper: ICurrentPaper =
  //   !!tmplData.currentPaper && Object.keys(tmplData.currentPaper).length > 0
  //     ? tmplData.currentPaper
  //     : editorOption.currentPaper!

  // let data: IEditorConfig = {
  //   elementList: {
  //     ...elementList,
  //     ...tmplData.elementList,
  //   },
  //   editorOption: {
  //     ...editorOption,
  //     currentPaper,
  //   },
  // }

  // 初始化编辑器实例
  const inst: Editor = new Editor(container, data, isRender)
  console.log('实例:', inst)
  return inst
}
