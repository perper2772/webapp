/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-02-28 10:45:23
 * @FilePath: \webapp\2.kernel\i-editor\src\core\convert\ConvertToCanvasData.ts
 * @Description: 处理canvas画图数据以及保存的数据
 */
import Editor from '../Editor'
import { IElementList } from '../../interface/IElementList'
import { objectsEqualExcept } from '../../utils/objectsEqualExcept'
import { generateRandomString } from '../../utils/generateMixed'
import { excludeAttrFn } from '../../utils/index'
import { CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { EditorZone } from '../../dataset/enum/Editor'
import { elementList } from '../../dataset/constant/Element'

export class ConvertToCanvasData {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   *  @param payload 传入进来的数据进行拆分处理成canvas画图结构的数据
   */
  public toCanvasData(payload: IElementList) {
    let elementList: IElementList = payload,
      newElementList: IElementList = JSON.parse(JSON.stringify(payload))

    for (let key in elementList) {
      newElementList[key].elementList = []
      // 循环处理传入进来的字符
      for (let obj of elementList[key].elementList) {
        if (!!obj.value && obj.value.length > 1) {
          for (let i: number = 0; i < obj.value.length; i++) {
            let char: string = obj.value.charAt(i)
            newElementList[key].elementList.push({
              ...obj,
              id: generateRandomString(),
              value: char,
            })
          }
        } else {
          if (!excludeAttrFn(obj)) {
            newElementList[key].elementList.push({
              ...obj,
              id: generateRandomString(),
            })
          } else {
            newElementList[key].elementList.push(obj)
          }
        }
      }
    }
    return newElementList
  }

  /**
   * 把canvau画图的数据属性相同的字符放到一起，便于保存，节约内存
   */
  public toSaveData() {
    let elementList: IElementList = this.editor.getElementList(),
      cloneElementList: IElementList = JSON.parse(JSON.stringify(elementList)),
      initialData: any = this.editor.getInitialData(),
      isMultTmpl = typeof initialData === 'object' && Array.isArray(initialData),
      newElementList: any = {
        header: [],
        body: [],
        footer: [],
      }

    for (let key in cloneElementList) {
      if (!cloneElementList[key].elementList || !cloneElementList[key].elementList.length) return

      // 循环处理过来的字符
      for (let obj of cloneElementList[key].elementList) {
        let newObj = { ...obj } // 将obj对象的属性复制到newObj
        // 删除newObj对象中的不需要的属性
        delete newObj.metrics
        delete newObj.style
        delete newObj.id

        // 把比较相同的放在一起
        if (!newElementList[key].length) {
          newElementList[key].push(newObj)
        } else {
          let curObj: any = newElementList[key][newElementList[key].length - 1],
            isTrue: boolean = objectsEqualExcept(curObj, newObj, ['value'])
          if (isTrue && !!newObj.value) {
            curObj.value += newObj.value
          } else {
            newElementList[key].push(newObj)
          }
        }
      }
    }

    // 判断是单文书和多文书
    if (isMultTmpl) {
      let tempIndex: number = 0,
        bodyElement: any = []
      initialData[0].elementList.header.elementList = newElementList.header
      initialData[0].elementList.footer.elementList = newElementList.footer
      for (let itemObj of newElementList.body) {
        if (itemObj.hasOwnProperty('tempIndex')) {
          tempIndex = Number(itemObj.tempIndex)
          bodyElement.push([])
        } else {
          bodyElement[tempIndex].push(itemObj)
        }
      }
      for (let j: number = 0; j < initialData.length; j++) {
        initialData[j].elementList.body.elementList = bodyElement[j]
      }
    } else {
      initialData.elementList.header.elementList = newElementList.header
      initialData.elementList.footer.elementList = newElementList.footer
      initialData.elementList.body.elementList = newElementList.body
    }
  }

  /**
   * 获取canvas的Url
   */
  public getCanvasUrl() {
    let pageCanvasList: HTMLCanvasElement[] = this.editor.getPageCanvasList(),
      dataUrlList: string[] = pageCanvasList.map((c: HTMLCanvasElement) => c.toDataURL())
    // let img = document.createElement("img");
    // img.src =  c.toDataURL()
    // console.log(document.body.appendChild(img))
    return dataUrlList
  }
  public toSaveDatajson() {
    let elementList: IElementList = this.editor.getElementList(),
      tempIndex: number = 0,
      initialData: any = this.editor.getInitialData(),
      isMultTmpl = typeof initialData === 'object' && Array.isArray(initialData),
      jsonList: any = []
    jsonList.push([]) // 创建新的数组
    for (let key in elementList) {
      if (key !== 'body') {
        tempIndex = 0 // 不是body的时候，重置索引
      }
      if (!elementList[key].elementList || !elementList[key].elementList.length) return

      elementList[key].elementList.forEach((element: IElementList, index: number) => {
        if (element.tempIndex && tempIndex != element.tempIndex) {
          tempIndex = element.tempIndex
          jsonList.push([]) // 创建新的数组
        } else {
          if (element.code != undefined && element.code != null && element.code != '') {
            // 判断这个组件controlId数据是否存在
            let exist = jsonList[tempIndex].findIndex((item: any) => item.controlId === element.controlId)
            // 判断这个组件controlParentId父级数据是否存在
            let exists = jsonList[tempIndex].findIndex((item: any) => item.controlId === element.controlParentId)
            if (
              exist != -1 &&
              element.value != CONTROL_SYMBOL.CONTROL_TYPE_1[0] &&
              element.value != CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
              element.value != CONTROL_SYMBOL.CONTROL_TYPE_2[0] &&
              element.value != CONTROL_SYMBOL.CONTROL_TYPE_2[1]
            ) {
              jsonList[tempIndex][exist].value += element.value
            } else if (
              exists != -1 &&
              element.value != CONTROL_SYMBOL.CONTROL_TYPE_1[0] &&
              element.value != CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
              element.value != CONTROL_SYMBOL.CONTROL_TYPE_2[0] &&
              element.value != CONTROL_SYMBOL.CONTROL_TYPE_2[1]
            ) {
              jsonList[tempIndex][exists].value += '${' + element.code + '}'
              jsonList[tempIndex].push({
                key: element.code,
                value: element.value,
                controlId: element.controlId,
              })
            } else {
              //判断code是否存在,不存在：增加数据。存在:忽略此条数据
              let existcode = jsonList[tempIndex].findIndex((item: any) => item.key === element.code)
              if (
                existcode == -1 &&
                element.value != CONTROL_SYMBOL.CONTROL_TYPE_1[0] &&
                element.value != CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
                element.value != CONTROL_SYMBOL.CONTROL_TYPE_2[0] &&
                element.value != CONTROL_SYMBOL.CONTROL_TYPE_2[1]
              ) {
                jsonList[tempIndex].push({
                  key: element.code,
                  value: element.value,
                  controlId: element.controlId,
                })
              }
            }
          }
        }
      })
    }
    // 判断是单文书和多文书
    if (isMultTmpl) {
      for (let index = 0; index < jsonList.length; index++) {
        initialData[index].json = jsonList[index]
      }
    } else {
      initialData.json = jsonList[0]
    }
  }
  /**
   * 返回保存给后端所有的数据
   */
  public saveData() {
    this.toSaveData()
    this.toSaveDatajson()
    console.log('获取保存的数据')
    let tmplData: any = [],
      InitData: any = this.editor.getInitialData(),
      isMultTmpl: boolean = typeof InitData === 'object' && Array.isArray(InitData)
    if (isMultTmpl) {
      // 多文书
      let itemData: any = {}
      for (let item of InitData) {
        // itemData.json = item.json
        itemData.editorOption = item.editorOption
        itemData.elementList = {
          header: item.elementList.header.elementList,
          body: item.elementList.body.elementList,
          footer: item.elementList.footer.elementList,
        }
        let json: any = {}
        for (let obj of item.json) {
          json[obj.key] = obj.value
        }
        itemData.json = json
        tmplData.push({ ...itemData })
      }
    } else if (!!InitData && Object.keys(InitData).length > 0) {
      // 单文书
      let json: any = {}
      for (let obj of InitData.json) {
        json[obj.key] = obj.value
      }
      tmplData = {
        json,
        editorOption: InitData.editorOption,
        elementList: {
          header: InitData.elementList.header.elementList,
          body: InitData.elementList.body.elementList,
          footer: InitData.elementList.footer.elementList,
        },
      }
    } else {
      // 空文书
      tmplData = {}
    }

    return {
      // elementList: this.toSaveData(),
      // editorOption: this.editor.getSize().getScaleEditorOption(),
      // json: this.toSaveDatajson(),
      baseImagList: this.getCanvasUrl(),
      tmplData,
    }
  }
}
