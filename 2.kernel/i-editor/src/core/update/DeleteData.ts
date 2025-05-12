/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-12 12:00:00
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\update\DeleteData.ts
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
  public deleteElementArr(deleteEl?: IElement | undefined, evtType?: string, elementListData?: IElement[]) {
    let editor: Editor = this.editor,
      editorZone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(),
      elementArr: IElement[] =
        !!elementListData && elementListData.length > 0 ? elementListData : elementList[editorZone].elementList!,
      cursorElement: ICursorRecordData = editor.getCursorRecordData(),
      selectionELidArr = editor.getSelectionELidArr(),
      isBreak: boolean = false,
      spliceIndex: number = -1,
      spliceNum: number = 0

    // 判断向前或者向后删除的元素存不存在
    if (
      (evtType == EventType.BACK_SPACE && !!cursorElement.prevEl && !Object.keys(cursorElement.prevEl).length) ||
      (evtType == EventType.DELETE && !!cursorElement.nxetEl && !Object.keys(cursorElement.nxetEl).length)
    ) {
      return
    }

    // 如果删除的是表格元素， 需要找到当前的表格
    if (!!cursorElement.tableId) {
      for (let i: number = 0; i < elementArr.length; i++) {
        if (!elementArr[i] || !Object.keys(elementArr[i]).length || !elementArr[i].hasOwnProperty('id')) {
          continue
        }
        // 判断是不是操作表格内的元素
        if (cursorElement.tableId === elementArr[i].id) {
          elementArr = elementArr[i].trArr[Number(cursorElement.rowIndex)][Number(cursorElement.colIndex)].elementList!
          this.deleteElementArr(deleteEl, evtType, elementArr)
        }
      }
    }

    // 判断是删除整个选择区域的元素，还是向前或向后删除单个元素或控件
    if (!!selectionELidArr && !!selectionELidArr.length) {
      // 只要有选择区域在， 不管是向前删除事件， 还是向后删除事件， 都只是删除选区的内容
      let index_01: number = -1,
        index_02: number = -1,
        i_01 = elementArr.findIndex((element: IElement) => element.id === selectionELidArr[0]),
        i_02 = elementArr.findIndex((element: IElement) => element.id === selectionELidArr[selectionELidArr.length - 1])
      if (i_01 > i_02) {
        index_01 = i_02
        index_02 = i_01
      } else {
        index_01 = i_01
        index_02 = i_02
      }

      if (index_01 === -1 || index_02 === -1) return

      // 判断当前选区删除的元素开始或结束元素是不是控件，如果是控件则要删除当前整个控件
      let startDeleteElment: IElement = elementArr[index_01],
        endDeleteElment: IElement = elementArr[index_02]
      // 如果开始元素是控件， 则需要找到控件的开始位置
      if (!!startDeleteElment && startDeleteElment.hasOwnProperty('controlId') && !!startDeleteElment.controlId) {
        for (let j: number = index_01; j <= index_01; j--) {
          let iscontrolParentId: boolean =
              startDeleteElment.hasOwnProperty('controlParentId') && !!startDeleteElment.controlParentId,
            isCondition: boolean =
              (iscontrolParentId &&
                elementArr[j].controlId != startDeleteElment.controlParentId &&
                elementArr[j].controlParentId != startDeleteElment.controlParentId) ||
              (!iscontrolParentId &&
                elementArr[j].controlId != startDeleteElment.controlId &&
                elementArr[j].controlParentId != startDeleteElment.controlId)
          if (isCondition) {
            startDeleteElment = elementArr[j + 1]
            index_01 = j + 1
            break
          }
        }
      }
      // 如果结束元素是控件， 则需要找到控件的结束位置
      if (!!endDeleteElment && endDeleteElment.hasOwnProperty('controlId')) {
        for (let j: number = index_01; j <= elementArr.length; j++) {
          let iscontrolParentId: boolean = endDeleteElment.hasOwnProperty('controlParentId') && !!endDeleteElment.controlParentId,
            isCondition: boolean =
              (iscontrolParentId &&
                elementArr[j].controlId != endDeleteElment.controlParentId &&
                elementArr[j].controlParentId != endDeleteElment.controlParentId) ||
              (!iscontrolParentId &&
                elementArr[j].controlId != endDeleteElment.controlId &&
                elementArr[j].controlParentId != endDeleteElment.controlId)
          if (isCondition) {
            endDeleteElment = elementArr[j - 1]
            index_02 = j - 1
            break
          }
        }
      }

      spliceIndex = index_01
      spliceNum = index_02 - index_01 + 1
      console.log(558888888888888, cursorElement, elementArr[index_01 - 1], elementArr[index_02 + 1])
      editor.setSelectionELidArr([])
      editor.setcursorRecordData({
        ...cursorElement,
        prevEl: index_01 > 0 ? elementArr[index_01 - 1] : {},
        nxetEl: index_02 < elementArr.length - 1 ? elementArr[index_02 + 1] : {},
      })
      elementArr.splice(spliceIndex, spliceNum)
    } else if (!!deleteEl && !!Object.keys(deleteEl).length) {
      // 查找要删除的元素
      // for (let i = elementArr.length - 1; i >= 0; i--) {
      for (let i: number = 0; i < elementArr.length; i++) {
        if (!elementArr[i] || !Object.keys(elementArr[i]).length || !elementArr[i].hasOwnProperty('id')) {
          continue
        }
        // 删除的是整个控件
        //  controlParentId ———— {}有值；[] 无值
        // {} 的controlParentId == []的controlId
        // 遇到需要删除{}控件的，删除当前{}控件
        // 遇到需要删除[]控件的，删除当前[]控件，并且删除当前当前[]控件里面所有的{}控件
        if (
          deleteEl.hasOwnProperty('controlId') &&
          !!deleteEl.controlId &&
          (deleteEl.value == CONTROL_SYMBOL.CONTROL_TYPE_1[0] ||
            deleteEl.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] ||
            deleteEl.value == CONTROL_SYMBOL.CONTROL_TYPE_2[0] ||
            deleteEl.value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]) &&
          ((elementArr[i].hasOwnProperty('controlId') &&
            !!elementArr[i].controlId &&
            deleteEl.controlId == elementArr[i].controlId) ||
            (elementArr[i].hasOwnProperty('controlParentId') &&
              !!elementArr[i].controlParentId &&
              deleteEl.controlId == elementArr[i].controlParentId))
        ) {
          if (spliceIndex == -1) spliceIndex = i
          spliceNum++
          if (
            ((deleteEl.value == CONTROL_SYMBOL.CONTROL_TYPE_1[0] || deleteEl.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1]) &&
              elementArr[i].value == CONTROL_SYMBOL.CONTROL_TYPE_1[1]) ||
            ((deleteEl.value == CONTROL_SYMBOL.CONTROL_TYPE_2[0] || deleteEl.value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]) &&
              elementArr[i].value == CONTROL_SYMBOL.CONTROL_TYPE_2[1])
          ) {
            isBreak = true
            editor.setcursorRecordData({
              ...cursorElement,
              prevEl:
                !!elementArr[spliceIndex - 1] && !!Object.keys(elementArr[spliceIndex - 1]).length
                  ? elementArr[spliceIndex - 1]
                  : {},
              nxetEl: !!elementArr[i + 1] && !!Object.keys(elementArr[i + 1]).length ? elementArr[i + 1] : {},
            })
          }
        } else if (elementArr[i].id === deleteEl!.id) {
          if (elementArr.length == i + 1) {
            isBreak = false
            return
          }
          // 删除单个元素
          if (evtType == EventType.BACK_SPACE) {
            editor.setcursorRecordData({
              ...cursorElement,
              prevEl: !!elementArr[i - 1] && !!Object.keys(elementArr[i - 1]).length ? elementArr[i - 1] : {},
            })
          }
          if (evtType === EventType.DELETE) {
            editor.setcursorRecordData({
              ...cursorElement,
              nxetEl: !!elementArr[i + 1] && !!Object.keys(elementArr[i + 1]).length ? elementArr[i + 1] : {},
            })
          }

          spliceIndex = i
          spliceNum = 1
          isBreak = true
        }

        if (isBreak) {
          elementArr.splice(spliceIndex, spliceNum)
          break
        }
      }
    }

    // 删完的时候给一个默认空的value
    if (!elementArr.length) {
      let newElment: IElement = this.editor.getComputeElment().render({ value: '' })
      newElment.id = generateRandomString()
      elementArr.push(newElment)
      editor.setcursorRecordData({
        ...cursorElement,
        prevEl: newElment,
        nxetEl: {},
      })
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
      elementArr: IElement[] = elementList[editorZone].elementList! // 所有canvas画布元素列表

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
      cursorElement: ICursorRecordData = editor.getCursorRecordData()

    // 向前删除数据 或 向后删除数据
    if (evtType == EventType.BACK_SPACE || evtType === EventType.DELETE) {
      if (!!cursorElement && typeof cursorElement == 'object' && Object.keys(cursorElement).length > 0) {
        let deleteEl: IElement | undefined = evtType === EventType.BACK_SPACE ? cursorElement.prevEl : cursorElement.nxetEl
        if (!!deleteEl) {
          this.deleteElementArr(deleteEl, evtType)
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
