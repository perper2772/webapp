/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-09 16:12:34
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputePageElmentList.ts
 * @Description: 计算分页情况下正文每一页绘制的数据
 */
import Editor from '../Editor'
import { Position } from '../position/Position'
import { IPosition } from '../../interface/IPosition'
import { IRowList, IElementList } from '../../interface/IElementList'

export class ComputePageElmentList {
  private editor: Editor
  private position: Position

  constructor(editor: Editor) {
    this.editor = editor
    this.position = editor.getPosition()
  }

  /**
   * 计算每行的数据
   */
  public computedPageData(isPagingMode: boolean) {
    let elementList: IElementList = this.editor.getElementList(),
      position: IPosition = this.position.startPosition(),
      bodyRowList: IRowList[] = elementList.body?.rowList!,
      pageElmentList: IRowList[][] = elementList.body?.pageElmentList!

    // 判断是否分页
    if (isPagingMode) {
      // 分页情况
      let pageHeight: number = 0,
        pageElment: IRowList[] = []
      // 计算每一页的element数据，并把每一页放到同一个数组中
      if (bodyRowList.length > 0) {
        for (let i: number = 0; i < bodyRowList.length; i++) {
          // 注意: 第一行的时候少叠加一个上升或者下降距离(两个值都是相等的)
          //       当前行高度为0，代表不占位置的换行符(\n)，则不进行绘制, 也不计算到页面高度之中
          let row: IRowList = bodyRowList[i],
            itemHeight: number = row.height! > 0 ? row.height! + row.descent! + (i > 0 ? row.ascent! : 0) : 0
          let special = row.elementList?.find((item: any) => item.type === 'table') as any

          // 表格特殊处理，表格高度超过一页的高度，则表格拆分到多页中绘制
          if (special && pageHeight + itemHeight > position.bodyHeight) {
            let containTableData = JSON.parse(JSON.stringify(row)) // 克隆数据
            containTableData.elementList.length = 0 // 清除数据
            if (row.elementList && row.elementList?.length == 1) {
            } else {
              for (let i = 0; i < (row.elementList ? row.elementList?.length : 0); i++) {
                // 表格特殊处理
                if (row.elementList && row.elementList[i].type === 'table') {
                  console.log('表格：', row.elementList[i])
                  let activeSheet = JSON.parse(JSON.stringify(row.elementList[i])) // 当前表格数据
                  activeSheet.trArr.length = 0 // 清空预置表格数据
                  activeSheet.columnHeights.length = 0 // 清空预置表格数据
                  activeSheet.mergedCells = [] // 初始化 mergedCells

                  /*
                   * 计算表格高度
                   * 表格高度 = 所有列的高度之和
                   * 表格剩余高度 = 当前页面的高度 - 已绘制的高度
                   * 表格剩余高度 > 0 则当前行数据放到当前页面绘制，否则放到下一页绘制
                   *
                   */
                  for (let j = 0; j < row.elementList[i].columnHeights.length; j++) {
                    let columnHeight = row.elementList[i].columnHeights[j]
                    if (pageHeight + columnHeight <= position.bodyHeight) {
                      /*根据  rowList中的数据  计算剩余高度，如果剩余高度足够一行文字的高度，则当前行数据放到当前页面绘制，否则放到下一页绘制*/
                      pageHeight += columnHeight
                      activeSheet.columnHeights.push(columnHeight) // 表格数据放到当前页中绘制
                      activeSheet.trArr.push(row.elementList[i].trArr[j]) // 表格数据放到当前页中绘制
                      // 处理 mergedCells
                      if (row.elementList[i].mergedCells) {
                        for (let merge of row.elementList[i].mergedCells) {
                          if (merge[0] <= j && merge[1] >= j) {
                            activeSheet.mergedCells.push(merge)
                          }
                        }
                      }
                    } //else  if (position.bodyHeight - pageHeight > 16) {
                    //   // 拆分文字
                    //   /* 当前表格行数据  本页放不下，则计算剩余高度，如果剩余高度大于默认字体大小16.则继续绘制，否则换页
                    //   *第一次获取trArr[j]每个json对象 中第一行并塞入新trArr数据中，第二次获取trArr[j]每个json对象 中第二行并塞入新trArr数据中，依次类推。如果每一行rowList[index].height累加后的高度 大于 residualHeight，数据放到下一页绘制
                    //   *
                    //   */
                    //   /*剩余高度根据当前行中每个单元格每行文字的高度来计算，trArr[j]数据结构为 */
                    //   /* row.elementList[i].trArr[j]数据结构
                    //        [
                    //          {
                    //            style: '',
                    //            serial: '1',
                    //            value: '1',
                    //            borderPosition: [],
                    //            rowList: [
                    //              {
                    //                ascent: 6,
                    //                descent: 6,
                    //                elementList: [{
                    //                  fontFamily: "SimSun",
                    //                  fontSize: 24,
                    //                  metrics: { width: 24, height: 24, ascent: 6, descent: 6 },
                    //                  style: "24px SimSun",
                    //                  value: "拆",
                    //                }],//文字数据结构，
                    //                height: 24, //根据 每行最高高度
                    //                width: 96,
                    //              }//每一行文字数据结构，
                    //              {
                    //                ascent: 6,
                    //                descent: 6,
                    //                elementList: [{
                    //                  fontFamily: "SimSun",
                    //                  fontSize: 24,
                    //                  metrics: { width: 24, height: 24, ascent: 6, descent: 6 },
                    //                  style: "24px SimSun",
                    //                  value: "2",
                    //                }],//文字数据结构，
                    //                height: 24, //根据 每行最高高度
                    //                width: 96,
                    //              }//每一行文字数据结构，
                    //            ],
                    //            tdVal: [
                    //              { value: '拆', fontSize: 24, fontFamily: 'SimSun' },
                    //              { value: '2', fontSize: 24, fontFamily: 'SimSun' },
                    //            ],
                    //          }
                    //        ]

                    //   */

                    //   let containerHeight = position.bodyHeight - pageHeight; // 剩余高度
                    //   let mockTableTrArr = JSON.parse(JSON.stringify(row.elementList[i].trArr[j]))
                    //   console.log("mockTableTrArr:",mockTableTrArr);

                    //   let maximumRows = 0
                    //   let currentLineHeight = 0
                    //   for (const element of mockTableTrArr) {
                    //     if (element.rowList.length > maximumRows) {
                    //       maximumRows = element.rowList.length  // 获取单元格最多行
                    //       element.rowList.length = 0 //清空每一行数据，通过计算 重新添加每一行数据
                    //     }
                    //   }
                    //   // 外循环单元格中的最多行
                    //   for (let h = 0; h < maximumRows; h++) {
                    //     let supremeCharacter = row.elementList[i].trArr[j].reduce((acc: number, currVal: any) =>
                    //       acc < (currVal.rowList[h] ? currVal.rowList[h].height : 0) ? currVal.rowList[h].height : acc, 0) // 表格的高度
                    //     console.log('supremeCharacter', supremeCharacter);
                    //     containerHeight -= supremeCharacter // 剩余高度，减去单元格中每行高度。
                    //     if (containerHeight > 0) {
                    //       // 内循环单元格
                    //       currentLineHeight += supremeCharacter
                    //       for (let g = 0; g < row.elementList[i].trArr[j].length; g++) {
                    //         mockTableTrArr[g].rowList.push(row.elementList[i].trArr[j][g].rowList[h])
                    //       }
                    //     } else {
                    //       activeSheet.trArr.push(mockTableTrArr)
                    //       activeSheet.columnHeights.push(currentLineHeight); // 表格数据放到当前页中绘制
                    //       activeSheet.height = activeSheet.columnHeights.reduce((acc: number, currVal: number) => acc + currVal, 0) // 表格的高度
                    //       activeSheet.metrics.height = activeSheet.height
                    //       containTableData.elementList.push(activeSheet); // 表格数据放到当前页中绘制
                    //       containTableData.height = activeSheet.height
                    //       pageElment.push(containTableData);
                    //       pageElmentList.push(pageElment);
                    //       // pageHeight = columnHeight;
                    //       pageHeight = 0;
                    //       pageElment = [];
                    //       // containTableData = JSON.parse(JSON.stringify(row)); // 克隆数据
                    //       // activeSheet = JSON.parse(JSON.stringify(row.elementList[i]));
                    //       containTableData.elementList.length = 0; // 清除数据
                    //       activeSheet.trArr.length = 0; // 清空预置表格数据
                    //       activeSheet.columnHeights.length = 0; // 清空预置表格数据
                    //       // activeSheet.columnHeights.push(columnHeight); // 表格数据放到当前页中绘制
                    //       currentLineHeight = 0 // 表格高度重置为0
                    //       containerHeight = position.bodyHeight// 表格高度重置为最高
                    //       currentLineHeight += supremeCharacter
                    //       for (let g = 0; g < row.elementList[i].trArr[j].length; g++) {
                    //         mockTableTrArr[g].rowList.push(row.elementList[i].trArr[j][g].rowList[h])
                    //       }
                    //     }
                    //   }
                    // }
                    else {
                      // 当前行数据放到下一页绘制
                      //处理表格总高度
                      activeSheet.height = activeSheet.columnHeights.reduce((acc: number, currVal: number) => acc + currVal, 0) // 表格的高度
                      activeSheet.metrics.height = activeSheet.height
                      containTableData.elementList.push(activeSheet) // 表格数据放到当前页中绘制
                      containTableData.height = activeSheet.height
                      pageElment.push(containTableData)
                      pageElmentList.push(pageElment)
                      pageHeight = columnHeight
                      pageElment = []
                      containTableData = JSON.parse(JSON.stringify(row)) // 克隆数据
                      activeSheet = JSON.parse(JSON.stringify(row.elementList[i]))
                      containTableData.elementList.length = 0 // 清除数据
                      activeSheet.trArr.length = 0 // 清空预置表格数据
                      activeSheet.columnHeights.length = 0 // 清空预置表格数据
                      activeSheet.mergedCells = [] // 初始化 mergedCells
                      activeSheet.columnHeights.push(columnHeight) // 表格数据放到当前页中绘制
                      activeSheet.trArr.push(row.elementList[i].trArr[j]) // 表格数据放到当前页中绘制
                    }
                  }
                  //处理表格总高度
                  activeSheet.height = activeSheet.columnHeights.reduce((acc: number, currVal: number) => acc + currVal, 0) // 表格的高度
                  activeSheet.metrics.height = activeSheet.height
                  // 添加最后一页的数据
                  containTableData.elementList.push(activeSheet) // 表格数据放到当前页中绘制
                  containTableData.height = activeSheet.height // 表格的高度
                  pageElment.push(containTableData)
                  // pageHeight = 0;
                } else {
                }
              }
            }
          } else {
            if (pageHeight + itemHeight <= position.bodyHeight) {
              pageElment.push(row)
              pageHeight += itemHeight
              if (bodyRowList.indexOf(row) === bodyRowList.length - 1) {
                pageElmentList.push(pageElment)
              }
            } else {
              pageElmentList.push(pageElment)
              pageHeight = itemHeight
              pageElment = []
              pageElment.push(row)
            }
          }
        }
      }
    } else {
      // 连页情况
      pageElmentList.push(bodyRowList)
    }
  }
}
