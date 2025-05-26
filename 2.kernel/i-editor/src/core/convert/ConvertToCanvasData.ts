/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-26 18:23:50
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\convert\ConvertToCanvasData.ts
 * @Description: 处理canvas画图数据以及保存的数据
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { objectsEqualExcept } from '../../utils/objectsEqualExcept'
import { generateRandomString } from '../../utils/generateMixed'
import { excludeAttrFn } from '../../utils/index'
import { CONTROL_SYMBOL, CONTROL_TYPE } from '../../dataset/constant/Common'
import { ElementType } from '../../dataset/enum/ElementType'

export class ConvertToCanvasData {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 拆分计算数据
   */
  public splitTableData(payload: IElementList) {
    let newElementList: IElementList = JSON.parse(JSON.stringify(payload)),
      adc: any = []

    for (let index = 0; index < newElementList.length; index++) {
      if (newElementList[index].elementList) {
        // 处理tdVal
        newElementList[index].elementList = this.splitTableData(newElementList[index].elementList)
      } else if (Array.isArray(newElementList[index])) {
        // trArr
        newElementList[index] = this.splitTableData(newElementList[index])
      } else if (newElementList[index].trArr) {
        // 嵌套表格
        newElementList[index].trArr = this.splitTableData(newElementList[index].trArr)
      } else {
        if (newElementList[index].value.length > 1) {
          adc.length = 0
          for (let i = 0; i < newElementList[index].value.length; i++) {
            let element: IElement = this.editor.getComputeElment().render({
              ...newElementList[index],
              id: generateRandomString(),
              value: newElementList[index].value[i],
            })
            adc.push(element)
          }
          //删除当前数组索引
          newElementList.splice(index, 1, ...adc)
          index = index + adc.length - 1
        } else {
          newElementList[index] = this.editor.getComputeElment().render({
            ...newElementList[index],
            id: generateRandomString(),
          })
        }
      }
    }
    return newElementList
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
            newElementList[key].elementList.push(
              this.editor.getComputeElment().render({
                ...obj,
                id: generateRandomString(),
                value: char,
              })
            )
          }
        } else if (!!obj.type && obj.type === ElementType.TABLE) {
          if (obj.trArr && obj.trArr.length > 0) {
            obj.id = generateRandomString()
            obj.trArr = this.splitTableData(obj.trArr)
            newElementList[key].elementList.push(obj)
          }
        } else {
          if (!excludeAttrFn(obj)) {
            newElementList[key].elementList.push(
              this.editor.getComputeElment().render({
                ...obj,
                id: generateRandomString(),
              })
            )
          } else {
            newElementList[key].elementList.push(this.editor.getComputeElment().render(obj))
          }
        }
      }
    }
    return newElementList
  }

  public isControlTypeValue(value: string) {
    return (
      value == CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
      value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
      value == CONTROL_SYMBOL.CONTROL_TYPE_2[0] ||
      value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]
    )
  }

  /**
   * 把canvau画图的数据属性相同的字符放到一起，便于保存，节约内存
   */
  // public toConvertSaveData(payload: any): IElement[]{
  //   let {elementList, convertNewElementList = []}=payload,
  //     selectValue: string[] = []

  //   // 循环处理过来的字符
  //   for (let obj of elementList) {
  //     if(obj.type === ElementType.TABLE){
  //       for (let tr of obj.trArr) {
  //         for (let td of tr) {
  //           this.toConvertSaveData({elementList: td.elementList, convertNewElementList})
  //         }
  //       }
  //     }else{
  //       // 将obj对象的属性复制到newObj
  //       let newObj = { ...obj }

  //       // 删除newObj对象中的不需要的属性
  //       delete newObj.metrics
  //       delete newObj.style
  //       delete newObj.id
  //       delete newObj.diffMinWidth

  //       // 把比较相同的放在一起
  //       if (!convertNewElementList.length) {
  //         convertNewElementList.push(newObj)
  //         selectValue=[]
  //       } else {
  //         let curObj: any = convertNewElementList[convertNewElementList.length - 1],
  //           excludeKey: string[] = ['value'],
  //           isChecKbox: boolean = !!newObj.type && (newObj.type == ElementType.CHECKBOX || newObj.type == ElementType.RADIO)

  //         if(isChecKbox){
  //           excludeKey.push(...['width', 'height','selectGroupId','isSelect','isSelectIcon','selectValue'])
  //         }

  //         // 比较是不是同一个元素或控件
  //         let isTrue: boolean = objectsEqualExcept(curObj, newObj, excludeKey)

  //         if(isTrue && isChecKbox){
  //           // 处理单选框和复选框
  //           let newObjValue: boolean = this.isControlTypeValue(newObj.value)
  //           if(newObj.isSelect && !newObj.isSelectIcon){
  //             if(!!selectValue.length){
  //               selectValue[selectValue.length-1] += newObj.value
  //             }else{
  //               selectValue.push(newObj.value)
  //             }
  //           }
  //           if(!!newObj.isSelectIcon && (selectValue[selectValue.length-1] == undefined || selectValue[selectValue.length-1] !='')){
  //             selectValue.push('')
  //           }
  //           if(newObjValue && selectValue.length >=1 && !selectValue[selectValue.length-1]){
  //             selectValue.pop()
  //           }
  //           curObj.value = ''
  //           curObj.selectValue = JSON.stringify(selectValue)
  //         }else if (isTrue && !!newObj.value) {
  //           // 处理连续相同的元素
  //           let newObjValue: boolean = this.isControlTypeValue(newObj.value)
  //           if(this.isControlTypeValue(curObj.value)){
  //             curObj.value = ''
  //           }
  //           curObj.value += !!newObjValue ? '' : newObj.value
  //         } else {
  //           convertNewElementList.push(newObj)
  //           selectValue=[]
  //         }
  //       }
  //     }
  //   }

  //   return convertNewElementList
  // }
  public toSaveData() {
    let elementList: IElementList = this.editor.getElementList(),
      cloneElementList: IElementList = JSON.parse(JSON.stringify(elementList)),
      initialData: any = this.editor.getInitialData(),
      isMultTmpl = typeof initialData === 'object' && Array.isArray(initialData),
      convertNewElementList: IElement[] = [],
      newElementList: any = {
        header: [],
        body: [],
        footer: [],
      },
      selectValue: string[] = []

    for (let key in cloneElementList) {
      if (!cloneElementList[key].elementList || !cloneElementList[key].elementList.length) return
      console.log(111111111111, cloneElementList[key].elementList)
      // newElementList[key] = this.toConvertSaveData({elementList: cloneElementList[key].elementList, convertNewElementList})
      // 循环处理过来的字符
      for (let obj of cloneElementList[key].elementList) {
        // 将obj对象的属性复制到newObj
        let newObj = { ...obj }

        // 删除newObj对象中的不需要的属性
        delete newObj.metrics
        delete newObj.style
        delete newObj.id
        delete newObj.diffMinWidth

        // 把比较相同的放在一起
        if (!newElementList[key].length) {
          newElementList[key].push(newObj)
          selectValue = []
        } else {
          let curObj: any = newElementList[key][newElementList[key].length - 1],
            excludeKey: string[] = ['value'],
            isChecKbox: boolean = !!newObj.type && (newObj.type == ElementType.CHECKBOX || newObj.type == ElementType.RADIO)

          if (isChecKbox) {
            excludeKey.push(...['width', 'height', 'selectGroupId', 'isSelect', 'isSelectIcon', 'selectValue'])
          }

          // 比较是不是同一个元素或控件
          let isTrue: boolean = objectsEqualExcept(curObj, newObj, excludeKey)

          if (isTrue && isChecKbox) {
            // 处理单选框和复选框
            let newObjValue: boolean = this.isControlTypeValue(newObj.value)
            if (newObj.isSelect && !newObj.isSelectIcon) {
              if (!!selectValue.length) {
                selectValue[selectValue.length - 1] += newObj.value
              } else {
                selectValue.push(newObj.value)
              }
            }
            if (
              !!newObj.isSelectIcon &&
              (selectValue[selectValue.length - 1] == undefined || selectValue[selectValue.length - 1] != '')
            ) {
              selectValue.push('')
            }
            if (newObjValue && selectValue.length >= 1 && !selectValue[selectValue.length - 1]) {
              selectValue.pop()
            }
            curObj.value = ''
            curObj.selectValue = JSON.stringify(selectValue)
          } else if (isTrue && !!newObj.value) {
            // 处理连续相同的元素
            let newObjValue: boolean = this.isControlTypeValue(newObj.value)
            if (this.isControlTypeValue(curObj.value)) {
              curObj.value = ''
            }
            curObj.value += !!newObjValue ? '' : newObj.value
          } else {
            newElementList[key].push(newObj)
            selectValue = []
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
    let pageCanvasList = this.editor.getPageCanvas() as HTMLCanvasElement[],
      dataUrlList: string[] = pageCanvasList.map((c: HTMLCanvasElement) => c.toDataURL())
    // dataUrlList: string[] = pageCanvasList.map((c: HTMLCanvasElement) => c.toDataURL())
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

      elementList[key].elementList.forEach((element: IElementList) => {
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
                (element.value == CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
                  element.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
                  element.value == CONTROL_SYMBOL.CONTROL_TYPE_2[0] ||
                  element.value == CONTROL_SYMBOL.CONTROL_TYPE_2[1])
              ) {
                jsonList[tempIndex].push({
                  key: element.code,
                  value: '',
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
          json[obj.key] = obj.value ? obj.value : ''
        }
        itemData.json = json
        tmplData.push({ ...itemData })
      }
    } else if (!!InitData && Object.keys(InitData).length > 0) {
      // 单文书
      let json: any = {}
      for (let obj of InitData.json) {
        json[obj.key] = obj.value ? obj.value : ''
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
    console.log('获取保存的数据', tmplData)

    return {
      // elementList: this.toSaveData(),
      // editorOption: this.editor.getSize().getScaleEditorOption(),
      // json: this.toSaveDatajson(),
      baseImagList: this.getCanvasUrl(),
      tmplData,
    }
  }
}
