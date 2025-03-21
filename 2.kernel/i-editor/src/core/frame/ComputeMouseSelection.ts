/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-03-21 18:33:51
 * @FilePath: \webapp\2.kernel\i-editor\src\core\frame\ComputeMouseSelection.ts
 * @Description: 计算鼠标选区的内容
 */
import { ICursorRecordData, IMouseDowanStartData } from '../../interface/IEditor'
import { IElement, IElementList, IRowList } from '../../interface/IElementList'
import Editor from '../Editor'

export class ComputeMouseSelection {
  private editor: Editor

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 计算鼠标移动选区的元素
   */
  public render(payload: any): any {
    let startMouseData: IMouseDowanStartData = this.editor.getMouseDowanStartData(),
      endMouseData: IMouseDowanStartData = payload,
      elementList: IElementList = this.editor.getElementList(),
      zone: string = this.editor.getEditorZone(),
      curZoneElmentList = elementList[zone].elementList,
      { offsetX, minTopBottomMargin, headerHeight, bodyHeight } = this.editor.getPosition().startPosition(),
      innerWidth: number = this.editor.getSize().getInnerWidth(),
      selectionRowlist: IRowList[] = [],
      selectionELidArr: string[] = [],
      locCategory: any = {},
      bol: boolean = true,
      startY: number = 0, // y轴的起点
      endY: number = 0, // y轴的结束点
      startX: number = 0, // x轴的起点
      endX: number = 0, // x轴的结束的点
      startPage: number = 0, // 开始页
      endPage: number = 0, // 结束页
      pagePeakLoc: any = {
        topStartLoc: {
          x: offsetX,
          y: minTopBottomMargin + headerHeight,
        },
        topEndLoc: {
          x: offsetX + innerWidth,
          y: minTopBottomMargin + headerHeight,
        },
        bottomStartLoc: {
          x: offsetX,
          y: minTopBottomMargin + headerHeight + bodyHeight,
        },
        bottomEndLoc: {
          x: offsetX + innerWidth,
          y: minTopBottomMargin + headerHeight + bodyHeight,
        },
      },
      cursorRecordData: ICursorRecordData = this.editor.getcursorRecordData(),
      currentElement = this.editor
        .getCursor()
        .mousePosition({ page: endMouseData.page, x: endMouseData.loc.x, y: endMouseData.loc.y }).currentElement,
      startElId: string =
        !!cursorRecordData.prevEl && cursorRecordData.prevEl.id ? cursorRecordData.prevEl.id! : cursorRecordData.nxetEl?.id!,
      endElId: string = !!currentElement && currentElement!.id! ? currentElement!.id! : ''

    // if (!curZoneRowlist.length) return
    console.log(111111111, this.findElementsBetweenIds(curZoneElmentList, startElId, endElId))
    if (!startElId || !endElId) return
    // this.editor.setSelectionELidArr(this.findElementsBetweenIds(curZoneElmentList, startElId,endElId))

    // console.log(startMouseData.loc, endMouseData.loc)
    // 水平移动‌：deltaX > 0 向右），deltaX < 0 向左）
    // ‌垂直移动‌：deltaY > 0 向下），deltaY < 0 向上）
    // 计算移动差值
    // const deltaX: number = startMouseData.loc.x - endMouseData.loc.x,
    //       deltaY: number = endMouseData.loc.y - startMouseData.loc.y

    // if(deltaY>=0){
    //   if(deltaX>0){
    //     console.log('左下移动')
    //   }else{
    //     console.log('右下移动')
    //   }
    // }else{
    //   if(deltaX>0){
    //     console.log('左上移动')
    //   }else{
    //     console.log('右上移动')
    //   }
    // }

    // console.log(deltaX, deltaY)
    // 确定y轴的起始点和结束点, x轴的起始点和结束点，以及开始页和结束页
    // 移动的鼠标页数三种情况
    // 1、按下的页数，> 鼠标移动的页数， 鼠标的位置即为开始位置，
    // 2、按下的页数，< 鼠标移动的页数， 鼠标的位置即为结束位置，
    // 3、两个页数相等，对比两个位置，那一个为开始位置，那一个为结束位置
    // if(startMouseData.page! === endMouseData.page!){
    //   // 情况3
    //   locCategory.startPage = startMouseData.page
    //   locCategory.endPage = endMouseData.page

    //   // 计算移动差值
    //   const deltaX: number = startMouseData.loc.x - endMouseData.loc.x,
    //         deltaY: number = endMouseData.loc.y - startMouseData.loc.y
    //   if(deltaX>0){
    //     console.log('左移动')
    //   }else{
    //     console.log('右移动')
    //   }
    //   // if(deltaY>=0){
    //   //   if(deltaX>0){
    //   //     console.log('左下移动')
    //   //   }else{
    //   //     console.log('右下移动')
    //   //   }
    //   // }else{
    //   //   if(deltaX>0){
    //   //     console.log('左上移动')
    //   //   }else{
    //   //     console.log('右上移动')
    //   //   }
    //   // }
    // }else
    // if(startMouseData.page! <= endMouseData.page!){
    //   // 情况2
    //   locCategory.startLoc = startMouseData.loc
    //   locCategory.endLoc = endMouseData.loc
    //   locCategory.startPage = startMouseData.page
    //   locCategory.endPage = endMouseData.page
    // }else if(startMouseData.page! > endMouseData.page!){
    //   // 情况1
    //   locCategory.startLoc = endMouseData.loc
    //   locCategory.endLoc = startMouseData.loc
    //   locCategory.startPage = endMouseData.page
    //   locCategory.endPage = startMouseData.page
    // }
    // console.log(5555555555, locCategory)

    // for(let itemRow of curZoneRowlist){
    //   if(itemRow.renderCoordinate.endPage){

    //   }
    // }

    // 判罚哪一个位置作为起点计算光标区域的起点
    // if (startMouseData.page != endMouseData.page) {
    //   bol = startMouseData.page! < endMouseData.page!
    // } else {
    //   bol = startMouseData.loc.y <= endMouseData.loc.y
    // }
    // locCategory = {
    //   startLoc: bol ? startMouseData : endMouseData,
    //   endLoc: bol ? endMouseData : startMouseData,
    // }

    // 从选中的行中，找到具体的元素
    // console.log('计算选区的元素内容', selectionRowlist)
    // if (!!selectionRowlist.length) {
    //   let maxX: number = Math.max(locCategory.startLoc.loc.x, locCategory.endLoc.loc.x),
    //     minX: number = Math.min(locCategory.startLoc.loc.x, locCategory.endLoc.loc.x),
    //     width: number = 0

    //   for (let rowIndex: number = 0; rowIndex < selectionRowlist.length; rowIndex++) {
    //     width = 0

    //     let curRowElementList: IElement[] = selectionRowlist[rowIndex].elementList!
    //     if (!!curRowElementList.length) {
    //       for (let i: number = 0; i < curRowElementList.length; i++) {
    //         let itemEl: IElement = curRowElementList[i]

    //         // 元素id不存在，返回执行下一次循环
    //         if (!itemEl.hasOwnProperty('id') || !itemEl.id) {
    //           continue
    //         }

    //         // 选区第一行
    //         if (rowIndex == 0) {
    //           width += itemEl.metrics!.width!
    //           if (width > minX) selectionELidArr.push(itemEl.id)
    //         } else if (rowIndex == selectionRowlist.length - 1) {
    //           width += itemEl.metrics!.width!
    //           if (width < maxX) selectionELidArr.push(itemEl.id)
    //         } else {
    //           selectionELidArr.push(itemEl.id)
    //         }
    //       }
    //     }
    //   }
    //   console.log('计算选区的元素内容', selectionELidArr)
    //   this.editor.setSelectionELidArr(selectionELidArr)
    // }

    // 开始渲染
    // this.editor.render({
    //   isSetCursor: true,
    // })
  }

  /**
   * 返回的是x，y点在不在x1,y1,x2,y2点范围之内
   */
  public isPointInRect(x: number, y: number, x1: number, y1: number, x2: number, y2: number) {
    const left = Math.min(x1, x2),
      right = Math.max(x1, x2),
      bottom = Math.min(y1, y2),
      top = Math.max(y1, y2)
    return x >= left && x <= right && y >= bottom && y <= top
  }

  public findElementsBetweenIds(arr: any, id1: string, id2: string) {
    // 查找两个ID对应的索引
    // const indexA = arr.findIndex((item:any) => item.id === id1);
    // const indexB = arr.findIndex((item:any) => item.id === id2);

    // // 处理无效ID的情况
    // if (indexA === -1 || indexB === -1) return [];

    // // 确定索引范围
    // const [start, end] = [Math.min(indexA, indexB), Math.max(indexA, indexB)];

    // // 返回包含边界且映射的ID数组
    // return arr
    //   .slice(start, end + 1)
    //   .map((item:any) => item.id);

    // 查找两个ID对应的索引
    const index1 = arr.findIndex((item: any) => item.id === id1)
    const index2 = arr.findIndex((item: any) => item.id === id2)

    // 处理无效ID的情况
    if (index1 === -1 || index2 === -1) return []

    // 确定索引范围
    const startIndex = Math.min(index1, index2)
    const endIndex = Math.max(index1, index2)

    // 返回包含两个边界及其中间元素的数组
    return arr.slice(startIndex, endIndex + 1)
  }
}
