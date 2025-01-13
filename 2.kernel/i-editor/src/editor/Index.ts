/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-13 15:06:23
 * @FilePath: \webapp\2.kernel\i-editor\src\editor\Index.ts
 * @Description: 初始化构造编辑器
 */

import { IEditorConfig } from '../interface/IEditor'
import { IEditorOption } from '../interface/IEditor'
import { elementList, json } from '../dataset/constant/Element'
import { editorOption } from '../dataset/constant/Editor'
import Editor from '../core/Editor'
import { IElement } from '../interface/IElementList'

// 初始化编辑器实例
let inst: any = null

// 处理文书
const instTmplDataFn = (tmplData: any) => {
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

  return {
    elementList: _elementList,
    editorOption: _editorOption,
    json: _json,
  }
}

export default function EditorInstance(container: HTMLElement, tmplData: any, isRender: boolean) {
  // console.log('----------处理之后编辑器器的数据', tmplData)

  /**
   * @param container  编辑器创建的节点
   * @param tmplData   编辑绘制的数据
   *                   文书可以是数组形式(多文书一起渲染)，也可以是对象(单个文书)
   *                   多文书的时候，页眉，页脚默认使用第一个的
   *                   新增文书的时候，可以是：{}， 也可以是：""
   * */

  // 处理画图的数据，有数据返回则加载返回的数据， 无则添加初始化默认的数据
  // 初始化为新的文书（新增文书）
  let data: any | null = null,
    instData: any | null = null
  if (isRender) {
    if (typeof tmplData === 'object' && Array.isArray(tmplData)) {
      data = []
      for (let itemTmplData of tmplData) {
        data.push(instTmplDataFn(itemTmplData))
      }
    } else {
      data = { ...instTmplDataFn(tmplData) }
    }

    // 如果是多文书的数据， 需要进行合并处理
    // 多文书
    if (typeof data === 'object' && Array.isArray(data)) {
      let bodyElementList: IElement[] = []
      for (let i: number = 0; i < data.length; i++) {
        data[i].elementList.body.elementList.unshift({ tempIndex: i })
        bodyElementList = [...bodyElementList, ...data[i].elementList.body.elementList]
      }
      instData = {
        elementList: {
          header: data[0].elementList.header,
          body: {
            elementList: bodyElementList,
            rowList: [],
            pageElmentList: [],
          },
          footer: data[0].elementList.footer,
        },
        editorOption: data[0].editorOption,
      }
    } else {
      instData = data
    }

    console.log(11111, instData)

    // 初始化编辑器实例
    inst = new Editor(container, instData)
  }

  console.log('实例:', inst)
  return inst
}
