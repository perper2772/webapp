/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-04-23 15:19:38
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeParagraphStartEndElement.ts
 * @Description: 计算段落首尾元素，如果是选区，是计算整个选区的
 */
import { IElement } from '../../interface/IElementList'
import { WRAP } from '../../dataset/constant/Common'

export class ComputeParagraphStartEndElement {
  /**
   * 计算每行的数据
   */
  public render(payload: any): any {
    console.log(444, payload)
    let { cursorRecordData, selectionELidArr, elementList } = payload,
      index_01: number = -1,
      index_02: number = -1,
      paragraphStartEndElementArr: IElement[] = [],
      paragraphStartIndex: number = -1,
      paragraphEndIndex: number = -1

    if (!!selectionELidArr && !!selectionELidArr.length) {
      let i_01 = elementList.findIndex((element: IElement) => element.id === selectionELidArr[0]),
        i_02 = elementList.findIndex((element: IElement) => element.id === selectionELidArr[selectionELidArr.length - 1])
      if (i_01 > i_02) {
        index_01 = i_02
        index_02 = i_01
      } else {
        index_01 = i_01
        index_02 = i_02
      }
    } else {
      let targetElment: IElement | null = null,
        prevEl: IElement = cursorRecordData?.prevEl,
        nxetEl: IElement = cursorRecordData?.nxetEl
      if (!!Object.keys(prevEl).length && !!prevEl.value && prevEl.value != WRAP) {
        targetElment = prevEl
      } else {
        if (!!Object.keys(nxetEl).length && !!nxetEl.value && nxetEl.value != WRAP) {
          targetElment = nxetEl
        }
      }
      if (!!targetElment) {
        let i: number = elementList.findIndex((element: IElement) => element.id === targetElment.id)
        index_01 = index_02 = i
      }
    }

    console.log(elementList[index_01], elementList[index_02])

    //  查找触发当前段落最开始和结束的元素
    for (let i = index_01 - 1; i >= 0; i--) {
      if (i == 0) {
        paragraphStartEndElementArr[0] = elementList[i]
        paragraphStartIndex = i
      } else if (elementList[i].value === WRAP || elementList[i].hasOwnProperty('tempIndex')) {
        paragraphStartEndElementArr[0] = elementList[i + 1]
        paragraphStartIndex = i + 1
        break
      }
    }
    for (let i = index_02 + 1; i < elementList.length; i++) {
      if (elementList[i].value === WRAP || elementList[i].hasOwnProperty('tempIndex')) {
        paragraphStartEndElementArr[1] = elementList[i - 1]
        paragraphEndIndex = i - 1
        break
      }
    }
    console.log(paragraphStartEndElementArr, paragraphStartIndex, paragraphEndIndex)

    return {
      paragraphStartEndElementArr,
      paragraphStartIndex,
      paragraphEndIndex,
    }
  }
}
