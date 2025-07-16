/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-16 14:48:55
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\convert\ConvertToCanvasData.ts
 * @Description: 处理canvas画图数据以及保存的数据
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { objectsEqualExcept } from '../../utils/objectsEqualExcept'
import { generateRandomString } from '../../utils/generateMixed'
import { excludeAttrFn } from '../../utils/index'
import { CONTROL_SYMBOL, CONTROL_TYPE, WRAP } from '../../dataset/constant/Common'
import { ElementType } from '../../dataset/enum/ElementType'
import { Md5 } from 'ts-md5'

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
        if (!!newElementList[index] && !!newElementList[index]?.value && newElementList[index]?.value.length > 1) {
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

  /**
   * 判断是不是控件符号
   * @param value 当前元素的value值
   */
  public isControlTypeValue(value: string | number) {
    return (
      value == CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
      value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
      value == CONTROL_SYMBOL.CONTROL_TYPE_2[0] ||
      value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]
    )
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

  /**
   * 保存的json数据
   * @param elementList 元素节点
   * @param json 原json数据
   * @param newJson 新的json数据
   */
  public toSaveDatajson(payload: any) {
    let { elementList, json = {}, newJson = {} } = payload,
      bracketCode: string = '', // 记录中括号的code
      bracketControlId: string = '' // 记录中括号的控件id

    if (!elementList || !Object.keys(elementList).length) return

    for (let i: number = 0; i < elementList.length; i++) {
      let itemElement: IElement = elementList[i],
        nextElement: IElement = i < elementList.length - 1 ? elementList[i + 1] : null

      // 遇到表格需要递归进去处理每一个td的节点元素
      if (!!itemElement.type && itemElement.type === ElementType.TABLE) {
        if (!!itemElement?.code && !!itemElement?.columns!) {
          let columns: any[] = itemElement?.columns,
            startRowIndex: number = (itemElement.tableStartLoadingRowIndex ?? 1) - 1

          newJson[itemElement?.code] = []

          for (let rIndex: number = startRowIndex; rIndex < itemElement.trArr.length; rIndex++) {
            let trData: any = itemElement.trArr[rIndex],
              trJson: any = json[itemElement?.code]?.[rIndex - startRowIndex] ?? {}

            if (!trData || !trData.length) break

            // if(!json[itemElement?.code]) json[itemElement?.code] = []
            // if (!Object.keys(trJson).length) {
            //   json[itemElement?.code].push(trJson)
            // }

            for (let cIndex: number = 0; cIndex < trData.length; cIndex++) {
              let tdData: any = trData[cIndex],
                tdValue: string = ''

              for (let t: number = 0; t < tdData.elementList.length; t++) {
                let tdElementValue: string | number = tdData.elementList[t].value
                if (t + 1 == tdData.elementList.length && tdElementValue == WRAP) {
                  tdElementValue = ''
                }
                tdValue += tdElementValue
                trJson[columns[cIndex].prop] = tdValue
              }
            }

            newJson[itemElement?.code].push(trJson)
          }
        } else {
          for (let tr of itemElement.trArr) {
            for (let td of tr) {
              this.toSaveDatajson({ elementList: td.elementList, json, newJson })
            }
          }
        }
      } else if (!!itemElement?.controlType || !!itemElement?.hasOwnProperty('controlId')) {
        let isSaveCode: boolean = true

        // 如果当前的控件时包含在大控件里面，并且大控件存在标识，此控件如果没有标识则动态生存一个（因为需要在大控件中对应code字段占位），但是json数据中不需要保存
        if (!!bracketCode && !itemElement.code) {
          itemElement.code = generateRandomString(10, true)
          isSaveCode = false
        }

        // 获取当前元素的标识
        let code: string = itemElement.code as string

        // ----抽取普通节点的数据(1、大控件号没有出现过；2、如果出现过大控件，且当前的code与记录的大控件code要不一样)
        if ((!bracketCode || (!!bracketCode && bracketCode != code)) && !!code && isSaveCode) {
          // if (!!itemElement.interlinkKey && !!itemElement.valueAttr) {
          if (!!itemElement.interlinkKey && itemElement?.interlinkKey?.length > 0) {
            // 如果当前的控件值为空了，说明把值删了， 此时也要清除 itemElement.valueAttr 的name 和code
            if (!!itemElement.value) {
              itemElement.valueAttr = {
                ...itemElement.valueAttr,
                name: itemElement.value,
              }
            } else {
              itemElement.valueAttr = { name: '', code: '' }
            }

            // 抽取控件相关的数据（一般包含code，name）， interlinkKey第一个字段时对应的name，interlinkKey第二个字段对应的code
            let name: any = itemElement?.valueAttr?.name,
              code: any = itemElement?.valueAttr?.code

            if (!!itemElement.interlinkKey[0]) newJson[itemElement.interlinkKey[0]] = !!name ? name : ''
            if (!!itemElement.interlinkKey[1]) newJson[itemElement.interlinkKey[1]] = !!code ? code : ''
          } else if (!!itemElement.type && (itemElement.type == ElementType.CHECKBOX || itemElement.type == ElementType.RADIO)) {
            // 抽取选择框和单选框被选中的数组
            newJson[code] = JSON.parse(itemElement.selectValue as string)
          } else {
            // 抽取普通节点的数据
            newJson[code] = !!itemElement.value ? itemElement.value : ''
          }
        }

        // ----抽取被大控件包的数据（包含拼接到大控件里面的小控件数据）
        if (!!bracketCode) {
          // ----抽取被大括号包的数据
          if (itemElement?.controlParentId) {
            newJson[bracketCode] += '${' + itemElement.code + '}'
          } else {
            newJson[bracketCode] += !!itemElement.value ? itemElement.value : ''
          }
        }

        // 首次遇到大控件， 记录当前的的标识code 和 控件id
        if (!bracketCode && !!itemElement?.controlType && itemElement?.controlType == CONTROL_TYPE.TYPE2) {
          bracketCode = itemElement.code as string
          bracketControlId = itemElement.controlId as string
        }

        // 如果连续记录的大控件结束之后，则需要清除记录的标识和控件id
        if (
          !nextElement ||
          (!!nextElement && !!nextElement?.controlParentId && nextElement.controlParentId != bracketControlId) ||
          (!!nextElement && !nextElement?.controlParentId && nextElement.controlId != bracketControlId)
        ) {
          bracketCode = ''
          bracketControlId = ''
        }
      }
    }
  }

  /**
   * 把canvau画图的数据属性相同的字符放到一起，便于保存，节约内存
   * @param elementList 元素节点
   */
  public toConvertSaveData(payload: any): any {
    let { elementList } = payload,
      selectValue: string[] = []

    if (!elementList || !elementList.length) return

    // 循环处理过来的字符
    for (let i: number = 0; i < elementList.length; i++) {
      let curElement: IElement = elementList[i],
        curElementValue: string | number = !!curElement.value ? curElement.value : ''

      // 删除当前对象中的不需要的属性
      delete curElement.metrics
      delete curElement.style
      delete curElement.id
      delete curElement.diffMinWidth

      // 遇到表格需要递归进去处理每一个td的元素
      if (!!curElement.type && curElement.type === ElementType.TABLE) {
        // 删除当前表格对象中的不需要的属性
        delete curElement.DrawHeight
        delete curElement.drawRows
        for (let tr of curElement.trArr) {
          for (let td of tr) {
            // 删除当前表格td对象中的不需要的属性
            delete td.drawRows
            delete td.rowList
            delete td.innerWidth
            this.toConvertSaveData({ elementList: td.elementList })
          }
        }
      } else {
        // 把比较相同的放在一起, 从第二个元素开始比较， 比较当前元素和当前的上一个元素
        if (i > 0) {
          let prevElment: IElement = elementList[i - 1],
            excludeKey: string[] = ['value'],
            isChecKbox: boolean =
              !!curElement.type && (curElement.type == ElementType.CHECKBOX || curElement.type == ElementType.RADIO)

          // 排除不需要比较的元素属性
          if (isChecKbox) {
            // 遇到选择框（单选和多选）， 排除不需要比较的元素属性
            excludeKey.push(...['width', 'height', 'selectGroupId', 'isSelect', 'isSelectIcon', 'selectValue'])
          } else if (!!curElement?.controlType) {
            // 遇到控件， 需要排除的属性， 例如：{1123}， 其他字体样式都一样， 但是2的字体不一样
            // 如果不排除一些属性， 在保存处理节点的时候就是： {11}，{2}，{3}， 如果有code， 此时抽取数据就是：xxxx: 3, 需要相同的后面会覆盖前面的
            excludeKey.push(
              ...[
                'fontFamily',
                'fontSize',
                'color',
                'backgroundColor',
                'bold',
                'italic',
                'underLine',
                'lineThrough',
                'actualSize',
                'border',
                'borderColor',
                'borderType',
                'borderRadius',
              ]
            )
          }

          // 遇到上一个控件的value值只是控件符号对应的值，则清空value值
          let prevValue = prevElment?.value as string
          if (
            !!prevValue &&
            prevValue?.toString().length == 1 &&
            (!!prevElment?.controlType || !!prevElment?.hasOwnProperty('controlId')) &&
            this.isControlTypeValue(prevValue)
            // (CONTROL_SYMBOL.CONTROL_TYPE_1.includes(prevValue) || CONTROL_SYMBOL.CONTROL_TYPE_2.includes(prevValue))
          ) {
            prevElment.value = ''
          }

          // 比较前后是不是同一个元素或控件
          let isTrue: boolean = objectsEqualExcept(prevElment, curElement, excludeKey)

          if (isTrue && isChecKbox) {
            // 处理单选框和复选框
            let isControlVal: boolean = this.isControlTypeValue(curElementValue)

            // 筛选出被选择的值
            if (curElement.isSelect && !curElement.isSelectIcon) {
              if (!!selectValue.length) {
                selectValue[selectValue.length - 1] += curElement.value
              } else {
                selectValue.push(curElementValue as string)
              }
            }
            if (
              !!curElement.isSelectIcon &&
              (selectValue[selectValue.length - 1] == undefined || selectValue[selectValue.length - 1] != '')
            ) {
              selectValue.push('')
            }

            // 被选择的check的值，最后一个是空值的时后， 删掉
            if (isControlVal && selectValue.length >= 1 && !selectValue[selectValue.length - 1]) {
              selectValue.pop()
            }
            prevElment.value = ''
            prevElment.selectValue = JSON.stringify(selectValue)
            elementList.splice(i, 1)
            i--
          } else if (isTrue && !!curElement.value) {
            // } else if (isTrue && !!curElement.value && prevElment.value != WRAP && curElement.value != WRAP) {
            // 处理连续相同的元素
            let isControlVal: boolean = this.isControlTypeValue(curElement.value)
            if (this.isControlTypeValue(prevElment.value as string)) {
              prevElment.value = ''
            }
            if (prevElment.value != undefined) {
              prevElment.value += !!isControlVal ? '' : (curElement.value as string)
            }
            elementList.splice(i, 1)
            i--
          } else {
            selectValue = []
          }
        }
      }
    }
  }

  /**
   * 处理不规则表格的数据
   */
  public handleIrregularTableJson(newJson: any, json: any): any {
    // 处理不规则的表格数据(例如病案首页诊断列表)
    // 控件配置的字段结构是： xxx_ccc_n; xxx是标识列表的字段名称，ccc表示列表中每一条对象里面的字段，n表示是列表的第几条(索引)
    let datJson: any = newJson
    if (!!datJson && !!Object.keys(datJson).length) {
      for (let key of Object.keys(datJson)) {
        let keyVal: any = datJson[key],
          keySplitArr: string[] = key.split('_')

        if (typeof keyVal == 'string' && keySplitArr?.length == 3 && typeof Number(keySplitArr[2]) == 'number') {
          let key1: string = keySplitArr[0],
            key2: string = keySplitArr[1],
            n: number = Number(keySplitArr[2]),
            newArr: any = !!json?.[key1] && !!json?.[key1]?.length ? json?.[key1] : [],
            obj: any = !!newArr?.[n] && !!Object.keys(newArr?.[n]).length ? newArr?.[n] : {}

          obj[key2] = keyVal
          newArr[n] = obj
          datJson[key1] = newArr
        }
      }
    }
    return datJson
  }

  /**
   * 获取保存的数据
   * */
  public toSaveData(): any {
    let elementList: IElementList = this.editor.getElementList(),
      cloneElementList: IElementList = JSON.parse(JSON.stringify(elementList)),
      initialData: any = this.editor.getInitialData(),
      initialSaveData: any = this.editor.getInitialSaveData(),
      isMultTmpl = typeof initialData === 'object' && Array.isArray(initialData)

    //处理节点元素
    for (let key in cloneElementList) {
      if (!cloneElementList[key].elementList || !cloneElementList[key].elementList.length) return
      this.toConvertSaveData({ elementList: cloneElementList[key].elementList })
    }

    // 判断是单文书和多文书，并进行相应的元素处理
    if (isMultTmpl) {
      let tempIndex: number = 0,
        bodyElement: any = []
      for (let itemObj of cloneElementList?.body?.elementList!) {
        if (itemObj.hasOwnProperty('tempIndex')) {
          tempIndex = Number(itemObj.tempIndex)
          bodyElement.push([])
        } else {
          bodyElement[tempIndex].push(itemObj)
        }
      }
      for (let j: number = 0; j < initialData.length; j++) {
        initialData[j].elementList.body = bodyElement[j]
        initialData[j].elementList.header = cloneElementList.header?.elementList!
        initialData[j].elementList.footer = cloneElementList.footer?.elementList!
      }
    } else {
      initialData.elementList.header = cloneElementList.header?.elementList!
      initialData.elementList.footer = cloneElementList.footer?.elementList!
      initialData.elementList.body = cloneElementList.body?.elementList!
    }

    // 处理赋值json
    if (isMultTmpl) {
      for (let item of initialData) {
        item.newJson = {}
        if (!!item.elementList || !!Object.keys(item.elementList).length) {
          for (let key in item.elementList) {
            this.toSaveDatajson({
              elementList: item.elementList[key],
              json: JSON.parse(JSON.stringify(item.json)),
              newJson: item.newJson,
            })
          }
        }
        let dataJson: any = this.handleIrregularTableJson(item.newJson, item.json)
        item.json = JSON.parse(JSON.stringify(dataJson))
        delete item.newJson
        delete item.isChange
      }
    } else {
      if (!!initialData.elementList || !!Object.keys(initialData.elementList).length) {
        initialData.newJson = {}
        for (let key in initialData.elementList) {
          this.toSaveDatajson({
            elementList: initialData.elementList[key],
            json: JSON.parse(JSON.stringify(initialData.json)),
            newJson: initialData.newJson,
          })
        }
        let dataJson: any = this.handleIrregularTableJson(initialData.newJson, initialData.json)
        initialData.json = JSON.parse(JSON.stringify(dataJson))
        delete initialData.newJson
        delete initialData.isChange
      }
    }

    // // 复原放大的倍数
    // if (Array.isArray(initialData)) {
    //   for (let item of initialData) {
    //     item.editorOption.scale = 1
    //   }
    // } else {
    //   initialData.editorOption.scale = 1
    // }

    // 保存的时候， 文书没有更新不需要保存
    // 更新后保存成功之后，再次保存不需要保存
    // 保存的时候接口错误， 再点击保存可以保存

    // 与初始化渲染完成保存的initialSaveData进行对比， 看看文书有没有发生变化
    // isChange为true，则表示需要保存， isChange为fasle表示不需要保存
    if (!!initialSaveData && Object.keys(initialSaveData).length > 0) {
      // 查看有没有保存失败的文书
      let failToSaveTempIds: string[] | null = this.editor.getFailToSaveTempIds()

      // 判断是单文书还是多文书
      if (Array.isArray(initialData)) {
        // 多文书

        // 查找保存失败的文书
        if (!!failToSaveTempIds && !!failToSaveTempIds?.length) {
          for (let item of initialData) item.isChange = failToSaveTempIds.includes(item?.extraJson?.medicalRecordId)
        } else {
          let isChange: boolean = Md5.hashStr(JSON.stringify(initialSaveData)) === Md5.hashStr(JSON.stringify(initialData))
          // 如果都是一样的， 则多文书的每一份文书都不要保存
          if (isChange) {
            for (let item of initialData) item.isChange = false
          } else {
            // 如果不一样，则找出变化的文书，然后进行保存
            for (let tn: number = 0; tn < initialData.length; tn++) {
              let item: any = initialData[tn],
                initItem: any = initialSaveData[tn],
                isItemChange: boolean = Md5.hashStr(JSON.stringify(item)) === Md5.hashStr(JSON.stringify(initItem))
              item.isChange = !isItemChange
            }
          }
        }
      } else {
        // 单文书

        // 查找保存失败的文书
        if (!!failToSaveTempIds && !!failToSaveTempIds?.length) {
          initialData.isChange = initialData?.extraJson?.medicalRecordId == failToSaveTempIds[0]
        } else {
          let isChange: boolean = Md5.hashStr(JSON.stringify(initialSaveData)) === Md5.hashStr(JSON.stringify(initialData))
          initialData.isChange = !isChange
        }
      }

      // 处理对比完需不需要更新的文书之后： 1、需要清掉之前保存失败的文id数组； 2、缓存一份，下次保存进来进行对比的数据
      let cloneInitialData: any = JSON.parse(JSON.stringify(initialData))
      if (Array.isArray(cloneInitialData)) {
        for (let item of cloneInitialData) delete item.isChange
      } else {
        delete cloneInitialData.isChange
      }

      // 对比文书后， 删除不需要的属性
      delete cloneInitialData.isDataSync
      delete initialData.isDataSync

      this.editor.setInitialSaveData(cloneInitialData)
      this.editor.setFailToSaveTempIds([])
    }

    console.log('原数据', initialSaveData)
    console.log('新的数据（保存的数据）', initialData)

    return initialData
  }

  /**
   * 返回保存给后端所有的数据
   */
  public saveData() {
    this.toSaveData()
    return {
      baseImagList: [''],
      tmplData: this.editor.getInitialData(),
    }
  }
}
