/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-19 16:16:02
 * @FilePath: \wos-web\2.kernel\i-editor\src\editor\Index.ts
 * @Description: 初始化构造编辑器
 */

import { IEditorConfig } from '../interface/IEditor'
import { IEditorOption } from '../interface/IEditor'
import { elementList, json } from '../dataset/constant/Element'
import { editorOption } from '../dataset/constant/Editor'
import Editor from '../core/Editor'
import { IElement, IElementList } from '../interface/IElementList'
import { splitWithPlaceholdersArr } from '../utils/index'
import { generateRandomString } from '../utils/generateMixed'
import { ElementType } from '../dataset/enum/ElementType'
import { CONTROL_SYMBOL, CONTROL_TYPE } from '../dataset/constant/Common'
import { clearInvalidStrArrSpaces } from '../utils/clearInvalidSpaces'

// 初始化编辑器实例
let inst: any = null

// 根据后端返回的json数据回填对应的控件
const setJsonToElmentFn = (elementArr: any, tmplJson: any): any => {
  let bracketCondeIndex: number = -1 // 记录中括号被分割的段数
  let bracketCode: string = '' // 记录中括号的code

  // for (let element of elementArr) {
  for (let i: number = 0; i < elementArr.length; i++) {
    let element: IElement = elementArr[i]
    if (element.type === ElementType.TABLE) {
      for (let tr of element.trArr) {
        for (let td of tr) {
          setJsonToElmentFn(td.elementList, tmplJson)
        }
      }
    } else if (!!element.type && (element.type == ElementType.CHECKBOX || element.type == ElementType.RADIO)) {
      // 针对复选框或者单选框进行解析赋值
      let selectValue: string[] = !!tmplJson[element?.code!]
          ? JSON.parse(tmplJson[element?.code!])
          : !!element?.selectValue
            ? JSON.parse(element?.selectValue)
            : [],
        option: string[] = clearInvalidStrArrSpaces(element.option.split('\n')),
        newElmentArr: IElement[] = [],
        elData: IElement = JSON.parse(JSON.stringify(element))

      for (let selectItem of option) {
        let isSelect: boolean = !!selectValue.includes(selectItem),
          selectGroupId: string = generateRandomString()
        let newElment: IElement = {
            ...elData,
            isSelect,
            value: selectItem,
            selectValue: JSON.stringify(selectValue),
            selectGroupId,
          },
          newElmentControlTypeIcon = {
            ...elData,
            isSelect,
            value: '',
            isSelectIcon: true,
            width: 20,
            height: 15,
            selectValue: JSON.stringify(selectValue),
            selectGroupId,
          }
        newElmentArr.push(newElmentControlTypeIcon, newElment)
      }

      // 添加空间符号
      newElmentArr.unshift({
        ...elData,
        value: element.controlType == CONTROL_TYPE.TYPE1 ? '{' : '[',
        selectValue: JSON.stringify(selectValue),
      })
      newElmentArr.push({
        ...elData,
        value: element.controlType == CONTROL_TYPE.TYPE1 ? '}' : ']',
        selectValue: JSON.stringify(selectValue),
      })

      elementArr.splice(i, 1, ...newElmentArr)
      i += newElmentArr.length - 1
    } else if (!!element.controlType && !!element.code && !!tmplJson[element.code]) {
      // 不是控件，不存在code， 不进行赋值
      // const obj: any = json.find((obj: any) => obj.key === element.code)
      const obj: any = {
        key: element.code,
        value: tmplJson[element.code],
      }

      if (!!obj && !!Object.keys(obj).length && !!obj.value) {
        // 小括号赋值
        if (element.controlType == CONTROL_TYPE.TYPE1) {
          let val: string = !!obj.value[0] ? obj.value[0] : ''
          element.value = '{' + val + '}'
        }

        // 大括号赋值
        if (element.controlType == CONTROL_TYPE.TYPE2) {
          bracketCondeIndex++
          bracketCode = obj.key

          let val: string = !!obj.value[bracketCondeIndex] ? obj.value[bracketCondeIndex] : ''

          if (bracketCondeIndex == 0) {
            element.value = '[' + val
          } else if (bracketCondeIndex == obj.value.length - 1) {
            element.value = val + ']'
            bracketCondeIndex = -1
            bracketCode = ''
          } else {
            element.value = val
          }
        }
      }
    } else if (!!element.controlType) {
      let value: string = ''
      if (!!element.value) {
        let elValue = element!.value as string
        if (
          !(
            (elValue[0] == CONTROL_SYMBOL.CONTROL_TYPE_1[0] && elValue[elValue.length - 1] == CONTROL_SYMBOL.CONTROL_TYPE_1[1]) ||
            (elValue[0] == CONTROL_SYMBOL.CONTROL_TYPE_2[0] && elValue[elValue.length - 1] == CONTROL_SYMBOL.CONTROL_TYPE_2[1])
          )
        ) {
          if (element.controlType == CONTROL_TYPE.TYPE1) {
            value = '{' + element.value + '}'
          }
          if (element.controlType == CONTROL_TYPE.TYPE2) {
            value = '[' + element.value + ']'
          }
        } else {
          value = element.value as string
        }
      } else {
        if (element.controlType == CONTROL_TYPE.TYPE1) {
          value = '{}'
        }
        if (element.controlType == CONTROL_TYPE.TYPE2) {
          value = '[]'
        }
      }
      element.value = value
    }
  }
}
const setJsonToElment = (tmplData: any): any => {
  let data: any = JSON.parse(JSON.stringify(tmplData))
  // bracketCondeIndex: number = -1, // 记录中括号被分割的段数
  // bracketCode: string = '' // 记录中括号的code

  // 循环处理文书模板
  for (let iTmpl of data) {
    if (!!iTmpl.json && Object.keys(iTmpl.json).length > 0) {
      // 获取多模版对应的json数据
      let tmplJson: any = splitWithPlaceholdersArr({ json: JSON.parse(JSON.stringify(iTmpl.json)) }),
        elementList: IElementList = iTmpl.elementList

      // 循环当前文书中的节点数据（页眉，正文，页脚）
      for (let k in elementList) {
        let elementArr: IElement[] = elementList[k]
        // 当前区域的节点是否存在
        if (!!elementArr && elementArr.length > 0) {
          elementArr = setJsonToElmentFn(elementArr, tmplJson)
          // for (let element of elementArr) {
          //   if(element.type === ElementType.TABLE){
          //     for(let tr of element.trArr){
          //       for(let td of tr){

          //       }
          //     }
          //   }else if (!!element.controlId && element.code) {
          //     // 不是控件，不存在code， 不进行赋值
          //     // const obj: any = json.find((obj: any) => obj.key === element.code)
          //     const obj: any = {
          //       key: element.code,
          //       value: tmplJson[element.code],
          //     }

          //     if (!!obj && !!Object.keys(obj).length && !!obj.value) {
          //       // 小括号赋值
          //       if (element.controlType == 1) {
          //         let val: string = !!obj.value[0] ? obj.value[0] : ''
          //         element.value = '{' + val + '}'
          //       }

          //       // 大括号赋值
          //       if (element.controlType == 2) {
          //         bracketCondeIndex++
          //         bracketCode = obj.key

          //         let val: string = !!obj.value[bracketCondeIndex] ? obj.value[bracketCondeIndex] : ''

          //         if (bracketCondeIndex == 0) {
          //           element.value = '[' + val
          //         } else if (bracketCondeIndex == obj.value.length - 1) {
          //           element.value = val + ']'
          //           bracketCondeIndex = -1
          //           bracketCode = ''
          //         } else {
          //           element.value = val
          //         }
          //       }
          //     }
          //   }
          // }
        }
      }
    }
  }
  return data
}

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
   *
   * 注意：此处指的多文书，并不是真正意义上多个文书一起， 二是将几个文书拼成一份文书的（例如：病历记录【首次病程+日程病程】连续一起预览查看）
   * */

  // 处理画图的数据，有数据返回则加载返回的数据， 无则添加初始化默认的数据
  // 初始化为新的文书（新增文书）

  let initialData: any | null = null,
    instData: any | null = null

  if (!!container) {
    let isMultTmpl = typeof tmplData === 'object' && Array.isArray(tmplData)
    let data: any = setJsonToElment(isMultTmpl ? tmplData : [tmplData])
    if (isMultTmpl) {
      initialData = []
      for (let itemTmplData of data) {
        initialData.push(instTmplDataFn(itemTmplData))
      }
    } else {
      initialData = { ...instTmplDataFn(data[0]) }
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
          },
          footer: initialData[0].elementList.footer,
        },
        editorOption: initialData[0].editorOption,
      }
    } else {
      // 单文书
      instData = initialData
    }

    // 清空容器
    container.innerHTML = ''

    // 初始化编辑器实例
    console.log('编辑器绘制的数据：', instData, '原始数据：', initialData)
    inst = new Editor(container, instData, initialData)
    console.log('编辑器实例:', inst)
  }

  return inst
}
