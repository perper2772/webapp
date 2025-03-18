/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-18 17:18:30
 * @FilePath: \webapp\2.kernel\i-editor\src\core\cursor\Cursor.ts
 * @Description: 计算相关的位置以及配置变化
 */
import Editor from '../Editor'
import { CanvasEvent } from '../event/CanvasEvent'
import { Size } from '../frame/Size'
import { Position } from '../position/Position'
import { IElement, IElementList, IRowList, ICursorElement } from '../../interface/IElementList'
import { ICursorRecordData, IEditorOption } from '../../interface/IEditor'
import { ICurrentPaper } from '../../interface/IPaperConfig'
import { IPosition } from '../../interface/IPosition'
import { EditorZone } from '../../dataset/enum/Editor'
import { debounceFn, excludeAttrFn } from '../../utils/index'
import { EventType } from '../../dataset/enum/EventType'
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
      { currentPaper, defaultFontlineHeight, pageGap } = this.size.getScaleEditorOption(),
      { offsetX, minTopBottomMargin, headerHeight, bodyHeight } = this.editor.getPosition().startPosition(),
      pageHeight: number = this.size.getHeight(),
      rowList: IRowList[] = this.elementList[zone]!.rowList!,
      pageNo: number = this.editor.getPageNo(),
      pageNumber: number = 0,
      diffNum: number = defaultFontlineHeight! / 2, // 光标触发位置在两行之间，通过差值判断在哪一行，和那行差值越小，决定在哪一行
      cursorPosStartX: number = offsetX, // 光标开始计算的X轴起点位置， 默认为最左侧
      cursorPosStartY: number = headerHeight + minTopBottomMargin, // 光标开始计算的Y轴起点位置， 默认为正文的起点
      cursorData: ICursorRecordData = {}, // 存放光标前后的信息
      pageData: IElement[] = [], //点击的本页数据
      dataSetCurrent: IRowList = {}, //点击的本行数据
      curRowList: IRowList[] = rowList, // 当前触发同级别所有的行（如果是表格，则是整个td中的行数据）
      zoneWidth: number = innerWidth, //默认正文宽度度，如是表格在下方改变
      headerZoneSize: number = minTopBottomMargin + headerHeight, // 判断光标在不在页眉的区间
      footerZoneSize: number = headerZoneSize + bodyHeight // 判断光标在不在页脚的区间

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
      if (evtType == EventType.MOUSE_DOWN || evtType == EventType.CLICK || evtType == EventType.DB_CLICK) {
        //获取点击的本页数据
        for (let rowI: number = 0; rowI < rowList.length; rowI++) {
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
          if (!!curPrevEl && len > 0 && curPrevEl.value === WRAP) {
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
        }

        // 设置鼠标的位置
        pageNumber =
          dataSetCurrent.renderCoordinate.startPage > 0
            ? dataSetCurrent.renderCoordinate.startPage - 1
            : dataSetCurrent.renderCoordinate.startPage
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
        let cursorRecordData: ICursorRecordData = this.editor.getcursorRecordData(),
          curRowListData: any = this.findRowList({ rowList, cursorRecordData })

        dataSetCurrent = curRowListData.curRow
        curlocElData = curRowListData.curlocElData
        cursorData = cursorRecordData
        cursorPosStartX += curRowListData.offsetX
        console.log(333333, curRowListData)

        if (!!dataSetCurrent && !!dataSetCurrent.elementList && dataSetCurrent.elementList.length > 0) {
          for (let element of dataSetCurrent.elementList) {
            if (!!curlocElData.prevEl && !Object.keys(curlocElData.prevEl).length) {
              break
            }
            cursorPosStartX += element.metrics!.width!
            if (element.id === curlocElData.prevEl.id) {
              break
            }
            if (element.id === curlocElData.nxetEl.id) {
              cursorPosStartX -= element.metrics!.width!
              break
            }
          }
        }
        pageNumber =
          dataSetCurrent.renderCoordinate.startPage > 0
            ? dataSetCurrent.renderCoordinate.startPage - 1
            : dataSetCurrent.renderCoordinate.startPage
        if (zone == EditorZone.HEADER || zone == EditorZone.FOOTER) {
          pageNumber = pageNo
        }
      }

      if (!!curlocElData && Object.keys(curlocElData).length > 0) {
        // 保存鼠标元素前后的id
        cursorData.prevEl = !!curlocElData.prevEl && Object.keys(curlocElData.prevEl).length > 0 ? curlocElData.prevEl : {}
        cursorData.nxetEl = !!curlocElData.nxetEl && Object.keys(curlocElData.nxetEl).length > 0 ? curlocElData.nxetEl : {}

        for (let ItemKey in curlocElData) {
          let itemEL: IElement = curlocElData[ItemKey]
          // 计算鼠标光标的高度
          if (
            !!itemEL &&
            Object.keys(itemEL).length > 0 &&
            itemEL.metrics?.height! > 0 &&
            (!itemEL.type || itemEL.type != ElementType.TABLE)
          ) {
            curLoc.h = itemEL.metrics?.height! + 8
            break
          } else {
            curLoc.h = defaultFontlineHeight! + 8
          }
        }
        curLoc.y = currentPaper!.height! * pageNumber + pageGap! * pageNumber + dataSetCurrent.renderCoordinate.endY - curLoc.h
        curLoc.x = cursorPosStartX

        // 存放鼠标的数据
        this.editor.setcursorRecordData(cursorData)

        // 存放当前触发的页数
        this.editor.setPageNo(pageNumber)
      }

      console.log('存放鼠标的前后节点数据的id', cursorData)
      console.log('存放鼠标的前后节点数据', curlocElData)
      console.log('鼠标的位置', curLoc)
      console.log('当前行的数据', dataSetCurrent)

      this.setCursor(curLoc)

      this.setCursorElement(cursorData, innerWidth)
      return curLoc
      //李开浪计算鼠标坐标
      // curLoc.x = cursorPosStartX
      // if (dataSetCurrent.renderCoordinate.endPage < curLoc.page || dataSetCurrent.renderCoordinate.endY < y) {
      //   //点击空白区域
      //   //放置在数据最后面，如果遇到换行符，放置在换行符前面，不计算换行符
      //   curLoc.x = dataSetCurrent.elementList.reduce(
      //     (acc: any, currVal: any) => (currVal.value == '\n' ? acc : acc + currVal.metrics.width),
      //     curLoc.x
      //   )
      //   curLoc.h = dataSetCurrent.elementList[dataSetCurrent.elementList.length - 1].metrics.height + (dataSetCurrent.ascent!)
      // } else {
      //   for (let index = 0; index < dataSetCurrent.elementList.length; index++) {
      //     if (dataSetCurrent.elementList[index].value == '\n') {
      //       curLoc.h = dataSetCurrent.elementList[index].metrics.height + (dataSetCurrent.ascent! )
      //       //遇换行符，放换行符最前面
      //       break
      //     } else if (x > curLoc.x + dataSetCurrent.elementList[index].metrics.width) {
      //       //累加宽度
      //       curLoc.x += dataSetCurrent.elementList[index].metrics.width
      //     } else {
      //       if (x > curLoc.x + dataSetCurrent.elementList[index].metrics.width / 2) {
      //         //累加宽度，需要判断该文字是否超过一半，超过一半，换到文字后面
      //         curLoc.x += dataSetCurrent.elementList[index].metrics.width
      //         curLoc.h = dataSetCurrent.elementList[index].metrics.height + (dataSetCurrent.ascent!)
      //       } else {
      //         if (index == 0) {
      //           curLoc.h = dataSetCurrent.elementList[index].metrics.height + (dataSetCurrent.ascent!)
      //         } else {
      //           curLoc.h = dataSetCurrent.elementList[index - 1].metrics.height + (dataSetCurrent.ascent!)
      //         }
      //       }
      //       break
      //     }
      //   }
      // }
      // curLoc.y = dataSetCurrent.renderCoordinate.endY - curLoc.h
      // return curLoc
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
    // 鼠标光标需要精准到每个具体元素
    // if (!!evtType) {
    //   // 根据鼠标按下Y轴的位置确定在哪一行
    //   for (let i: number = 0; i < rowList.length; i++) {
    //     let itemRow: IRowList = rowList[i],
    //       renderCoordinate: any = itemRow.renderCoordinate,
    //       itemRowHeight: number = 0

    //     // 确定行元素的范围
    //     // 注意项：如果是表格存在跨页
    //     if (String(pageNo) == renderCoordinate.startPage || String(pageNo) == renderCoordinate.endPage) {
    //       console.log(itemRow)
    //       let isTable: boolean = itemRow.elementList!.length == 1 && itemRow.elementList![0].type == ElementType.TABLE
    //       if (isTable) {
    //         // 如果当前行是表格，表格的位置不在Y轴范围内， 直接跳过当前行
    //         if (
    //           (itemRow.renderCoordinate.startPage === itemRow.renderCoordinate.endPage && y >= renderCoordinate.endY) ||
    //           !(String(pageNo) == renderCoordinate.startPage && y >= renderCoordinate.startY) ||
    //           !(String(pageNo) == renderCoordinate.endPage && y >= renderCoordinate.endY)
    //         ) {
    //           continue
    //         }

    //         let tableData: any = itemRow.elementList![0],
    //           DrawHeightArr: any = tableData.DrawHeight,
    //           curTr: any = []

    //         // 根据鼠标触发的页数，找出再当前页表格的tr元素
    //         for (let trIndex: number = 0; trIndex < DrawHeightArr.length; DrawHeightArr++) {
    //           let itemTr: any = DrawHeightArr[trIndex]
    //           if (String(pageNo) == String(itemTr.currentPage + 1)) {
    //             let trRenderHeight: number = itemTr.renderHeight,
    //               prevRenderHeight: number = trIndex > 0 ? DrawHeightArr[trIndex - 1].renderHeight : 0

    //             cursorPosStartY = trRenderHeight
    //             itemRowHeight = trIndex == 0 || trRenderHeight < prevRenderHeight ? topMargin : trRenderHeight - prevRenderHeight
    //           }
    //           // 判断触发在表格的那一行
    //           if (y <= cursorPosStartY && y >= cursorPosStartY - itemRowHeight) {
    //             curTr = tableData.trArr[trIndex]
    //             break
    //           }
    //         }

    //         // 在确定的tr行中找出当前行td中的那一行
    //         let tdData: any = []
    //         if (curTr.length > 0) {
    //           let tdOffsetX: number = cursorPosStartX
    //           for (let td of curTr) {
    //             if (x >= tdOffsetX && x < tdOffsetX + td.innerWidth) {
    //               tdData = td.rowList
    //             } else {
    //               tdOffsetX += td.innerWidth
    //             }
    //           }
    //         }

    //         console.log(9999, tdData)
    //       } else {
    //         itemRowHeight = itemRow.height! > 0 ? itemRow.height! + itemRow.ascent! : 0
    //         cursorPosStartY += itemRowHeight
    //         // 判断触发在那一行
    //         if (y <= cursorPosStartY && y >= cursorPosStartY - itemRowHeight) {
    //           curRow = itemRow
    //           break
    //         }
    //       }
    //     }

    //     // let itemRowHeight: number = itemRow.height! > 0 ? itemRow.height! + itemRow.ascent! : 0
    //     // cursorPosStartY += itemRowHeight

    //     // // 判断触发在那一行
    //     // if (y <= cursorPosStartY && y >= cursorPosStartY - itemRowHeight) {
    //     //   curRow = itemRow
    //     //   break
    //     // }
    //   }

    //   // console.log(8888, curRow)
    // }

    // let { x = 0, y = 0, evtType } = payload,
    //   zone: string = this.editor.getEditorZone(),
    //   pos: IPosition = this.position.startPosition(),
    //   innerWidth: number = this.size.getInnerWidth(),
    //   editorOption: IEditorOption = this.size.getScaleEditorOption(),
    //   currentPaper: ICurrentPaper = editorOption.currentPaper!,
    //   page: number = this.editor.getPageNo(),
    //   rowList: IRowList[] =
    //     zone === EditorZone.BODY ? this.elementList[zone]!.pageElmentList![page]! : this.elementList[zone]!.rowList!,
    //   diffNum: number = editorOption.defaultFontlineHeight! / 2, // 光标触发位置在两行之间，通过差值判断在哪一行，和那行差值越小，决定在哪一行
    //   headerZoneSize: number = pos.bodyOffsetY, // 判断光标在不在页眉的区间
    //   footerZoneSize: number = pos.footerOffsetY, // 判断光标在不在页脚的区间
    //   cursorPosStartX: number = pos.bodyOffsetX, // 光标开始计算的X轴起点位置， 默认为最左侧
    //   cursorPosStartY: number = pos.bodyOffsetY, // 光标开始计算的Y轴起点位置， 默认为正文的起点
    //   cursorHeight: number = 20, // 光标的高度
    //   curRow: IRowList = {}, // 精准到那一行
    //   curElmentArr: IElement[] = [], // 精准到哪一个元素
    //   getCursorElement: IElement[] = this.editor.getCursorElement() // 鼠标介于那两个元素

    // // 鼠标光标精准到某一个元素
    // if (!!evtType) {
    //   if (!rowList || rowList.length == 0) return

    //   // 当前行索引
    //   let curIndex: number = 0

    //   // 鼠标按下, 点击，双击
    //   if (evtType == EventType.MOUSE_DOWN || evtType == EventType.CLICK || evtType == EventType.DB_CLICK) {
    //     // 鼠标按下, 点击，双击，此时鼠标触发的位置是否有超过指定的编辑器区域, 如果超过直接返回
    //     if (
    //       (zone === EditorZone.HEADER && y > pos.bodyOffsetY) ||
    //       (zone === EditorZone.BODY && (y < pos.bodyOffsetY || y > pos.footerOffsetY)) ||
    //       (zone === EditorZone.FOOTER && y < pos.footerOffsetY)
    //     ) {
    //       return
    //     }

    //     // 根据鼠标按下Y轴的位置确定在哪一行
    //     for (let i: number = 0; i < rowList.length; i++) {
    //       let itemRow: IRowList = rowList[i],
    //         itemRowHeight: number = itemRow.height! > 0 ? itemRow.height! + itemRow.ascent! : 0
    //       cursorPosStartY += itemRowHeight

    //       // 判断触发在那一行
    //       if (y <= cursorPosStartY && y >= cursorPosStartY - itemRowHeight) {
    //         curRow = itemRow
    //         curIndex = i
    //         break
    //       }
    //       // 如果查找到最后一行，没有查到，直接默认最后一行为当前行
    //       // 如果最后一行是一个高度为0的换行符， 默认最后一行为当前行的上一行
    //       if (i === rowList.length - 1 && cursorPosStartY <= y) {
    //         let isHeightZero: boolean = rowList[rowList.length - 1].height == 0
    //         curIndex = rowList.length - (isHeightZero ? 2 : 1)
    //         curRow = rowList[curIndex]
    //       }
    //     }

    //     // 鼠标按下的位置的情况：
    //     //    X轴分为三种情况：
    //     //       1、鼠标按下X轴的位置小于左侧的边界
    //     //       2、鼠标按下X轴的位置大于绘制数据宽度，即:左侧边界值+绘制数据的宽度（右侧边界）
    //     //       3、鼠标按下X轴的位置介于绘制数据宽度的范围内
    //     //    Y轴分为三种情况
    //     //       1、当前页的第一行
    //     //       2、当前页的最后一行
    //     //       3、处于当前页的中间某一行
    //     // 注意：
    //     //    需要根据鼠标按下的位置情况，在根据以上X，Y轴不同的情况，定位找鼠标光标前后的元素

    //     if (x < cursorPosStartX) {
    //       // 情况1
    //       // 注意: 上一行存不存在；如果存在，定位的元素是不是需要排除的元素（标识性的元素，如：多文书分界标识(tempIndex)元素，）
    //       //       如果不存在，判断是页眉，页脚还是正文，正文则需要判断是不是第一页，不是第一页则需要取上一页查找
    //       let prevRow: IElement = rowList[curIndex - 1]
    //       if (!!prevRow && Object.keys(prevRow).length > 0) {
    //         let prevRowElementList: IElement[] = prevRow.elementList!
    //         if (!!prevRowElementList) {
    //           let isMarkElment: boolean = excludeAttrFn(prevRowElementList[prevRowElementList.length - 1])
    //           curElmentArr[0] = isMarkElment ? {} : prevRowElementList[prevRowElementList.length - 1]
    //         } else {
    //           curElmentArr[0] = {}
    //         }
    //       } else {
    //         if (zone === EditorZone.BODY && page > 0) {
    //           let prevPageElmentList: IRowList[] = this.elementList[zone]!.pageElmentList![page - 1]!,
    //             prevRowList: IRowList = prevPageElmentList[prevPageElmentList.length - 1],
    //             elementList: IElement[] = prevRowList.elementList!,
    //             isMarkElment: boolean = excludeAttrFn(elementList[elementList.length - 1])
    //           curElmentArr[0] = isMarkElment ? {} : elementList[elementList.length - 1]
    //         } else {
    //           curElmentArr[0] = {}
    //         }
    //       }
    //       curElmentArr[1] = curRow.elementList![0]
    //     } else if (x > cursorPosStartX + innerWidth) {
    //       // 情况2
    //       // 注意: 下一行存不存在；如果存在，定位的元素是不是需要排除的元素（标识性的元素，如：多文书分界标识(tempIndex)元素，）
    //       //       如果不存在，判断是页眉，页脚还是正文，正文则需要判断是不是最后一页，不是最后一页则需要取下一页查找
    //       let nextRow: IRowList = rowList[curIndex + 1]
    //       if (!!nextRow) {
    //         let nextRowElementList: IElement[] = rowList[curIndex + 1].elementList!
    //         curElmentArr[1] = !!nextRowElementList ? nextRowElementList[0] : {}
    //       } else {
    //         let totalPage: number = this.elementList[EditorZone.BODY]?.pageElmentList?.length! - 1
    //         if (zone === EditorZone.BODY && page < totalPage) {
    //           let nextPageElmentList: IRowList[] = this.elementList[zone]!.pageElmentList![page + 1]!,
    //             nextRowList: IRowList = nextPageElmentList[0],
    //             elementList: IElement[] = nextRowList.elementList!,
    //             isMarkElment: boolean = excludeAttrFn(elementList[0])
    //           curElmentArr[1] = isMarkElment ? {} : elementList[0]
    //         } else {
    //           curElmentArr[1] = {}
    //         }
    //       }
    //       curElmentArr[0] = curRow.elementList![curRow.elementList!.length - 1]

    //       if (!!curRow.elementList && curRow.elementList.length > 0) {
    //         for (let j: number = 0; j < curRow.elementList.length; j++) {
    //           cursorPosStartX += curRow.elementList[j].metrics?.width!
    //         }
    //       }
    //     } else {
    //       // 情况3
    //       // 注意：循环查找元素的时候，叠加每个元素的宽度之后与鼠标按下X轴的位置相比较
    //       if (!!curRow.elementList && curRow.elementList.length > 0) {
    //         for (let j: number = 0; j < curRow.elementList.length; j++) {
    //           let itemElWidth: number = curRow.elementList[j].metrics?.width!
    //           cursorPosStartX += itemElWidth
    //           if (x <= cursorPosStartX) {
    //             if (cursorPosStartX - x < itemElWidth / 2) {
    //               curElmentArr[0] = excludeAttrFn(curRow.elementList[j]) ? {} : curRow.elementList[j]
    //               curElmentArr[1] = excludeAttrFn(curRow.elementList[j + 1]) ? {} : curRow.elementList[j + 1]
    //             } else {
    //               // curRow.elementList[j]是不是当前行的第一个元素， 如果是，那么光标前的元素就是上一行最后一个元素
    //               // curRow.elementList[j]不是当前行的第一个元素，光标前的元素就是当前元素的前一个元素
    //               if (curRow.elementList[j].id === curRow.elementList[0].id && curIndex > 0) {
    //                 let prevRowElementList: IElement[] = rowList[curIndex - 1].elementList!
    //                 if (!!prevRowElementList) {
    //                   curElmentArr[0] = excludeAttrFn(prevRowElementList[prevRowElementList.length - 1])
    //                     ? {}
    //                     : prevRowElementList[prevRowElementList.length - 1]
    //                   curElmentArr[1] = excludeAttrFn(curRow.elementList[j]) ? {} : curRow.elementList[j]
    //                 }
    //               } else {
    //                 curElmentArr[0] = excludeAttrFn(curRow.elementList[j - 1]) ? {} : curRow.elementList[j - 1]
    //                 curElmentArr[1] = excludeAttrFn(curRow.elementList[j]) ? {} : curRow.elementList[j]
    //               }
    //               cursorPosStartX = cursorPosStartX - itemElWidth
    //             }
    //             break
    //           } else {
    //             if (j + 1 === curRow.elementList.length) {
    //               let nextRow: IRowList = rowList[curIndex + 1]
    //               if (!!nextRow) {
    //                 let nextRowElementList: IElement[] = rowList[curIndex + 1].elementList!
    //                 curElmentArr[1] = !!nextRowElementList && !excludeAttrFn(nextRowElementList[0]) ? nextRowElementList[0] : {}
    //               } else {
    //                 curElmentArr[1] = {}
    //               }
    //               curElmentArr[0] = excludeAttrFn(curRow.elementList[j]) ? {} : curRow.elementList[j]
    //             }
    //           }
    //         }
    //       }
    //     }
    //   }

    //   // 输入，删除， 插入, 根据具体元素定位光标
    //   if (
    //     evtType == EventType.INPUT ||
    //     evtType == EventType.INSERT_ELMENT ||
    //     evtType == EventType.DELETE ||
    //     evtType == EventType.BACK_SPACE
    //   ) {
    //     let isSureRow: boolean = false // 确定是否找到当前元素所在的行

    //     for (let i: number = 0; i < rowList.length; i++) {
    //       if (isSureRow) break
    //       let itemRow: IRowList = rowList[i],
    //         itemRowHeight: number = itemRow.height! > 0 ? itemRow.height! + itemRow.ascent! : 0

    //       cursorPosStartY += itemRowHeight
    //       curRow = itemRow
    //       cursorPosStartX = pos.bodyOffsetX

    //       // 通过行找到介于鼠标之间的两个元素
    //       if (itemRow.height! > 0 && !!itemRow.elementList && itemRow.elementList.length > 0) {
    //         for (let j: number = 0; j < itemRow.elementList.length; j++) {
    //           let item: IElement = itemRow.elementList[j],
    //             itemElWidth: number = item.metrics?.width!

    //           cursorPosStartX += itemElWidth

    //           if (!!item.id && item.id == getCursorElement[0].id) {
    //             curElmentArr[0] = item
    //             curElmentArr[1] = getCursorElement[1]
    //             isSureRow = true
    //             break
    //           }

    //           // 如果找到当前页最后一行的最后一个元素都没有，再下一页继续查找
    //           if (j === itemRow.elementList.length - 1 && i === rowList.length - 1) {
    //             curElmentArr = getCursorElement
    //             this.editor.setPageNo(page + 1)
    //             this.editor.setCursorElement(getCursorElement)
    //             this.editor.getCursor().getCursorPosition(evtType)
    //           }
    //         }
    //       }
    //     }
    //   }

    //   // 计算光标的大小及位置
    //   for (let itemEL of curElmentArr) {
    //     if (!!itemEL && Object.keys(itemEL).length > 0 && itemEL.metrics?.height! > 0) {
    //       cursorHeight = itemEL.metrics?.height! + 8
    //       break
    //     } else {
    //       cursorHeight = editorOption.defaultFontlineHeight! + 8
    //     }
    //   }
    //   cursorPosStartY =
    //     currentPaper.height! * page + editorOption.pageGap! * page + cursorPosStartY - cursorHeight - curRow.ascent! / 2 + 4

    //   // 保存鼠标定位前后的元素
    //   console.log('鼠标定位前后的元素', curElmentArr)
    //   this.editor.setCursorElement(curElmentArr)
    // } else {
    //   if (y <= headerZoneSize || y - headerZoneSize < diffNum) {
    //     zone = EditorZone.HEADER
    //     cursorPosStartY = pos.headerOffsetY
    //   }
    //   if (y > footerZoneSize && y - footerZoneSize > diffNum && y <= currentPaper.height!) {
    //     zone = EditorZone.FOOTER
    //     cursorPosStartY = pos.footerOffsetY
    //   }
    //   cursorPosStartX = x
    //   cursorPosStartY = currentPaper.height! * page + editorOption.pageGap! * page + y
    // }

    // // 返回鼠标的位置
    // return {
    //   x: cursorPosStartX,
    //   y: cursorPosStartY,
    //   h: cursorHeight,
    //   page,
    //   zone,
    // }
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
            if (!!cursorRecordData.prevEl.id && cursorRecordData.prevEl.id == rowData[i].id) {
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
            } else if (!!cursorRecordData.nxetEl.id && cursorRecordData.nxetEl.id == rowData[i].id) {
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
      cursorRecordData: ICursorRecordData = editor.getcursorRecordData(), // 所有canvas编辑器的配置项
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
    if (payload.prevEl!.id) {
      prevElIndex = elementArr.findIndex((item: any) => item.id === payload.prevEl!.id)
      if (!payload.prevEl!.type) {
        cursorElement.inheritedStyle = cursorRecordData.prevEl
      }
    }
    // 判断鼠标后元素id是否存在
    if (payload.nxetEl!.id) {
      nxetElIndex = elementArr.findIndex((item: any) => item.id === payload.nxetEl!.id)
    }
    if (payload.prevEl!.id) {
      cursorElement.elementIndex = prevElIndex + 1
      //判断是否在组件内
      if (cursorRecordData.prevEl!.controlType === CONTROL_TYPE.TYPE2) {
        //大括号中
        if (cursorRecordData.prevEl!.value == CONTROL_SYMBOL.CONTROL_TYPE_2[1]) {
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
          cursorElement.inheritedStyle = cursorRecordData.prevEl!
        }
      } else if (cursorRecordData.prevEl!.controlType === CONTROL_TYPE.TYPE1) {
        //小括号中
        if (cursorRecordData.prevEl!.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1]) {
          // 在小括号后面，继承小括号前面的元素属性
          for (let index = prevElIndex; index >= 0; index--) {
            if (!elementArr[index].type) {
              cursorElement.inheritedStyle = elementArr[index]
              break
            }
          }
        } else {
          cursorElement.optionsType = CONTROL_TYPE.TYPE1
          cursorElement.inComponent = true
          cursorElement.inheritedStyle = cursorRecordData.prevEl!
        }
      } else if (cursorRecordData.prevEl!.value == WRAP && cursorRecordData.nxetEl!.value != WRAP) {
        // 换行符，继承后一个元素
        if (payload.nxetEl!.id) {
          let nxetElIndex = elementArr.findIndex((item: any) => item.id === payload.nxetEl!.id)
          cursorElement.elementIndex = nxetElIndex
          cursorRecordData.nxetEl! = elementArr[nxetElIndex]
          // 判断后一个元素是否是组件，不是组件继承
          if (
            cursorRecordData.nxetEl!.controlType != CONTROL_TYPE.TYPE2 &&
            cursorRecordData.nxetEl!.controlType != CONTROL_TYPE.TYPE1
          ) {
            cursorElement.inheritedStyle = cursorRecordData.nxetEl!
          }
        } else {
          cursorElement.inheritedStyle = cursorRecordData.prevEl!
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
          cursorElement.inheritedStyle = cursorRecordData.prevEl!
        }
        // 非组件||非换行符，继承前一个元素
      }
    } else if (payload.nxetEl!.id) {
      cursorElement.elementIndex = nxetElIndex
      // 判断后一个元素是否是组件，不是组件继承
      if (!cursorRecordData.nxetEl!.type) {
        cursorElement.inheritedStyle = cursorRecordData.nxetEl!
      }
    }
    this.editor.setCursorElement(cursorElement)
  }
}
