/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-05-29 14:02:05
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\cursor\Cursor.ts
 * @Description: 计算相关的位置以及配置变化
 */
import Editor from '../Editor'
import { CanvasEvent } from '../event/CanvasEvent'
import { Size } from '../frame/Size'
import { Position } from '../position/Position'
import { IElement, IElementList, IRowList, ICursorElement } from '../../interface/IElementList'
import { IEditorOption, ICursorRecordData } from '../../interface/IEditor'
import { ICurrentPaper } from '../../interface/IPaperConfig'
import { IPosition } from '../../interface/IPosition'
import { EditorZone } from '../../dataset/enum/Editor'
import { debounceFn, excludeAttrFn } from '../../utils/index'
import { EventType, EditType } from '../../dataset/enum/EventType'
import { ElementType } from '../../dataset/enum/ElementType'
import { WRAP, CONTROL_TYPE, CONTROL_SYMBOL } from '../../dataset/constant/Common'

export class Cursor {
  private editor: Editor
  private canvasEvent: CanvasEvent
  private elementList: IElementList
  private size: Size

  constructor(editor: Editor, canvasEvent: CanvasEvent) {
    ;(this.editor = editor),
      (this.elementList = this.editor.getElementList()),
      (this.size = editor.getSize()),
      (this.canvasEvent = canvasEvent)
  }

  /**
   * 获取动态表格触发当前行的json数据
   * */
  public getTableRowJson(payload: any): any {
    let { cursorData } = payload,
      zone: string = this.editor.getEditorZone(),
      elementList: IElement[] = this.elementList[zone]!.elementList!,
      curTableElemnt: any = elementList.filter((item: IElement) => item.id == cursorData.tableId), // 当前触发的表格
      curTrElement: any = curTableElemnt[0]?.trArr[cursorData.rowIndex!], // 当前触发的tr
      columns: string = cursorData.tableConfigAttr.columns, //动态表格每列渲染的字段
      initialData: any =
        Number(cursorData.temlIndex!) >= 0 ? this.editor.getInitialData()[cursorData.temlIndex!] : this.editor.getInitialData(), // 当前的数据（包含初始化元素和json）
      startRowIndex: number = cursorData.tableConfigAttr.tableStartLoadingRowIndex - 1, //  动态表格开始加载的位置
      curTrJson: any = {} // 初始化当前行需要设置的数据

    // 必须触发从开始动态加载的行开始以以后的表格行
    if (Number(cursorData?.rowIndex!) > startRowIndex) {
      let curhandleTrJson: any = initialData.json[cursorData.tableConfigAttr?.code][Number(cursorData?.rowIndex!) - startRowIndex]

      if (!!curhandleTrJson) {
        curTrJson = JSON.parse(JSON.stringify(curhandleTrJson))

        for (let colI: number = 0; colI < curTrElement.length; colI++) {
          if (!!columns[colI] && curTrJson.hasOwnProperty(columns[colI])) {
            let tdElement = curTrElement[colI].elementList,
              tdValue: string = ''

            for (let j: number = 0; j < tdElement.length; j++) {
              let obj: IElement = tdElement[j]
              if (!!obj && !!obj.value && !(j + 1 == tdElement.length && obj.value == WRAP)) {
                tdValue += obj.value
              }
            }

            curTrJson[columns[colI]] = tdValue
          }
        }
      }
    }
    return curTrJson
  }
  /**
   * 获取坐标所在的元素的位置
   *
   * @param x 鼠标触发X轴的位置
   * @param y 鼠标触发Y轴的位置
   * @param evtType 通过什么事件类型来定位光标位置的， 不传就默认鼠标移动事件，不会精准定位到某个元素
   */
  public getCursorPosition(payload: any) {
    // 初始化数据
    let { x = 0, y = 0, evtType } = payload,
      zone: string = this.editor.getEditorZone(),
      innerWidth: number = this.size.getInnerWidth(),
      { currentPaper, defaultFontlineHeight, defaultFontlineSpace, pageGap } = this.size.getScaleEditorOption(),
      { offsetX, minTopBottomMargin, headerHeight, bodyHeight } = this.editor.getPosition().startPosition(),
      pageHeight: number = this.size.getHeight(),
      rowList: IRowList[] = this.elementList[zone]!.rowList!,
      pageNo: number = this.editor.getPageNo(),
      pageNumber: number = 0,
      diffNum: number = defaultFontlineHeight! / 2, // 光标触发位置在两行之间，通过差值判断在哪一行，和那行差值越小，决定在哪一行
      cursorPosStartX: number = offsetX, // 光标开始计算的X轴起点位置， 默认为最左侧
      cursorPosStartY: number = headerHeight + minTopBottomMargin, // 光标开始计算的Y轴起点位置， 默认为正文的起点
      pageData: IElement[] = [], //点击的本页数据
      dataSetCurrent: IRowList = {}, //点击的本行数据
      curRowList: IRowList[] = rowList, // 当前触发同级别所有的行（如果是表格，则是整个td中的行数据）
      zoneWidth: number = innerWidth, //默认正文宽度度，如是表格在下方改变
      headerZoneSize: number = minTopBottomMargin + headerHeight, // 判断光标在不在页眉的区间
      footerZoneSize: number = headerZoneSize + bodyHeight, // 判断光标在不在页脚的区间
      { scale } = this.editor.getSize().getScaleEditorOption(),
      cursorData: ICursorRecordData = JSON.parse(JSON.stringify(this.mousePosition({ x, y, page: pageNo, evtType })))
    // 判断是再页眉还是页脚
    if (zone == EditorZone.HEADER) {
      cursorPosStartY = minTopBottomMargin
    }
    if (zone == EditorZone.FOOTER) {
      cursorPosStartY = headerHeight + minTopBottomMargin + bodyHeight
    }

    // 存放光标的位置
    let curLoc: any = {
      y: cursorPosStartY, // 光标Y轴的位置
      x: cursorPosStartX, // 光标X轴的位置
      h: 20, // 光标的高度
      zone,
    }

    if (!!evtType) {
      // 初始化临时存放鼠标前后的元素
      let curlocElData: any = {}
      /**
       *  鼠标按下, 点击，双击等根据具体元素定位光标
       */
      if (
        evtType == EventType.MOUSE_DOWN ||
        evtType == EventType.CLICK ||
        evtType == EventType.DB_CLICK ||
        evtType == EventType.CONTEXTMENU
      ) {
        //获取点击的本页数据
        /*   for (let rowI: number = 0; rowI < rowList.length; rowI++) {
            let element: IRowList = rowList[rowI]
            // 页眉页脚保存的页数设置为当前点击的页数
            if (zone == EditorZone.HEADER || zone == EditorZone.FOOTER) {
              element.renderCoordinate.startPage = pageNo
              element.renderCoordinate.endPage = pageNo
            }
            if (
              (element.renderCoordinate.startPage == pageNo && element.height !== 0) ||
              (element.renderCoordinate.endPage >= pageNo && element.renderCoordinate.startPage < pageNo && element.height !== 0)
            ) {
              pageData.push({
                ...element,
                rowI,
              })
            } else if (element.renderCoordinate.startPage > pageNo) {
              break
            }
          }
  
          //获取点击的行数据
          if (pageData.length == 1) {
            dataSetCurrent = pageData[0]
            cursorData = {}
          } else if (
            pageData[pageData.length - 1].renderCoordinate.endPage == pageNo &&
            pageData[pageData.length - 1].renderCoordinate.endY < y
          ) {
            // 判断点击的是不是最后一行或者  空白区域
            dataSetCurrent = pageData[pageData.length - 1]
          } else {
            for (const element of pageData) {
              if (
                (element.renderCoordinate.startPage == pageNo && element.renderCoordinate.endY >= y) ||
                (element.renderCoordinate.endPage == pageNo && element.renderCoordinate.endY >= y) ||
                element.renderCoordinate.endPage > pageNo
              ) {
                dataSetCurrent = element
                cursorData = {}
                break
              }
            }
          }
  
          // 判断是否在表格内
          if (dataSetCurrent.elementList![0].type == ElementType.TABLE) {
            // 筛选表格内容
            let tableElement = dataSetCurrent.elementList![0]
  
            //第几行
            let indexY = tableElement.DrawHeight.findIndex(
              (item: any) => (item.currentPage + 1 == pageNo && item.renderHeight >= y) || item.currentPage + 1 > pageNo
            )
  
            //第几列
            let indexX = cursorPosStartX
            for (const key in tableElement.cols) {
              indexX += tableElement.cols[key]
              if (indexX > x) {
                indexX = Number(key)
                break
              }
            }
            // 如果不存在，直接返回
            if (!tableElement.trArr[indexY][indexX]) return
  
            //筛选合并单元格 merged 点击位置已被合并，merged为合并单元格显示数据行列索引
            if (tableElement.trArr[indexY][indexX].merged) {
              let adc = tableElement.trArr[indexY][indexX].merged.split(',')
              indexY = adc[0]
              indexX = adc[1]
            }
  
            let length = tableElement.trArr[indexY][indexX].rowList.length
  
            curRowList = tableElement.trArr[indexY][indexX].rowList
            //判断是否点击了单元格空白区域
            if (
              tableElement.trArr[indexY][indexX].rowList[length - 1].renderCoordinate.startPage < pageNo ||
              (tableElement.trArr[indexY][indexX].rowList[length - 1].renderCoordinate.startPage == pageNo &&
                tableElement.trArr[indexY][indexX].rowList[length - 1].renderCoordinate.endY < y)
            ) {
              dataSetCurrent = {
                ...tableElement.trArr[indexY][indexX].rowList[length - 1],
                rowI: length - 1,
              }
            } else {
              for (let tdRowI: number = 0; tdRowI < tableElement.trArr[indexY][indexX].rowList.length; tdRowI++) {
                let tdElement: IRowList = tableElement.trArr[indexY][indexX].rowList[tdRowI]
                if (
                  (tdElement.renderCoordinate.startPage == pageNo && tdElement.renderCoordinate.endY >= y) ||
                  (tdElement.renderCoordinate.endPage == pageNo && tdElement.renderCoordinate.endY >= y) ||
                  tdElement.renderCoordinate.endPage > pageNo
                ) {
                  dataSetCurrent = {
                    ...tdElement,
                    rowI: tdRowI,
                  }
                  break
                }
              }
            }
  
            // 存放当前光标触发的相关信息
            cursorData = {
              tableId: tableElement.id,
              colIndex: indexX,
              rowIndex: indexY,
            }
  
            // 计算触发在表格内X轴的光标起点的位置（那一个td）
            for (let c: number = 0; c < indexX; c++) {
              cursorPosStartX += tableElement.cols[c]
            }
          }
  
          // 鼠标按下的位置的情况：
          //    X轴分为四种情况：
          //       1、鼠标按下X轴的位置小于左侧的边界(默认的时候即为最左侧)
          //       2、鼠标按下X轴的位置介于绘制数据宽度的范围内
          //       3、鼠标按下X轴的位置大于绘制数据宽度，即:左侧边界值+绘制数据的宽度（右侧边界）
          //       4、鼠标按下X轴的位置大于了当地绘制数据的总宽度(数据未占满一行)，但小于整个纸张绘制的宽度
          //    Y轴分为三种情况
          //       1、当前页的第一行
          //       2、当前页的最后一行
          //       3、处于当前页的中间某一行
          // 注意：
          //    需要根据鼠标按下的位置情况，在根据以上X，Y轴不同的情况，定位找鼠标光标前后的元素
          if (x > cursorPosStartX + innerWidth || x >= cursorPosStartX + dataSetCurrent.width!) {
            // x轴情况3 和 X轴情况4
            cursorPosStartX += dataSetCurrent.width!
            let len: number = dataSetCurrent.elementList!.length,
              curPrevEl: IElement = dataSetCurrent.elementList![len - 1],
              curNextEl: IElement = {}
            // 判断当前行结束是不是换行符号,如果是换行符，位置向前移一个位置（以换行符换行的，而不是内容达到宽度换行的）
            if (!!curPrevEl && len > 1 && curPrevEl.value === WRAP) {
              curPrevEl = dataSetCurrent.elementList![len - 2]
              curNextEl = dataSetCurrent.elementList![len - 1]
            } else {
              // 判断存在下一行不
              if (curRowList.length - 1 > dataSetCurrent.rowI!) {
                curNextEl = curRowList[dataSetCurrent.rowI! + 1].elementList![0]
              }
            }
            // 临时保存鼠标前后的元素
            curlocElData = {
              prevEl: !!curPrevEl && Object.keys(curPrevEl).length > 0 && !!curPrevEl.id ? curPrevEl : {},
              nxetEl: !!curNextEl && Object.keys(curNextEl).length > 0 && !!curNextEl.id ? curNextEl : {},
            }
          } else if (x > cursorPosStartX && x <= cursorPosStartX + innerWidth) {
            // x轴情况2
            for (let j: number = 0; j < dataSetCurrent.elementList!.length; j++) {
              let itemEl: IElement = dataSetCurrent.elementList![j],
                itemElWidth: number = itemEl!.metrics?.width!
              // 计算光标的位置
              cursorPosStartX += itemElWidth
              if (x <= cursorPosStartX) {
                if (cursorPosStartX - x > itemElWidth / 2) {
                  cursorPosStartX -= itemElWidth
                  let itemPrevEl: IElement = dataSetCurrent.elementList![j - 1]
                  // 判断上一个元素存不存在
                  if (!itemPrevEl || Object.keys(itemPrevEl).length == 0) {
                    // 判断存在上一行不
                    if (dataSetCurrent.rowI! > 0) {
                      itemPrevEl =
                        curRowList[dataSetCurrent.rowI! - 1].elementList![
                        curRowList[dataSetCurrent.rowI! - 1].elementList!.length - 1
                        ]
                    }
                  }
                  // 临时保存鼠标前后的元素
                  curlocElData = {
                    prevEl: !!itemPrevEl && Object.keys(itemPrevEl).length > 0 && !!itemPrevEl.id ? itemPrevEl : {},
                    nxetEl: !!itemEl && Object.keys(itemEl).length > 0 && !!itemEl.id ? itemEl : {},
                  }
                } else {
                  let itemNextEl: IElement = dataSetCurrent.elementList![j + 1]
                  // 判断下一个元素存不存在
                  if (!itemNextEl || Object.keys(itemNextEl).length == 0) {
                    // 判断存在下一行不
                    if (curRowList.length - 1 > dataSetCurrent.rowI!) {
                      itemNextEl = curRowList[dataSetCurrent.rowI! + 1].elementList![0]
                    }
                  }
                  // 临时保存鼠标前后的元素
                  curlocElData = {
                    prevEl: !!itemEl && Object.keys(itemEl).length > 0 && !!itemEl.id ? itemEl : {},
                    nxetEl: !!itemNextEl && Object.keys(itemNextEl).length > 0 && !!itemNextEl.id ? itemNextEl : {},
                  }
                }
                //点击复选框及选择框
                if (
                  (itemEl.type == ElementType.CHECKBOX || itemEl.type == ElementType.RADIO) &&
                  !CONTROL_SYMBOL.CONTROL_TYPE_1.includes(itemEl.value as string) &&
                  !CONTROL_SYMBOL.CONTROL_TYPE_2.includes(itemEl.value as string)
                ) {
                  //选项勾选
                  this.editor.setPageNo(dataSetCurrent.renderCoordinate.startPage - 1)
                  this.editor.getEditData().selectEdit(itemEl, cursorData)
                }
                break
              }
            }
          } else {
            // x轴情况1
            console.log(2222222)
  
            let curPrevEl: IElement = {},
              curNextEl: IElement = dataSetCurrent.elementList![0]
            // 判断存在上一行不
            if (dataSetCurrent.rowI! > 0) {
              let len: number = curRowList[dataSetCurrent.rowI! - 1].elementList!.length
              curPrevEl = curRowList[dataSetCurrent.rowI! - 1].elementList![len - 1]
            }
            // 临时保存鼠标前后的元素
            curlocElData = {
              prevEl: !!curPrevEl && Object.keys(curPrevEl).length > 0 && curPrevEl.id ? curPrevEl : {},
              nxetEl: !!curNextEl && Object.keys(curNextEl).length > 0 && curNextEl.id ? curNextEl : {},
            }
          } */

        // 点击触发的正文的时候， 如果是多文书，保存当前文书的索引序号
        if (zone == EditorZone.BODY) {
          if (!!cursorData.prevEl && cursorData.prevEl!.hasOwnProperty('tempIndex') && cursorData.prevEl!.tempIndex! > 0) {
            // 如果点击触发的是文书与文书的分解处，prevEl为文书的分界元素，nxetEl为prevEl分界元素后分界文书的首个元素
            cursorData.temlIndex = cursorData.prevEl!.tempIndex! - 1
          } else {
            let elementList: IElement[] = this.elementList[zone]!.elementList!
            for (let element of elementList) {
              if (element!.hasOwnProperty('tempIndex')) {
                cursorData.temlIndex = element!.tempIndex
              }
              if (
                !!element.id &&
                (cursorData.prevEl!.id == element.id || cursorData.nxetEl!.id == element.id || cursorData!.tableId == element.id)
              ) {
                break
              }
            }
          }
        }

        // 计算当前鼠标位置
        curLoc.h = cursorData.h
        cursorPosStartX = cursorData.x!
        // 获取当前鼠标位置的元素信息
        curlocElData = {
          prevEl: cursorData.prevEl,
          nxetEl: cursorData.nxetEl,
        }
        // 获取当前鼠标位置的表格信息
        dataSetCurrent = cursorData.dataSetCurrent!
        // 设置鼠标的位置
        pageNumber = dataSetCurrent?.renderCoordinate?.startPage - 1

        //点击复选框及选择框
        if (cursorData.currentElement!.type! == ElementType.CHECKBOX || cursorData.currentElement!.type == ElementType.RADIO) {
          //选项勾选
          this.editor.setPageNo(dataSetCurrent?.renderCoordinate?.startPage - 1)
          this.editor.getEditData().selectEdit(cursorData.currentElement!, cursorData)
        }

        // 如果触发的是动态渲染的表格，存放触发当前行的数据
        if (!!cursorData.tableConfigAttr && !!cursorData.tableConfigAttr?.code && !!cursorData.tableId) {
          cursorData.tableConfigAttr.curTrJson = this.getTableRowJson({ cursorData })
        }
      }

      /**
       * 输入，删除， 插入, 根据具体元素定位光标
       */
      if (
        evtType == EventType.INPUT ||
        evtType == EventType.INSERT_ELMENT ||
        evtType == EventType.DELETE ||
        evtType == EventType.BACK_SPACE ||
        evtType == EventType.ENTER
      ) {
        let cursorRecordData: ICursorRecordData = this.editor.getCursorRecordData(),
          curRowListData: any = this.findRowList({ rowList, cursorRecordData })

        if (curRowListData?.curRow?.elementList?.length == 1) {
          curLoc.h = curRowListData.curRow.elementList[0].metrics?.height! + curRowListData.curRow.elementList[0].metrics?.ascent!
        } else if (cursorRecordData.prevEl) {
          curLoc.h = cursorRecordData.prevEl?.metrics?.height! + cursorRecordData.prevEl?.metrics?.ascent!
        } else {
          curLoc.h = cursorRecordData.nxetEl?.metrics?.height! + cursorRecordData.nxetEl?.metrics?.ascent!
        }
        dataSetCurrent = curRowListData.curRow

        let textAlign: string = dataSetCurrent.textAlign ? dataSetCurrent.textAlign : '',
          diffNum: number = 0, //文字间隔宽度
          initialX: number = 0 //文字初始位置
        if (textAlign == EditType.RIGHT) {
          //右对齐
          initialX = dataSetCurrent.surplusWidth!
        } else if (textAlign == EditType.CENTER) {
          //居中对齐
          initialX = dataSetCurrent.surplusWidth! / 2
        } else if (textAlign == EditType.END) {
          //两端对齐
          if (dataSetCurrent.surplusWidth! <= dataSetCurrent.height!) {
            diffNum = this.editor.getDrawBody().getDraw().componentElmentDiffNum(dataSetCurrent, { value: '' })
          } else {
            diffNum = 0
          }
        } else if (textAlign == EditType.SPACE_AROUND) {
          //分散对齐
          diffNum = this.editor.getDrawBody().getDraw().componentElmentDiffNum(dataSetCurrent, { value: '' })
        } else {
          // 默认左对齐
          initialX = 0
          diffNum = 0
        }

        curlocElData = curRowListData.curlocElData
        cursorData = cursorRecordData
        cursorPosStartX += curRowListData.offsetX + initialX

        if (!!dataSetCurrent && !!dataSetCurrent.elementList && dataSetCurrent.elementList.length > 0) {
          for (let index = 0; index < dataSetCurrent.elementList.length; index++) {
            const element = dataSetCurrent.elementList[index]
            if (!!curlocElData.prevEl && !Object.keys(curlocElData.prevEl).length) {
              break
            }
            if (index != 0) {
              cursorPosStartX += diffNum
            }
            cursorPosStartX += element.metrics!.width!
            if (element.id === curlocElData.prevEl.id) {
              break
            }
            if (element.id === curlocElData.nxetEl.id) {
              cursorPosStartX -= element.metrics!.width! + diffNum
              break
            }
          }
        }
        pageNumber =
          dataSetCurrent.renderCoordinate?.startPage > 0
            ? dataSetCurrent.renderCoordinate.startPage - 1
            : dataSetCurrent.renderCoordinate.startPage

        if (zone == EditorZone.HEADER || zone == EditorZone.FOOTER) {
          pageNumber = pageNo
        }
        cursorPosStartX = cursorPosStartX * scale!
        curLoc.h = curLoc.h * scale!
      }

      // if (!!curlocElData && Object.keys(curlocElData).length > 0) {
      // 保存鼠标元素前后的id
      // cursorData.prevEl = !!curlocElData.prevEl && Object.keys(curlocElData.prevEl).length > 0 ? curlocElData.prevEl : {}
      // cursorData.nxetEl = !!curlocElData.nxetEl && Object.keys(curlocElData.nxetEl).length > 0 ? curlocElD ata.nxetEl : {}
      // for (let ItemKey in curlocElData) {
      //   let itemEL: IElement = curlocElData[ItemKey]
      //   // 计算鼠标光标的高度
      //   if (
      //     !!itemEL &&
      //     Object.keys(itemEL).length > 0 &&
      //     itemEL.metrics?.height! > 0 &&
      //     (!itemEL.type || itemEL.type != ElementType.TABLE)
      //   ) {
      //     curLoc.h = itemEL.metrics?.height! + itemEL.metrics?.ascent!
      //     break
      //   } else {
      //     curLoc.h = defaultFontlineHeight! * defaultFontlineSpace!
      //   }
      // }
      curLoc.y =
        (currentPaper!.height! * pageNumber + pageGap! * pageNumber) * scale! +
        dataSetCurrent.renderCoordinate.endY * scale! -
        curLoc.h
      curLoc.x = cursorPosStartX
      // 存放鼠标的数据
      console.log('光标的位置：', cursorData)
      this.editor.setCursorRecordData(cursorData) //
      // 存放当前触发的页数
      this.editor.setPageNo(pageNumber)
      // }
      this.setCursor(curLoc)
      this.setCursorElement(cursorData, innerWidth)
      return curLoc
    } else {
      curLoc.zone = EditorZone.BODY
      if (y <= headerZoneSize || y - headerZoneSize < diffNum) {
        curLoc.zone = EditorZone.HEADER
      }
      if (y > footerZoneSize && y - footerZoneSize > diffNum && y <= pageHeight) {
        curLoc.zone = EditorZone.FOOTER
      }
      curLoc.x = x
      curLoc.y = (pageHeight + pageGap!) * pageNo + y
    }

    return curLoc
  }

  /**
   * 通过指定的光标的元素找到当前所在的行
   */
  public findRowList(payload: any): any {
    let { rowList, cursorRecordData } = payload,
      curRow: IRowList = {},
      curlocElData: any = {},
      offsetX: number = 0

    for (let r: number = 0; r < rowList.length; r++) {
      if (!!Object.keys(curRow).length || !!Object.keys(curlocElData).length) {
        break
      }

      let rowData: IElement[] = rowList[r].elementList
      if (!!rowData && !!rowData.length) {
        for (let i: number = 0; i < rowData.length; i++) {
          if (!rowData[i].id) {
            continue
          }

          // 判断是不是在表格内触发的
          if (!!cursorRecordData.tableId && !!rowData[i].id && cursorRecordData.tableId === rowData[i].id) {
            for (let colI: number = 0; colI < cursorRecordData.colIndex; colI++) {
              offsetX += rowData[i].cols[colI]
            }
            let curRowListData: any = this.findRowList({
              rowList: rowData[i].trArr[Number(cursorRecordData.rowIndex)][Number(cursorRecordData.colIndex)].rowList,
              cursorRecordData,
            })
            curRow = curRowListData.curRow
            curlocElData = curRowListData.curlocElData
          } else {
            if (
              Object.keys(cursorRecordData).length > 0 &&
              !!cursorRecordData!.prevEl!.id &&
              cursorRecordData!.prevEl!.id == rowData[i].id
            ) {
              // 鼠标前元素id存在的情况
              curlocElData.prevEl = rowData[i]
              if (rowData[i].value === WRAP || rowData.length - 1 == i) {
                curRow = !!rowList[r + 1] ? rowList[r + 1] : rowList[r]
                if (
                  !!curRow &&
                  !!curRow.elementList &&
                  curRow.elementList.length > 0 &&
                  !!rowList[r + 1] &&
                  !curRow.elementList[0].hasOwnProperty('tempIndex')
                ) {
                  curlocElData.nxetEl = curRow.elementList![0]
                } else {
                  curlocElData.nxetEl = {}
                }
              } else {
                curRow = rowList[r]
                curlocElData.nxetEl = rowData[i + 1]
              }
              break
            } else if (
              Object.keys(cursorRecordData).length > 0 &&
              !!cursorRecordData.nxetEl.id &&
              cursorRecordData.nxetEl.id == rowData[i].id
            ) {
              // 鼠标后元素id存在的情况
              curRow = rowList[r]
              curlocElData.prevEl = {}
              curlocElData.nxetEl = rowData[i]
              break
            }
          }
        }
      }
    }

    return {
      curRow,
      curlocElData,
      offsetX,
    }
  }

  /**
   * 通过textarea聚焦绑定输入事件
   *
   * @param x 鼠标触发X轴的位置
   * @param y 鼠标触发Y轴的位置
   */
  public getTextareaFocus(x: number, y: number, h: number) {
    let container: HTMLElement = this.editor.getContainerParentNode(),
      textareaEl: HTMLTextAreaElement | null = container.querySelector('.editor-textarea')
    if (!!textareaEl) {
      textareaEl.style.top = y + h / 2 + 'px'
      textareaEl.style.left = x + 'px'
      textareaEl.value = ''
      textareaEl.focus()

      // 事件
      // 监听textarea的输入事件
      textareaEl.oninput = debounceFn(this.input.bind(this), 0)
      // 输入拼音阶段会触发compositionstart
      textareaEl.addEventListener('compositionstart', () => {
        this.canvasEvent.setIsCompositing(true)
      })
      // 输入好的中文填入时触发compositionend
      textareaEl.addEventListener('compositionend', () => {
        this.canvasEvent.setIsCompositing(false)
      })
    }
  }

  /**
   * 设置鼠标的位置
   */
  public setCursor(payload?: any) {
    let editor: any = this.editor,
      container: HTMLDivElement = editor.getContainerParentNode(),
      editorCursor: any = container.querySelector('.editor-cursor'),
      textareaEl: HTMLTextAreaElement | null = container.querySelector('.editor-textarea')
    if (!!editorCursor) {
      if (!!payload && Object.keys(payload).length > 0) {
        editorCursor.style.display = 'block'
        editorCursor.style.top = payload.y + 'px'
        editorCursor.style.left = payload.x + 'px'
        editorCursor.style.height = payload.h + 'px'
        if (!!textareaEl) {
          textareaEl.style.top = payload.y + payload.h / 2 + 'px'
          textareaEl.style.left = payload.x + 'px'
          textareaEl.value = ''
          textareaEl.focus()
        }
      } else {
        editorCursor.style.display = 'none'
      }
    }
  }

  /**
   * 输入事件
   *
   * @param evt 输入事件
   */
  public input(evt: Event) {
    const data = (<InputEvent>evt).data
    if (!data || this.canvasEvent.getIsCompositing()) return
    this.canvasEvent.input(data)
  }

  public setCursorElement(payload: ICursorRecordData, zoneWidth: number) {
    let editor: Editor = this.editor, // 编辑器实例
      zone: string = editor.getEditorZone(),
      elementList: IElementList = editor.getElementList(), // 所有canvas编辑器的配置项
      elementArr: IElement[] = elementList[zone].elementList!, // 页眉、正文、页尾区域数据
      // CONTROL_TYPE.TYPE1 //小括号
      // CONTROL_TYPE.TYPE2 // 大括号
      cursorElement: ICursorElement = {
        inComponent: false, //是否组件内
        optionsType: 0, // 1:小括号 2: 大括号,0正文区域
        inheritedStyle: {}, // 继承的样式
        elementIndex: 0,
        zoneWidth,
      },
      prevElIndex: number = 0,
      nxetElIndex: number = 0

    if (payload.tableId) {
      let tableInsertion = elementArr.findIndex((item: any) => item.id === payload!.tableId)
      cursorElement.zoneWidth = elementArr[tableInsertion].cols[Number(payload.colIndex)]
      elementArr = elementArr[tableInsertion].trArr[Number(payload.rowIndex)][Number(payload.colIndex)].elementList!
    }
    // 判断鼠标前元素id是否存在
    if (payload.prevEl && payload.prevEl!.id!) {
      prevElIndex = elementArr.findIndex((item: any) => item.id === payload.prevEl!.id)
      if (!payload.prevEl!.type) {
        cursorElement.inheritedStyle = payload.prevEl
      }
    }
    // 判断鼠标后元素id是否存在
    if (payload.nxetEl && payload.nxetEl!.id!) {
      nxetElIndex = elementArr.findIndex((item: any) => item.id === payload.nxetEl!.id)
    }
    if (payload.prevEl && payload.prevEl!.id!) {
      cursorElement.elementIndex = prevElIndex + 1
      //判断是否在组件内
      if (payload.prevEl!.controlType === CONTROL_TYPE.TYPE2) {
        //大括号中
        if (payload.prevEl!.value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]) {
          cursorElement.inComponent = false
          // 在大括号后面，继承大括号前面的元素属性
          for (let index = prevElIndex; index >= 0; index--) {
            if (!elementArr[index].type) {
              cursorElement.inheritedStyle = elementArr[index]
              break
            }
          }
        } else {
          cursorElement.inComponent = true
          cursorElement.optionsType = CONTROL_TYPE.TYPE2
          cursorElement.inheritedStyle = payload.prevEl!
        }
      } else if (payload.prevEl!.controlType === CONTROL_TYPE.TYPE1) {
        //小括号中
        if (payload.prevEl!.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1]) {
          cursorElement.optionsType = payload.nxetEl!.controlType! ? payload.nxetEl!.controlType! : 0
          cursorElement.inComponent = cursorElement.optionsType == 0 ? false : true
          if (cursorElement.inComponent) {
            // 在小括号后面，继承小括号前面的元素属性
            cursorElement.inheritedStyle = payload.nxetEl!
          } else {
            // 在小括号后面，继承小括号前面的元素属性
            for (let index = prevElIndex; index >= 0; index--) {
              if (!elementArr[index].type) {
                cursorElement.inheritedStyle = elementArr[index]
                break
              }
            }
          }
        } else {
          cursorElement.optionsType = CONTROL_TYPE.TYPE1
          cursorElement.inComponent = true
          cursorElement.inheritedStyle = payload.prevEl!
        }
      } else if (payload.prevEl!.value == WRAP && payload.nxetEl!.value != WRAP) {
        // 换行符，继承后一个元素
        if (payload.nxetEl && payload.nxetEl!.id) {
          let nxetElIndex = elementArr.findIndex((item: any) => item.id === payload.nxetEl!.id)
          cursorElement.elementIndex = nxetElIndex
          payload.nxetEl! = elementArr[nxetElIndex]
          // 判断后一个元素是否是组件，不是组件继承
          if (payload.nxetEl!.controlType != CONTROL_TYPE.TYPE2 && payload.nxetEl!.controlType != CONTROL_TYPE.TYPE1) {
            cursorElement.inheritedStyle = payload.nxetEl!
          }
        } else {
          cursorElement.inheritedStyle = payload.prevEl!
        }
      } else if (payload.prevEl!.type) {
        cursorElement.inComponent = false
        // 在大括号后面，继承大括号前面的元素属性
        for (let index = prevElIndex; index >= 0; index--) {
          if (!elementArr[index].type) {
            cursorElement.inheritedStyle = elementArr[index]
            break
          }
        }
      } else {
        if (!payload.prevEl!.type) {
          cursorElement.inheritedStyle = payload.prevEl!
        }
        // 非组件||非换行符，继承前一个元素
      }
    } else if (payload.nxetEl!.id) {
      cursorElement.elementIndex = nxetElIndex
      // 判断后一个元素是否是组件，不是组件继承
      if (!payload.nxetEl!.type) {
        cursorElement.inheritedStyle = payload.nxetEl!
      }
    }
    this.editor.setCursorElement(cursorElement)
  }
  /**
   * 获取当前鼠标的位置
   *
   * 此方法用于获取鼠标在某个特定时刻或事件触发时的位置信息
   * 它可以返回鼠标指针的坐标，通常用于用户交互、动画效果或调试目的
   *
   * @returns 一个对象，包含鼠标的x和y坐标
   */
  public mousePosition(payload: any) {
    // 初始化鼠标位置相关的变量
    let { page = 0, x = 0, y = 0, evtType = '' } = payload,
      { offsetX } = this.editor.getPosition().startPosition(),
      { pageGap, scale } = this.size.getScaleEditorOption(),
      PageHeight: number = this.editor.getSize().getHeight() + pageGap!, // 一页的总高度，包括页面间隔
      zone: string = this.editor.getEditorZone(),
      rowList: IRowList[] = this.elementList[zone]!.rowList!,
      pageData: IElement[] = [], //移动在那一页的数据
      dataSetCurrent: IRowList = {}, //移动在那一行数据
      prevSetCurrent: IRowList = {}, //前一行数据
      nxetSetCurrent: IRowList = {}, //后一行数据
      curLoc: ICursorRecordData = {
        x: offsetX, //鼠标x轴位置
        y: 0, //鼠标y轴位置
        h: 20, // 光标的高度
        colsIndex: -1, //鼠标放置在表格的列线上
        rowsIndex: -1, //鼠标放置在表格的行线上
        currentElement: {} as IElement, //当前光标所在的元素
        tableId: null as string | null | undefined, //当前表格的id
        colIndex: 0, //当前表格的列
        rowIndex: 0, //当前表格的行
        prevEl: {} as IElement,
        nxetEl: {} as IElement,
        page: page,
        dataSetCurrent: {} as IRowList, //当前行
        // prevSetCurrent: {} as IRowList, //上一行
        // nxetSetCurrent: {} as IRowList, //下一行
      }
    x = x / scale!
    y = y / scale!

    //获取点击的本页数据
    for (let rowI: number = 0; rowI < rowList.length; rowI++) {
      let element: IRowList = rowList[rowI]

      // 页眉页脚保存的页数设置为当前点击的页数
      if (zone == EditorZone.HEADER || zone == EditorZone.FOOTER) {
        element.renderCoordinate.startPage = page
        element.renderCoordinate.endPage = page
      }
      if (
        (element.renderCoordinate.startPage == page && element.height !== 0) ||
        (element.renderCoordinate.endPage >= page && element.renderCoordinate.startPage < page && element.height !== 0)
      ) {
        pageData.push({
          ...element,
          rowI,
        })
      } else if (rowI != 0 && rowList.length > rowI + 2 && rowList[rowI + 1].renderCoordinate.endPage >= page) {
        // 上一页最后一条数据
        prevSetCurrent = element
      }
      if (element.renderCoordinate.startPage > page) {
        //下一页第一条数据
        nxetSetCurrent = element
        break
      }
    }
    if (pageData.length == 0) return curLoc

    //获取点击的行数据
    if (pageData.length == 1) {
      dataSetCurrent = pageData[0]
    } else if (
      pageData[pageData.length - 1].renderCoordinate.endPage == page &&
      pageData[pageData.length - 1].renderCoordinate.endY < y
    ) {
      // 判断点击的是不是最后一行或者  空白区域
      dataSetCurrent = pageData[pageData.length - 1]
      //获取前一行
      if (pageData.length > 1) {
        prevSetCurrent = pageData[pageData.length - 2]
      }
    } else {
      for (const key in pageData) {
        if (
          (pageData[key].renderCoordinate.startPage == page && pageData[key].renderCoordinate.endY >= y) ||
          (pageData[key].renderCoordinate.endPage == page && pageData[key].renderCoordinate.endY >= y) ||
          pageData[key].renderCoordinate.endPage > page
        ) {
          dataSetCurrent = pageData[key]
          if (pageData.length > Number(key) + 2) {
            //当前元素不是本页最后一行
            //设置下一行
            nxetSetCurrent = pageData[Number(key) + 1]
          }
          if (Number(key) > 0) {
            //当前元素不是本页第一行
            //设置前一行
            prevSetCurrent = pageData[Number(key) - 1]
          }
          break
        }
      }
    }
    // 判断是否在表格内
    if (dataSetCurrent.elementList![0].type == ElementType.TABLE) {
      //如果当前是表格，则设置前一行，后一行为默认为空
      prevSetCurrent = {}
      nxetSetCurrent = {}

      // 筛选表格内容
      let tableElement = dataSetCurrent.elementList![0]
      curLoc.tableId = tableElement.id //点击区域是表格，设置点击表格id

      // 第几行
      for (const key in tableElement.DrawHeight) {
        if (
          tableElement.DrawHeight[key].currentPage + 1 == page &&
          Math.abs(tableElement.DrawHeight[key].renderHeight - y) <= 3
        ) {
          curLoc.rowsIndex = Number(key) //放置在表格那条线上
        } else {
          curLoc.rowsIndex = -1 //为未放置在线上
        }
        if (
          (tableElement.DrawHeight[key].currentPage + 1 == page && tableElement.DrawHeight[key].renderHeight >= y) ||
          tableElement.DrawHeight[key].currentPage + 1 > page
        ) {
          curLoc.rowIndex = Number(key) //当前点击的哪一行
          break
        }
      }

      //第几列
      let offsetXCol = offsetX
      for (const key in tableElement.cols) {
        offsetXCol += tableElement.cols[key]
        // 判断curLoc.colIndex 与 x 的差值  在5 以内  1002 998   1000
        if (Math.abs(offsetXCol - x) <= 3) {
          curLoc.colsIndex = Number(key) //放置在表格竖线那条线上
        } else {
          curLoc.colsIndex = -1
        }
        // 判断是否超过表格宽度
        if (offsetXCol > x) {
          curLoc.colIndex = Number(key)
          break
        }
        if (Number(key) + 1 >= tableElement.cols.length) {
          curLoc.colIndex = Number(key)
        }
      }

      // 绑定了动态数据循环表格的code，存放表格的属性
      if (!!tableElement.code) {
        let tableConfigAttr = JSON.parse(JSON.stringify(tableElement))
        delete tableConfigAttr.DrawHeight
        delete tableConfigAttr.trArr
        curLoc.tableConfigAttr = tableConfigAttr
      }

      //筛选合并单元格 merged 点击位置已被合并，merged为合并单元格显示数据行列索引
      if (!!tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].merged) {
        let adc = tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].merged.split(',')
        curLoc.rowIndex = Number(adc[0])
        curLoc.colIndex = Number(adc[1])
      }
      curLoc.x = tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].drawRows.startX
      //当前点击的单元格，有多少行数据
      let length = tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList.length

      //判断是否点击了单元格空白区域
      if (
        tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList[length - 1].renderCoordinate.startPage < page ||
        (tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList[length - 1].renderCoordinate.startPage == page &&
          tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList[length - 1].renderCoordinate.endY < y)
      ) {
        // 判断点击的是不是最后一行或者  空白区域
        dataSetCurrent = {
          ...tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList[length - 1],
          rowI: length - 1,
        }
        if (length > 1) {
          prevSetCurrent = tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList[length - 2]
        }
      } else {
        for (let tdRowI: number = 0; tdRowI < tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList.length; tdRowI++) {
          let tdElement: IRowList = tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList[tdRowI]
          if (
            (tdElement.renderCoordinate.startPage == page && tdElement.renderCoordinate.endY >= y) ||
            (tdElement.renderCoordinate.endPage == page && tdElement.renderCoordinate.endY >= y) ||
            tdElement.renderCoordinate.endPage > page
          ) {
            dataSetCurrent = {
              ...tdElement,
              rowI: tdRowI,
            }
            if (tdRowI > 0) {
              prevSetCurrent = tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList[Number(tdRowI) - 1]
            }
            if (tdRowI < tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList.length - 1) {
              nxetSetCurrent = tableElement.trArr[curLoc.rowIndex!][curLoc.colIndex!].rowList[Number(tdRowI) + 1]
            }
            break
          }
        }
      }
    }
    //当前行数据
    curLoc.dataSetCurrent = dataSetCurrent!
    // curLoc.prevSetCurrent = prevSetCurrent!
    // curLoc.nxetSetCurrent = nxetSetCurrent!
    curLoc.y = PageHeight * (dataSetCurrent.renderCoordinate.endPage - 1) + dataSetCurrent.renderCoordinate.endY - curLoc.h!

    let textAlign: string = dataSetCurrent.textAlign ? dataSetCurrent.textAlign : '',
      diffNum: number = 0, //文字间隔宽度
      initialX: number = 0 //文字初始位置
    if (textAlign == EditType.RIGHT) {
      //右对齐
      initialX = dataSetCurrent.surplusWidth!
    } else if (textAlign == EditType.CENTER) {
      //居中对齐
      initialX = dataSetCurrent.surplusWidth! / 2
    } else if (textAlign == EditType.END) {
      //两端对齐
      if (dataSetCurrent.surplusWidth! <= dataSetCurrent.height!) {
        diffNum = this.editor.getDrawBody().getDraw().componentElmentDiffNum(dataSetCurrent, { value: '' })
      } else {
        diffNum = 0
      }
    } else if (textAlign == EditType.SPACE_AROUND) {
      //分散对齐
      diffNum = this.editor.getDrawBody().getDraw().componentElmentDiffNum(dataSetCurrent, { value: '' })
    } else {
      // 默认左对齐
      initialX = 0
      diffNum = 0
    }
    curLoc.x = curLoc.x! + initialX
    //dataSetCurrent  点击的哪一行的数据（如果点击的表格，则是表格中单元格中哪一行）
    for (let index = 0; index < dataSetCurrent!.elementList!.length; index++) {
      if (dataSetCurrent!.elementList!.length - 1 != index && index != 0) {
        curLoc.x = curLoc.x + diffNum
      }
      if (x > curLoc.x! + dataSetCurrent.elementList![index]!.metrics!.width!) {
        //累加宽度
        curLoc.x! += dataSetCurrent.elementList![index].metrics!.width!
        //如果当前元素为最后一个元素，则当前元素为当前光标所在元素
        if (index + 1 == dataSetCurrent.elementList!.length) {
          curLoc.currentElement = dataSetCurrent.elementList![index]
          if (dataSetCurrent.elementList![index].value == '\n') {
            curLoc.nxetEl = dataSetCurrent.elementList![index]
            if (dataSetCurrent.elementList!.length > 1) {
              curLoc.h = dataSetCurrent.elementList![index - 1].metrics!.height! + dataSetCurrent.ascent!
              curLoc.prevEl = dataSetCurrent.elementList![index - 1]
            } else {
              curLoc.h = dataSetCurrent.elementList![index].metrics!.height! + dataSetCurrent.ascent!
              if (Object.keys(prevSetCurrent).length > 0 && prevSetCurrent.elementList!.length > 0) {
                curLoc.prevEl = prevSetCurrent.elementList![prevSetCurrent.elementList!.length - 1]
              }
            }
          } else {
            curLoc.prevEl = dataSetCurrent.elementList![index]
            if (Object.keys(nxetSetCurrent).length > 0 && nxetSetCurrent.elementList!.length > 0) {
              curLoc.nxetEl = nxetSetCurrent.elementList![0]
            }
            curLoc.h = dataSetCurrent.elementList![index].metrics!.height! + dataSetCurrent.ascent!
          }
        }
      } else {
        curLoc.currentElement = dataSetCurrent.elementList![index]
        let currentVal: string | number = dataSetCurrent!.elementList![index].value!,
          isControlEndSymbol = !!currentVal
            ? currentVal == CONTROL_SYMBOL.CONTROL_TYPE_1[1] || currentVal == CONTROL_SYMBOL.CONTROL_TYPE_2[1]
            : false
        if (x > curLoc.x! + dataSetCurrent!.elementList![index].metrics!.width! / 2 && !isControlEndSymbol) {
          //累加宽度，需要判断该文字是否超过一半，超过一半，换到文字后面
          //如果是控件，当前控件无值的时候，触发的只要在控件范围内，光标都定位在控件的开始位置
          curLoc.x! += dataSetCurrent.elementList![index].metrics!.width!
          curLoc.h = dataSetCurrent!.elementList![index].metrics!.height! + dataSetCurrent.ascent!
          if (index + 1 == dataSetCurrent.elementList!.length) {
            //当前元素为最后一个元素，则接下来的元素为空
            curLoc.prevEl = dataSetCurrent.elementList![index]
            if (Object.keys(nxetSetCurrent).length > 0 && nxetSetCurrent.elementList!.length > 0) {
              curLoc.nxetEl = nxetSetCurrent.elementList![0]
            }
          } else {
            curLoc.prevEl = dataSetCurrent.elementList![index]
            curLoc.nxetEl = dataSetCurrent.elementList![index + 1]
          }
        } else {
          if (index == 0) {
            curLoc.h = dataSetCurrent!.elementList![index].metrics!.height! + dataSetCurrent.ascent!
            curLoc.nxetEl = dataSetCurrent.elementList![index]
            //则前一个元素为上一行最后一个元素
            if (Object.keys(prevSetCurrent).length > 0 && prevSetCurrent.elementList) {
              curLoc.prevEl = prevSetCurrent.elementList![prevSetCurrent.elementList.length - 1]
            }
          } else {
            curLoc.x = curLoc.x - diffNum
            curLoc.h = dataSetCurrent!.elementList![index - 1].metrics!.height! + dataSetCurrent.ascent!
            curLoc.prevEl = dataSetCurrent.elementList![index - 1]
            curLoc.nxetEl = dataSetCurrent.elementList![index]
          }
        }
        break
      }
    }
    curLoc.x = curLoc.x! * scale!
    curLoc.y = curLoc.y! * scale!
    curLoc.h = curLoc.h! * scale!
    return curLoc
  }
}
