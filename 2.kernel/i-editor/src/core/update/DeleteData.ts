/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-12 11:28:26
 * @FilePath: \webapp\2.kernel\i-editor\src\core\update\DeleteData.ts
 * @Description: 删除旧的元素
 */
import Editor from '../Editor'
import { IElement, IElementList } from '../../interface/IElementList'
import { EventType } from '../../dataset/enum/EventType'
import { CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { ICursorRecordData } from '../../interface/IEditor'
import { generateRandomString } from '../../utils/generateMixed'
// import { generateRandomString } from '../../utils/generateMixed'
// import { excludeAttrFn } from '../../utils/index'
// import { fi } from 'element-plus/es/locale'

export class DeleteData {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 删除查找要删除的元素
   */
  public deleteElementArr(deleteElId: string | undefined, evtType: string, elementListData?: IElement[]) {
    let editor: Editor = this.editor,
      editorZone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(),
      elementArr: IElement[] =
        !!elementListData && elementListData.length > 0 ? elementListData : elementList[editorZone].elementList!,
      cursorElement: ICursorRecordData = editor.getcursorRecordData()

    // 判断向前或者向后删除的元素存不存在
    if (
      (evtType == EventType.BACK_SPACE && cursorElement.prevElId == '') ||
      (evtType == EventType.DELETE && cursorElement.nxetElId == '')
    ) {
      return
    }

    // 查找要删除的元素
    for (let i = elementArr.length - 1; i >= 0; i--) {
      if (!elementArr[i] || !Object.keys(elementArr[i]).length || !elementArr[i].hasOwnProperty('id')) {
        continue
      }
      // 判断是不是操作表格内的元素
      if (!!cursorElement.tableId && cursorElement.tableId === elementArr[i].id) {
        elementArr = elementArr[i].trArr[Number(cursorElement.rowIndex)][Number(cursorElement.colIndex)].elementList!
        this.deleteElementArr(deleteElId, evtType, elementArr)
      } else if (elementArr[i].id === deleteElId) {
        if (evtType == EventType.BACK_SPACE) {
          editor.setcursorRecordData({
            ...cursorElement,
            prevElId: !!elementArr[i - 1] && !!elementArr[i - 1].id ? elementArr[i - 1].id : '',
          })
        }
        if (evtType === EventType.DELETE) {
          editor.setcursorRecordData({
            ...cursorElement,
            nxetElId: !!elementArr[i + 1] && !!elementArr[i + 1].id ? elementArr[i + 1].id : '',
          })
        }
        elementArr.splice(i, 1) // 删除元素

        // 删完的时候给一个默认空的value
        if (!elementArr.length) {
          let newElment: IElement = this.editor.getComputeElment().render({ value: '' })
          newElment.id = generateRandomString()
          elementArr.push(newElment)
          editor.setcursorRecordData({
            ...cursorElement,
            prevElId: newElment.id,
            nxetElId: '',
          })
        }
        break
      }
    }

    // 开始渲染
    editor.render({
      isSetCursor: true,
      isComputeElment: false,
      isComputeRowAndPage: true,
      evtType,
    })
  }
  //数据块删除
  public blockDeletion(deleteElement: IElement, evtType: string) {
    let editor: Editor = this.editor, // 编辑器实例
      editorZone: string = editor.getEditorZone(), // 当前可操作编辑的区域
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      elementArr: IElement[] = elementList[editorZone].elementList!, // 所有canvas画布元素列表
      cursorElement: IElement[] = editor.getCursorElement() // 存放光标位置前后元素

    for (let i = elementArr.length - 1; i >= 0; i--) {
      if (elementArr[i].id === deleteElement.id) {
        break
      }
    }
  }
  /**
   *  @param evtType 删除数据的操作事件类型
   */
  public deleteOldData(evtType: string) {
    let editor: Editor = this.editor,
      cursorElement: ICursorRecordData = editor.getcursorRecordData()

    // 向前删除数据 或 向后删除数据
    if (evtType == EventType.BACK_SPACE || evtType === EventType.DELETE) {
      if (!!cursorElement && typeof cursorElement == 'object' && Object.keys(cursorElement).length > 0) {
        let rermovwElId: string | undefined = evtType === EventType.BACK_SPACE ? cursorElement.prevElId : cursorElement.nxetElId
        if (!!rermovwElId) {
          this.deleteElementArr(rermovwElId, evtType)
        }
      }
      // let index: number = evtType == EventType.BACK_SPACE ? 0 : 1
      // if (!!cursorElement[index] && typeof cursorElement[index] == 'object' && Object.keys(cursorElement[index]).length > 0) {
      //   this.deleteElementArr(cursorElement[index], evtType)
      //   if (
      //     cursorElement[index].value === CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
      //     cursorElement[index].value === CONTROL_SYMBOL.CONTROL_TYPE_2[1]
      //   ) {
      //     //删除时 遇到 }] 时，需要删除对应的 {[
      //   } else if (
      //     cursorElement[index].value === CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
      //     cursorElement[index].value === CONTROL_SYMBOL.CONTROL_TYPE_2[0]
      //   ) {
      //     //删除时 遇到 {[ 时，需要删除对应的 ]}
      //   }
      // } else {
      //   return
      // }
    }
  }
}
