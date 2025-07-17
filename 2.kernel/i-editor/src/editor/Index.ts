/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-16 13:54:34
 * @FilePath: \wos-web\2.kernel\i-editor\src\editor\Index.ts
 * @Description: 初始化构造编辑器
 */

import { IEditorConfig } from '../interface/IEditor'
import { IEditorOption } from '../interface/IEditor'
import { elementList, json } from '../dataset/constant/Element'
import { editorOption } from '../dataset/constant/Editor'
import Editor from '../core/Editor'
import { IElement, IElementList } from '../interface/IElementList'
import { splitWithPlaceholders } from '../utils/index'
import { generateRandomString } from '../utils/generateMixed'
import { ElementType } from '../dataset/enum/ElementType'
import { CONTROL_SYMBOL, CONTROL_TYPE } from '../dataset/constant/Common'
import { clearInvalidStrArrSpaces } from '../utils/clearInvalidSpaces'
import moment from 'moment'

// 初始化编辑器实例
let inst: any = null

// 根据后端返回的json数据动态循环处理表格
const setJsonTable = (element: IElement, tmplJson: any): IElement => {
  let tableStartLoadingRowIndex: number = !!element.tableStartLoadingRowIndex ? Number(element.tableStartLoadingRowIndex) - 1 : 0,
    tableJsonData: any = tmplJson[element?.code!],
    colLen: number = element.cols?.length,
    columns: any[] = element?.columns!,
    trElementList: any = JSON.parse(JSON.stringify(element.trArr?.[tableStartLoadingRowIndex])),
    rowHeight: number = element.rows[tableStartLoadingRowIndex]

  // 删除多余的tr和行宽值
  element.trArr.splice(tableStartLoadingRowIndex)
  element.rows.splice(tableStartLoadingRowIndex)

  // 根据数据动态加载表格
  for (let obj of tableJsonData) {
    let curTr: any = [],
      curTrElement: any = JSON.parse(JSON.stringify(trElementList))
    for (let t: number = 0; t < colLen; t++) {
      let curTd: any = !!curTrElement[t] ? curTrElement[t] : { elementList: [] },
        newElment: IElement = {},
        firstControl: IElement = curTd.elementList[0],
        firstControlType: number = firstControl?.controlType!

      // 设置当前元素的值
      newElment.value = !!columns[t].prop && !!obj[columns[t].prop] ? obj[columns[t].prop] : ''

      // 针对于时间，按照配置的时间格式进行转换
      if (!!firstControl.type && firstControl.type == ElementType.DATE && !!firstControl.format && newElment.value) {
        newElment.value = moment(newElment.value, firstControl.format).format(firstControl.format)
      }

      // 如果是控件，继承控件
      if (!!firstControlType) {
        newElment = {
          ...curTd.elementList[0],
          ...newElment,
        }

        // 添加控件符号
        if (firstControlType == CONTROL_TYPE.TYPE1) {
          newElment.value = '{' + newElment.value + '}'
        }
        if (firstControlType == CONTROL_TYPE.TYPE2) {
          newElment.value = '[' + newElment.value + ']'
        }
      }

      // 设置当前td中的元素
      if (Object.keys(newElment)[0] == 'value' && Object.keys(newElment).length == 1) {
        curTd.elementList = [{ value: '\n' }]
      } else {
        curTd.elementList = [{ ...newElment }, { value: '\n' }]
      }

      curTr.push(curTd)
    }

    // 添加新的一行tr
    element.trArr.push(curTr)
    element.rows.push(rowHeight)
  }
  return element
}

// 根据后端返回的json数据回填对应的控件
const setJsonToElmentFn = (elementArr: any, tmplJson: any): any => {
  let bracketCondeIndex: number = -1, // 记录中括号被分割的段数
    bracketCode: string = '' // 记录中括号的code

  // for (let element of elementArr) {
  for (let i: number = 0; i < elementArr.length; i++) {
    let element: IElement = elementArr[i],
      nextElement: IElement = i < elementArr.length - 1 ? elementArr[i + 1] : null,
      prevElement: IElement = i > 0 ? elementArr[i - 1] : null

    // 进行表格数据处理，分以下情况：
    // 1、通过数据动态循环对每行中的td赋值，并动态根据数组增加表格行数
    // 2、查找表格里面的元素的控件进行赋值
    if (element.type === ElementType.TABLE) {
      // 如果表格绑定的code存在， 并且code对应的数据存在， columns中每列的绑定的字段存在， 则表示是表格动态规则数据，通过数据加载表格
      if (!!element.code && !!tmplJson[element?.code!] && !!tmplJson[element?.code!]?.length && !!element.columns?.length) {
        element = setJsonTable(element, tmplJson)
      } else {
        for (let tr of element.trArr) {
          for (let td of tr) {
            setJsonToElmentFn(td.elementList, tmplJson)
          }
        }
      }
    } else if (!!element.type && (element.type == ElementType.CHECKBOX || element.type == ElementType.RADIO)) {
      // 1、针对复选框或者单选框控件进行解析和赋值
      let selectValue: string[] = !!tmplJson[element?.code!]
          ? tmplJson[element?.code!]
          : !!element?.selectValue
            ? JSON.parse(element?.selectValue)
            : [],
        option: string[] = clearInvalidStrArrSpaces(element.option.split('\n')),
        newElmentArr: IElement[] = [],
        elData: IElement = JSON.parse(JSON.stringify(element))

      // 解析选择框的选项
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

      // 首尾添加空间符号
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
    } else if (
      !!element.controlType &&
      !!element.code &&
      !!tmplJson.hasOwnProperty(element.code) &&
      typeof tmplJson[element.code] === 'string'
    ) {
      // !!element.controlType &&
      // !!element.code &&
      // !!tmplJson[element.code]  &&
      // typeof tmplJson[element.code] === 'string'

      // 2、对控件赋值， 必选包含控件code 和 json数据中有对应code(json中对应的code可能有值， 可能为空，null等)
      // 注意: 此处只是针对于code对应的值是字符串 和 对象，抛开数组(数组一般是列表和选择框对应的值，单独走方法)
      let curData: any = splitWithPlaceholders({ str: tmplJson[element.code] }),
        obj: any = {
          key: element.code,
          value: curData,
        }

      // 根据配置设置有关联的字段的code和name
      if (!!element.interlinkKey && element.interlinkKey.length > 0) {
        let name: any = tmplJson[element.interlinkKey[0]],
          code: any = tmplJson[element.interlinkKey[1]]
        element.valueAttr = {
          name: !!name ? name : '',
          code: !!code ? code : '',
        }
      }

      // 针对于时间，按照配置的时间格式进行转换
      if (!!element.type && element.type == ElementType.DATE && !!element.format) {
        obj.value = obj.value.map((item: string) => (item = moment(item, element.format).format(element.format)))
      }

      // 对当前控件赋值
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
      // 3、对没有json数据的控件赋值
      let value: string = '',
        state1: boolean =
          !!nextElement &&
          !!prevElement &&
          nextElement.controlParentId == element.controlId &&
          prevElement.controlParentId == element.controlId,
        state2: boolean = !!prevElement && prevElement.controlParentId == element.controlId,
        state3: boolean = !!nextElement && nextElement.controlParentId == element.controlId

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
            if (state1) {
              value = element.value as string
            } else if (state2) {
              value = element.value + ']'
            } else if (state3) {
              value = '[' + element.value
            } else {
              value = '[' + element.value + ']'
            }
          }
        } else {
          value = element.value as string
        }
      } else {
        if (element.controlType == CONTROL_TYPE.TYPE1) {
          value = '{}'
        }
        if (element.controlType == CONTROL_TYPE.TYPE2) {
          if (state1) {
            value = ''
          } else if (state2) {
            value = ']'
          } else if (state3) {
            value = '['
          } else {
            value = '[]'
          }
        }
      }
      element.value = value
    }
  }
}
const setJsonToElment = (tmplData: any): any => {
  let data: any = JSON.parse(JSON.stringify(tmplData))

  // 循环处理文书模板
  for (let iTmpl of data) {
    // if (!!iTmpl.json && Object.keys(iTmpl.json).length > 0) {
    // 获取多模版对应的json数据
    // let tmplJson: any = splitWithPlaceholdersArr({ json: JSON.parse(JSON.stringify(iTmpl.json)) }),
    // let tmplJson: any = iTmpl.json,
    //   elementList: IElementList = iTmpl.elementList

    // // 循环当前文书中的节点数据（页眉，正文，页脚）
    // for (let k in elementList) {
    //   let elementArr: IElement[] = elementList[k]
    //   // 当前区域的节点是否存在
    //   if (!!elementArr && elementArr.length > 0) {
    //     elementArr = setJsonToElmentFn(elementArr, tmplJson)
    //   }
    // }
    // }
    // 获取多模版对应的json数据
    // let tmplJson: any = splitWithPlaceholdersArr({ json: JSON.parse(JSON.stringify(iTmpl.json)) }),
    let tmplJson: any = iTmpl?.json,
      elementList: IElementList = iTmpl?.elementList

    if (!!tmplJson) {
      // 处理不规则的表格数据（例如： 病案首页的诊断列表）
      for (let key of Object.keys(tmplJson)) {
        // 如果配的属性的可以为空的时候，直接删除
        if (key == '') {
          delete tmplJson[key]
        }

        let arr: any = tmplJson[key],
          isHandleSpecial: boolean = false

        if (Array.isArray(arr)) {
          for (let i: number = 0; i < arr.length; i++) {
            // 如果遍历完了第一条，没有需要特殊处理了，就不再往下循环
            if (i > 0 && !isHandleSpecial) break

            // 初始化保存每一条数据的属性
            let obj: any = !!arr[i] && arr[i] != null && arr[i] != undefined ? arr[i] : {},
              objkEY: String = ''

            for (let ik of Object.keys(obj)) {
              // 查找每一条的数据属性，按指定的规则拼接k，看看再tmplJson中存不存在拼接的属性
              objkEY = ik
              let k: string = key + '_' + objkEY + '_' + i

              // 代表在tmplJson中有需要特殊处理的数据，如果有则需要遍历完当前的数据去设置tmplJson中属性的值
              if (!!tmplJson.hasOwnProperty(k) && !isHandleSpecial) isHandleSpecial = true

              // 对tmplJson中需要特殊处理的字段进行赋值
              if (isHandleSpecial && !!tmplJson.hasOwnProperty(k)) tmplJson[k] = obj[ik]
            }

            // 遍历一个数组完后，重新初始化变量
            if (i == arr.length - 1) isHandleSpecial = false
          }
        }
      }
    }

    // 循环当前文书中的节点数据（页眉，正文，页脚）
    for (let k in elementList) {
      let elementArr: IElement[] = elementList[k]
      // 当前区域的节点是否存在
      if (!!elementArr && elementArr.length > 0) {
        elementArr = setJsonToElmentFn(elementArr, tmplJson)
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

  // extraJson 是后端保存的数据， 对于编辑器无任何作用，在保存的时候再传给后端
  // isDataSync 是表示数据同步过来的
  return {
    elementList: _elementList,
    editorOption: _editorOption,
    json: _json,
    ...(!!tmplData?.extraJson && { extraJson: tmplData.extraJson }),
    ...(!!tmplData?.isDataSync && { isDataSync: tmplData.isDataSync }),
  }
}

export default function EditorInstance(payload?: any) {
  console.log('----------文书数据', payload)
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

  if (!!payload && !!payload.container) {
    let { container, tmplData, mode, zoomAuto } = payload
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
        initialData[i].editorOption.mode = mode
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
      initialData.editorOption.mode = mode
      instData = initialData
    }

    // 清空容器
    container.innerHTML = ''

    // 根据zoomAuto来判断是否根据容器的宽度来放大canvas画布
    if (zoomAuto) {
      let { width } = container?.parentNode?.parentNode?.getBoundingClientRect(),
        curPaper: any = instData?.editorOption?.currentPaper,
        scale: number = Math.floor((width / curPaper!.width!) * 100) / 100 - 0.01

      instData.editorOption.scale = !!scale && scale > 1 ? scale : 1
    } else {
      instData.editorOption.scale = 1
    }

    // 初始化编辑器实例
    console.log('编辑器绘制的数据：', instData, '原始数据：', initialData)
    inst = new Editor(container, instData, initialData)
    console.log('编辑器实例:', inst)
  }

  return inst
}
