/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-17 11:14:37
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

// 处理文书数据公共方法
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
      },
      body: {
        elementList: tmplData.elementList.body,
      },
      footer: {
        elementList: tmplData.elementList.footer,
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

export default function EditorInstance(container?: HTMLElement, tmplData?: any) {
  console.log('----------文书数据', tmplData)

  /**
   * @param container  编辑器创建的节点
   * @param tmplData   编辑绘制的数据
   *                   文书可以是数组形式(多文书一起渲染)，也可以是对象(单个文书)
   *                   多文书的时候，页眉，页脚默认使用第一个的
   *                   新增文书的时候，可以是：{}， 也可以是：""
   * */

  // 处理画图的数据，有数据返回则加载返回的数据， 无则添加初始化默认的数据
  // 初始化为新的文书（新增文书）
  let initialData: any | null = null,
    instData: any | null = null
  if (!!container) {
    if (typeof tmplData === 'object' && Array.isArray(tmplData)) {
      initialData = []
      for (let itemTmplData of tmplData) {
        initialData.push(instTmplDataFn(itemTmplData))
      }
    } else {
      initialData = { ...instTmplDataFn(tmplData) }
    }

    // 如果是多文书的数据， 需要进行合并处理
    // 多文书
    if (typeof initialData === 'object' && Array.isArray(initialData)) {
      let bodyElementList: IElement[] = []
      for (let i: number = 0; i < initialData.length; i++) {
        // 在数据中增加一个文书与文书之间的分界标识，tempIndex代表是第几份文书
        initialData[i].elementList.body.elementList.unshift({ tempIndex: i })
        bodyElementList = [...bodyElementList, ...initialData[i].elementList.body.elementList]
      }
      instData = {
        elementList: {
          header: initialData[0].elementList.header,
          body: {
            elementList: bodyElementList,
            rowList: [],
            pageElmentList: [],
          },
          footer: initialData[0].elementList.footer,
        },
        editorOption: initialData[0].editorOption,
      }
    } else {
      // 单文书
      instData = initialData
    }

    // 初始化编辑器实例
    inst = new Editor(container, instData, initialData)
  }

  console.log('编辑器实例:', inst)
  return inst
}
