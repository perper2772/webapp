/*
 * @Author: actor
 * @Date: 2024-12-16 16:25:38
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-06-26 17:31:38
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\event\KeyboardTabArrow.ts
 * @Description: Tab 和 方向 键操作处理
 */
import { CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { EditorMode } from '../../dataset/enum/Editor'
import { ElementType } from '../../dataset/enum/ElementType'
import { EventType } from '../../dataset/enum/EventType'
import { ICursorRecordData } from '../../interface/IEditor'
import { IElementList, IElement } from '../../interface/IElementList'
import Editor from '../Editor'
// 按键监听
export class KeyboardTabArrow {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  public render(eventType: any) {
    let cursorRecordData: ICursorRecordData = JSON.parse(JSON.stringify(this.editor.getCursorRecordData())),
      mode: string = this.editor.getEditorOption().mode!

    if (mode == EditorMode.DESIGN || mode == EditorMode.EDIT || mode == EditorMode.FORM) {
      // 操作tab，和不同方向键键盘不同的处理
      switch (eventType) {
        case EventType.ARROW_UP:
        case EventType.ARROW_DOWN:
          this.eventArrowUpOrDown({ cursorRecordData, mode, eventType })
          break
        case EventType.ARROW_LEFT:
        case EventType.ARROW_RIGHT:
          this.eventArrowleftOrRight({ cursorRecordData, mode, eventType })
          break
        case EventType.TAB:
          this.eventTab({ cursorRecordData, mode, eventType })
          break
      }
    }
  }

  //
  public findControlElement(payload: any) {
    let { cursorRecordData, elementArr, diffNum, r, d, id, trLen, tdLen } = payload,
      { tableId, rowIndex, colIndex, nxetEl, prevEl } = cursorRecordData,
      zone: string = this.editor.getEditorZone(),
      elementList: IElementList = this.editor.getElementList(),
      elementListArr: any = elementList[zone],
      pointEl: IElement = nxetEl,
      pointElObj: any = {}

    const targetEl: IElement | undefined = !!prevEl ? prevEl : nxetEl
    const targetElId: string = !!tableId ? tableId : targetEl?.id
    const targetElIndex: number = elementArr?.elementList?.findIndex((item: IElement) => item.id === targetElId)
    // diffNum<0 向前⬅;   diffNum>0 向后➡
    const isBackward: boolean = diffNum < 0

    // 循环元素
    let elListLen: number = elementArr?.elementList?.length
    elLoop: for (let j: number = targetElIndex; isBackward ? j >= 0 : j < elListLen; isBackward ? j-- : j++) {
      const item: IElement = elementArr?.elementList[j]
      if (!item || !item?.id) continue

      // 处理表格元素
      if (item.type === ElementType.TABLE) {
        let trLen: number = item?.trArr?.length

        for (let r: number = rowIndex; isBackward ? r >= 0 : r < trLen; isBackward ? r-- : r++) {
          let tr: any = item?.trArr?.[r]
          let tdLen: number = tr?.length
          let dStartIndex: number = r != rowIndex ? (isBackward ? tdLen - 1 : 0) : colIndex

          for (let d: number = dStartIndex; isBackward ? d >= 0 : d < tdLen; isBackward ? d-- : d++) {
            let td: any = tr[d]
            const result: any = this.findControlElement({ ...payload, elementArr: td, r, d, trLen, tdLen, id: item?.id })
            if (result.found) {
              pointElObj = result.pointElObj
              break elLoop // 终止所有循环
            }
          }
        }
        continue
      } else {
        let isControl: boolean = !!item?.controlId! || !!item?.controlType!,
          isValsStartMark: boolean =
            item?.value == CONTROL_SYMBOL.CONTROL_TYPE_1[0] || item?.value == CONTROL_SYMBOL.CONTROL_TYPE_2[0],
          isDiffControlId = item?.controlId! != targetEl?.controlId!,
          // targetElIndex: number = elementArr?.elementList.findIndex((item: IElement) => item?.id === targetEl?.id),
          isFindControl: boolean = isControl && isDiffControlId && isValsStartMark

        // console.log(555, r, d, id,  trLen, tdLen )
        // targetElIndex 大于等于0，说当前的元素在当前所有元素中间
        // 向前⬅ 找的控件元素如果也在其中， 索引位置一定比当前元素的索引位置小
        // 向后➡ 找的控件元素如果也在其中， 索引位置一定比当前元素的索引位置大
        // if(targetElIndex>=0){
        //   let itemElIndex: number = elementArr?.elementList.findIndex((obj: IElement) => item?.id === obj?.id)
        //   if(isFindControl && isBackward &&  ){

        //   }

        // }

        // 向前⬅ 找的是当前元素前面最近的一个控件的开始元素位置
        // 向后➡ 找的是当前元素后面最近的一个控件的开始元素位置
        if (isFindControl) {
          pointElObj = {
            prevEl: item,
            nxetEl: elementArr?.elementList[j + 1],
            tableId: !!id ? id : null,
            rowIndex: !!r ? r : 0,
            colIndex: !!d ? d : 0,
          }
          return { found: true, pointElObj } // 立即返回结果
        }
      }
    }

    return { found: false, pointElObj }
  }

  // 查找当前控件元素的前一个控件或者后一个控件
  public findElement(payload: any) {
    let { cursorRecordData, elementArr, diffNum } = payload,
      { tableId, rowIndex, colIndex, nxetEl } = cursorRecordData,
      zone: string = this.editor.getEditorZone(),
      elementList: IElementList = this.editor.getElementList(),
      elementListArr: any = elementList[zone],
      pointEl: IElement = nxetEl,
      pointElObj: any = {}

    // 循环元素
    elLoop: for (let j: number = 0; j < elementArr?.elementList?.length; j++) {
      const item: IElement = elementArr?.elementList[j]
      if (!item) continue

      // 处理表格元素
      if (item.type === ElementType.TABLE && item.id === tableId) {
        for (const tr of item.trArr) {
          for (const td of tr) {
            const result: any = this.findElement({ ...payload, elementArr: td })
            if (result.found) {
              pointElObj = result.pointElObj
              break elLoop // 终止所有循环
            }
          }
        }
        continue
      } else {
        if (item?.id === pointEl?.id) {
          pointElObj = {
            prevEl: diffNum < 0 ? elementArr?.elementList[j - 2] : item,
            nxetEl: diffNum < 0 ? elementArr?.elementList[j - 1] : elementArr?.elementList[j + 1],
          }

          // 是不是表格里面的元素
          if (!!tableId && !pointElObj.nxetEl && !pointEl?.prevEl) {
            // 查找当前的表格元素并保留元素和当前表格的索引位置
            let tableElement: any = {},
              tableElementIndex: number = 0
            for (let i: number = 0; i < elementListArr?.elementList?.length; i++) {
              let item: IElement = elementListArr?.elementList?.[i]
              if (item?.id === tableId) {
                tableElement = item
                tableElementIndex = i
              }
            }

            // 表格的总行数和总列数
            let rowNumber: number = tableElement?.trArr?.length - 1,
              colNumber: number = tableElement?.cols?.length - 1

            // 向前⬅
            if (diffNum < 0) {
              if (rowIndex == 0 && colIndex == 0) {
                pointElObj = {
                  prevEl: elementListArr?.elementList?.[tableElementIndex - 2],
                  nxetEl: elementListArr?.elementList?.[tableElementIndex - 1],
                  tableId: null,
                  rowIndex: 0,
                  colIndex: 0,
                }
              } else {
                // 区分在不在每一行的第一个单元格， 如果在就要找上一行最后一个单元格的元素
                let trIndex: number = rowIndex > 0 && colIndex === 0 ? rowIndex - 1 : rowIndex,
                  tdIndex: number = rowIndex > 0 && colIndex === 0 ? colNumber : colIndex,
                  curTdElmentList: IElement[] = tableElement?.trArr?.[trIndex]?.[tdIndex]?.elementList

                // 如果在当前td中第一个元素，并且当前的列数不等于0，则需要到上一个td中
                if (nxetEl?.id == curTdElmentList?.[0].id && tdIndex != 0) {
                  tdIndex--
                  curTdElmentList = tableElement?.trArr?.[trIndex]?.[tdIndex]?.elementList
                }

                pointElObj = {
                  prevEl: curTdElmentList?.[curTdElmentList?.length - 2],
                  nxetEl: curTdElmentList?.[curTdElmentList?.length - 1],
                  tableId,
                  rowIndex: trIndex,
                  colIndex: tdIndex,
                }
              }
            } else {
              // 向后➡
              if (rowIndex == rowNumber && colIndex == colNumber) {
                pointElObj = {
                  prevEl: elementListArr?.elementList?.[tableElementIndex],
                  nxetEl: elementListArr?.elementList?.[tableElementIndex + 1],
                  tableId: null,
                  rowIndex: 0,
                  colIndex: 0,
                }
              } else {
                // 区分在不在每一行的最后一个单元格， 如果在就要找下一行第一个单元格的元素
                let trIndex: number = colIndex === colNumber ? rowIndex + 1 : rowIndex,
                  tdIndex: number = colIndex === colNumber ? 0 : colIndex,
                  curTdElmentList: IElement[] = tableElement?.trArr?.[trIndex]?.[tdIndex]?.elementList

                // 如果在当前td中最后一个元素，并且当前的列数不等于总列数，则需要到下一个td中
                if (nxetEl?.id == curTdElmentList[curTdElmentList?.length - 1]?.id && tdIndex != colNumber) {
                  tdIndex++
                  curTdElmentList = tableElement?.trArr?.[trIndex]?.[tdIndex]?.elementList
                }
                pointElObj = {
                  prevEl: null,
                  nxetEl: curTdElmentList?.[0],
                  tableId,
                  rowIndex: trIndex,
                  colIndex: tdIndex,
                }
              }
            }
          } else if (pointElObj?.prevEl?.type === ElementType.TABLE || pointElObj?.nxetEl?.type === ElementType.TABLE) {
            // 获取相邻的表格元素（优先取下一个元素）
            const tableElement: IElement | undefined =
              pointElObj?.nxetEl?.type === ElementType.TABLE ? pointElObj.nxetEl : pointElObj?.prevEl

            // 保存当前表格ID（如果存在）
            if (tableElement?.id) pointElObj.tableId = tableElement.id

            // 根据diffNum方向处理表格导航
            // diffNum<0 向前⬅;   diffNum>0 向后➡
            const isBackward: boolean = diffNum < 0
            const { trArr } = tableElement || {}

            // 对当前找到的元素进行保存
            if (trArr?.length) {
              const lastRowIndex: number = trArr.length - 1,
                lastColIndex: number = trArr[lastRowIndex]?.length - 1,
                targetRow: number = isBackward ? lastRowIndex : 0,
                targetCol: number = isBackward ? lastColIndex : 0,
                targetCell: any = trArr[targetRow]?.[targetCol],
                elementList: any = targetCell?.elementList

              pointElObj = {
                ...pointElObj,
                prevEl: isBackward ? elementList?.[elementList.length - 2] : null,
                nxetEl: isBackward ? elementList?.[elementList.length - 1] : elementList?.[0],
                rowIndex: targetRow,
                colIndex: targetCol,
              }
            }
          }
          return { found: true, pointElObj } // 立即返回结果
        }
      }
    }

    return { found: false, pointElObj }
  }

  // 查找当前需要找的行元素
  public findRowList(payload: any): any {
    let { cursorRecordData, elementArr, cloneElementArr, diffNum } = payload,
      { tableId, rowIndex, colIndex, nxetEl, prevEl, dataSetCurrent } = cursorRecordData,
      curRow: any = {}

    // 循环行
    rowLoop: for (let j: number = 0; j < elementArr?.rowList?.length; j++) {
      const elementList: IElement[] = elementArr.rowList[j]?.elementList
      if (!elementList) continue

      // 循环元素
      for (const item of elementList) {
        if (!item || !item?.id) continue

        // 处理表格元素
        if (item.type === ElementType.TABLE && item.id === tableId) {
          for (let trIndex: number = 0; trIndex < item?.trArr?.length; trIndex++) {
            let tr: any = item?.trArr?.[trIndex]
            for (const td of tr) {
              const result: any = this.findRowList({ ...payload, elementArr: td })
              if (result.found) {
                curRow = result.curRow
                break rowLoop // 终止所有循环
              }
            }
          }
          continue
        }

        // 哪一个作为当前的元素来比较
        let curDataEl: IElement = dataSetCurrent?.elementList?.length == 1 ? nxetEl : prevEl

        // 处理元素
        if ((!item?.type || item?.type !== ElementType.TABLE) && item?.id === curDataEl?.id) {
          let isFirstRow: boolean = j === 0 && diffNum < 0 && !!tableId,
            isLastRow: boolean = j === elementArr?.rowList?.length - 1 && diffNum > 0 && !!tableId,
            tableIndex: number = 0,
            tableElement: any = {}

          for (let rI: number = 0; rI < cloneElementArr?.rowList?.length; rI++) {
            let itemRow: IElement[] = cloneElementArr?.rowList?.[rI]?.elementList
            if (itemRow?.[0]?.id === tableId) {
              tableIndex = rI
              tableElement = itemRow?.[0]
            }
          }
          tableIndex += diffNum

          // 向上查找(diffNum<0) ： j == 0,
          //      1、并且表格的id存在， 则表示满足当前条件的时td中的第一行，此时需要找上一个td中的最后一行， 如果表格的rowIndex也是0， 则需要找当前整个表格上一行的数据,
          //      2、如果表格的id不存在，表示已经是第一行了

          // 向下查找(diffNum>0) ： j+1 == elementArr?.rowList.length
          //       1、表格的id存在， 则表示满足当前条件的时td中的最后一行，此时需要找下一个td中的第一行， 如果表格的rowIndex是表格行的总数， 则需要找当前整个表格下一行的数据,
          //       2、如果表格的id不存在，表示已经是最后一行了
          if (isFirstRow || isLastRow) {
            let tdElementList: any = tableElement?.trArr?.[rowIndex + diffNum]?.[colIndex],
              r: number = isFirstRow ? tdElementList?.rowList?.length - 1 : 0
            curRow = !!tdElementList ? tdElementList?.rowList?.[r] : cloneElementArr?.rowList?.[tableIndex]
          } else {
            // 默认情况处理
            curRow = elementArr.rowList[j + diffNum]
          }
          return { found: true, curRow } // 立即返回结果
        }
      }
    }

    return { found: false, curRow }
  }

  // 查找当前行是不是在表格内，在则返回表格的id和所在的行和列的索引
  public findElementLoc(payload: any): any {
    let { elementArr, rowList, tableId = null, rowIndex = 0, colIndex = 0 } = payload

    loop: for (let row of elementArr?.rowList) {
      let curRowList: IElement[] = row?.elementList
      if (!curRowList || !curRowList[0]?.id) continue

      if (curRowList[0]?.type === ElementType.TABLE) {
        for (let trIndex: number = 0; trIndex < curRowList[0]?.trArr?.length; trIndex++) {
          let tr: any = curRowList[0]?.trArr?.[trIndex]

          for (let tdIndex: number = 0; tdIndex < tr.length; tdIndex++) {
            let td: any = tr?.[tdIndex],
              elIndex: number = td?.elementList?.findIndex((obj: IElement) => obj?.id === rowList?.[0]?.id)

            // 如果查找的行在当前的td存在， 则保留当前的表格id，行和列的索引
            if (elIndex >= 0) {
              tableId = curRowList[0]?.id
              rowIndex = trIndex
              colIndex = tdIndex
            }

            let result: any = this.findElementLoc({ rowList, elementArr: td, tableId, rowIndex, colIndex })
            if (result.found) {
              break loop // 终止所有循环
            }
          }
        }
        continue
      } else {
        if (curRowList?.[0]?.id === rowList?.[0]?.id) {
          return { found: true, tableId, rowIndex, colIndex }
        }
      }
    }
    return { found: false, tableId, rowIndex, colIndex }
  }

  // tab 键触发
  public eventTab(payload: any) {
    let { cursorRecordData, eventType } = payload,
      zone: string = this.editor.getEditorZone(),
      elementList: IElementList = this.editor.getElementList(),
      elementArr: any = elementList[zone],
      pointElObj: any = this.findControlElement({
        cursorRecordData,
        elementArr,
        diffNum: 1,
        cloneElementArr: JSON.parse(JSON.stringify(elementArr)),
      }).pointElObj

    // console.log(22222, pointElObj)
    cursorRecordData = {
      ...cursorRecordData,
      ...pointElObj,
    }

    // 设置鼠标当前信息以及计算鼠标位置
    this.editor.setCursorRecordData(cursorRecordData)
    this.editor.getCursor().getCursorPosition({ evtType: eventType })
  }

  // 左右键盘触发
  public eventArrowleftOrRight(payload: any) {
    let { cursorRecordData, mode, eventType } = payload,
      { currentElement, prevEl, nxetEl } = cursorRecordData,
      isControl: boolean = !!currentElement?.controlId! || !!currentElement?.controlType!,
      zone: string = this.editor.getEditorZone(),
      elementList: IElementList = this.editor.getElementList(),
      elementArr: any = elementList[zone],
      diffNum: number = eventType == EventType.ARROW_LEFT ? -1 : 1,
      isControlSymbol: boolean =
        (diffNum < 0 &&
          (prevEl?.value === CONTROL_SYMBOL.CONTROL_TYPE_1[0] || prevEl?.value === CONTROL_SYMBOL.CONTROL_TYPE_2[0])) ||
        (diffNum > 0 &&
          (nxetEl?.value === CONTROL_SYMBOL.CONTROL_TYPE_1[1] || nxetEl?.value === CONTROL_SYMBOL.CONTROL_TYPE_2[1]))

    if (!!isControl && mode === EditorMode.FORM && isControlSymbol) {
      let pointElObj: any = this.findControlElement({
        cursorRecordData,
        elementArr,
        diffNum,
        cloneElementArr: JSON.parse(JSON.stringify(elementArr)),
      }).pointElObj
      cursorRecordData = {
        ...cursorRecordData,
        ...pointElObj,
      }
      // 设置鼠标当前信息以及计算鼠标位置
      this.editor.setCursorRecordData(cursorRecordData)
      this.editor.getCursor().getCursorPosition({ evtType: eventType })
      // this.findElement({ cursorRecordData })
    } else if (
      mode === EditorMode.EDIT ||
      mode === EditorMode.DESIGN ||
      (!!isControl && mode === EditorMode.FORM && !isControlSymbol)
    ) {
      let pointElObj: any = this.findElement({
        cursorRecordData,
        elementArr,
        diffNum,
        cloneElementArr: JSON.parse(JSON.stringify(elementArr)),
      }).pointElObj

      cursorRecordData = {
        ...cursorRecordData,
        ...pointElObj,
      }

      // 设置鼠标当前信息以及计算鼠标位置
      this.editor.setCursorRecordData(cursorRecordData)
      this.editor.getCursor().getCursorPosition({ evtType: eventType })
    }
  }

  // 上下键盘触发
  public eventArrowUpOrDown(payload: any) {
    // 初始化数据
    let { mode, eventType } = payload,
      cursorRecordData: ICursorRecordData = this.editor.getCursorRecordData(),
      curElmentIndex: number = 0,
      curRowElementList: IElement[] = cursorRecordData?.dataSetCurrent?.elementList,
      currentElement: IElement = cursorRecordData?.currentElement!,
      isControl: boolean = !!currentElement.controlId! || !!currentElement.controlType!,
      zone: string = this.editor.getEditorZone(),
      elementList: IElementList = this.editor.getElementList(),
      elementArr: any = elementList[zone]

    if (!!isControl && mode === EditorMode.FORM) {
      let pointElObj: any = this.findControlElement({
        cursorRecordData,
        elementArr,
        diffNum: eventType == EventType.ARROW_UP ? -1 : 1,
        cloneElementArr: JSON.parse(JSON.stringify(elementArr)),
      }).pointElObj
      cursorRecordData = {
        ...cursorRecordData,
        ...pointElObj,
      }
      // 设置鼠标当前信息以及计算鼠标位置
      this.editor.setCursorRecordData(cursorRecordData)
      this.editor.getCursor().getCursorPosition({ evtType: eventType })
    } else if (mode === EditorMode.EDIT || mode === EditorMode.DESIGN) {
      // 查找需要的行元素(向上则是向上找上一行，向下则是向下找下一行)
      let diffNum: number = eventType == EventType.ARROW_UP ? -1 : 1,
        fRowList: any = this.findRowList({
          cursorRecordData,
          elementArr,
          cloneElementArr: JSON.parse(JSON.stringify(elementArr)),
          diffNum,
        }),
        findRowElementList: any = fRowList?.curRow?.elementList,
        len: number = findRowElementList?.length,
        prevEl: IElement = {},
        nxetEl: IElement = {},
        tableId: string | null = null,
        rowIndex: number = 0,
        colIndex: number = 0

      // 如果查找的当前行不存在 或者 当前行的元素为多文书的分割标识， 则不再继续执行
      if (!findRowElementList || (findRowElementList?.length == 1 && !findRowElementList[0]?.id)) return

      //查找当前元素在当前行的索引位置
      curElmentIndex = curRowElementList.findIndex((item: IElement) => item?.id === currentElement?.id)
      curElmentIndex = curElmentIndex >= 0 ? curElmentIndex : 0

      // 查找当前行是不是在表格内， 如果是则需要记录当前表格的id，以及当前行在表格的行和列的索引
      if (findRowElementList[0]?.type != ElementType.TABLE) {
        let fELoc: any = this.findElementLoc({ elementArr, rowList: findRowElementList })
        tableId = fELoc.tableId
        rowIndex = fELoc.rowIndex
        colIndex = fELoc.colIndex
      }

      // 查找出鼠标前后的元素
      if (len) {
        if (len > 1) {
          prevEl = findRowElementList[curElmentIndex]
          nxetEl = findRowElementList[curElmentIndex + 1]
          if (!prevEl || !nxetEl) {
            prevEl = findRowElementList[len - 2]
            nxetEl = findRowElementList[len - 1]
          }
        } else {
          // 如果当前行种元素只有一个, 如：分割线，图片， 表格等
          if (findRowElementList[0]?.type === ElementType.TABLE) {
            // 在表格内， 根据鼠标x的位置，找到在第几列
            let table: any = findRowElementList[0],
              cols: number[] = table.cols,
              marginLeft: number = this.editor.getSize().getScaleEditorOption()?.currentPaper?.margin?.marginLeft!,
              x: number = cursorRecordData?.x! - marginLeft,
              offsetX: number = 0,
              trArr: any = table.trArr

            // 保存当前的行索引以及表格id
            rowIndex = diffNum < 0 ? trArr.length - 1 : 0
            tableId = table?.id

            // 找到在第几列，并保存列的索引
            for (let c: number = 0; c < cols?.length; c++) {
              offsetX += cols[c]
              if (offsetX > x || c == cols?.length - 1) {
                colIndex = c
                break
              }
            }

            let curElementList: IElement[] = trArr[rowIndex][colIndex].elementList
            // prevEl = diffNum < 0 ? curElementList[curElementList?.length - 2] : {}
            // nxetEl = curElementList[diffNum < 0 ? curElementList?.length - 1 : 0]
            prevEl = curElementList[diffNum < 0 ? curElementList?.length - 2 : 0]
            nxetEl = curElementList[diffNum < 0 ? curElementList?.length - 1 : 1]
          } else {
            let el: IElement = findRowElementList[0],
              elIndex: number = elementArr?.elementList?.findIndex((item: IElement) => item?.id === el?.id)
            prevEl = elementArr?.elementList[elIndex - 1]
            nxetEl = el
          }
        }

        // 鼠标位置相关信息
        cursorRecordData = {
          ...cursorRecordData,
          prevEl,
          nxetEl,
          tableId,
          colIndex,
          rowIndex,
        }

        // 设置鼠标当前信息以及计算鼠标位置
        this.editor.setCursorRecordData(cursorRecordData)
        this.editor.getCursor().getCursorPosition({ evtType: eventType })
      }
    }
  }
}
