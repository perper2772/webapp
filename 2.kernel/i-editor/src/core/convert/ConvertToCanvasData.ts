/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-21 11:15:30
 * @FilePath: \webapp\2.kernel\i-editor\src\core\convert\ConvertToCanvasData.ts
 * @Description: 处理canvas画图数据以及保存的数据
 */
import Editor from '../Editor'
import { IElementList } from '../../interface/IElementList'
import { objectsEqualExcept } from '../../utils/objectsEqualExcept'
import { generateRandomString } from '../../utils/generateMixed'
import { excludeAttrFn } from '../../utils/index'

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
      newElementList: any = {
        header: [],
        body: [],
        footer: [],
      }

    for (let key in cloneElementList) {
      // 循环处理过来的字符
      for (let obj of elementList[key].elementList) {
        let newObj = { ...obj } // 将obj对象的属性复制到newObj
        // 删除newObj对象中的不需要的属性
        delete newObj.metrics
        delete newObj.style

        // 把比较相同的放在一起
        if (!newElementList[key].length) {
          newElementList[key].push(newObj)
        } else {
          let curObj: any = newElementList[key][newElementList[key].length - 1],
            isTrue: boolean = objectsEqualExcept(curObj, newObj, ['value'])
          if (isTrue) {
            curObj.value += newObj.value
          } else {
            newElementList[key].push(newObj)
          }
        }
      }
    }
    return newElementList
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
    let elementList: IElementList = this.editor.getElementList()
    for (let key in elementList) {
      console.log('车市：', elementList[key].elementList)
    }
  }
  /**
   * 返回保存给后端所有的数据
   */
  public saveData() {
    this.toSaveDatajson()
    return {
      elementList: this.toSaveData(),
      editorOption: this.editor.getSize().getScaleEditorOption(),
      json: [
        { key: 'name', value: '张三' },
        { key: 'age', value: '18' },
        { key: 'sex', value: '男' },
        {
          key: 'chiefComplaint',
          value: '五年前得过脑震荡，${chief} 经过半年的观察期也无复发。',
          children: [
            {
              key: 'chief',
              value: '经过3个月的治疗，当时已完全康复。',
            },
          ],
        },
      ],
      baseImagList: this.getCanvasUrl(),
    }
  }
}
