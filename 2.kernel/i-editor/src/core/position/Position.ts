/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-07 18:52:04
 * @FilePath: \webapp\2.kernel\i-editor\src\core\position\Position.ts
 * @Description: 计算相关的位置以及配置变化
 */
import Editor from '../Editor'
import { Size } from '../frame/Size'
import { IElementList, IRowList } from '../../interface/IElementList'
import { IEditorOption } from '../../interface/IEditor'
import { ICurrentPaper, IPaperOption } from '../../interface/IPaperConfig'
import { IPosition } from '../../interface/IPosition'
import { EditorZone } from '../../dataset/enum/Editor'

export class Position {
  private editor: Editor
  private elementList: IElementList
  private size: Size

  constructor(editor: Editor) {
    ;(this.editor = editor), (this.elementList = this.editor.getElementList()), (this.size = editor.getSize())
  }

  /**
   * 页眉，正文，页脚 开始绘制的起点位置
   */
  public startPosition() {
    let elementList: IElementList = this.elementList,
      editorOption: IEditorOption = this.size.getScaleEditorOption(),
      { minTopBottomMargin, currentPaper } = editorOption,
      margin: IPaperOption = currentPaper?.margin!,
      height: number = this.size.getHeight(),
      offsetX: number = margin.marginLeft!,
      position: IPosition = {
        headerOffsetX: offsetX,
        headerOffsetY: minTopBottomMargin!,
        headerHeight: 0,
        bodyOffsetX: offsetX,
        bodyOffsetY: 0,
        bodyHeight: 0,
        footerOffsetX: offsetX,
        footerOffsetY: 0,
        footerHeight: 0,
      }

    if (elementList && Object.keys(elementList).length > 0) {
      // 计算页眉，正文，页脚占用的高度(指对应所有的容所占的高度)
      for (let key in elementList) {
        let rowList: IRowList[] = elementList[key]?.rowList
        if (!!rowList && rowList.length > 0) {
          for (let i: number = 0; i < rowList.length; i++) {
            // 注意: 第一行的时候少叠加一个上升或者下降距离(两个值都是相等的)
            //       当前行高度为0，代表不占位置的换行符(\n)，则不进行绘制, 也不计算到页面高度之中
            let row: IRowList = rowList[i],
              rowHeight: number = row.height! > 0 ? row.height! + row.descent! + (i > 0 ? row.ascent! : 0) : 0

            switch (key) {
              case EditorZone.HEADER:
                position.headerHeight += rowHeight!
                break
              case EditorZone.BODY:
                position.bodyHeight += rowHeight!
                break
              case EditorZone.FOOTER:
                position.footerHeight += rowHeight!
                break
            }
          }
        }
      }

      // 不管分页还是连页，页眉和页脚占用的高度原则都是一样的, 有没有超过上下设置的边界值， 没有超过则使用上下对应的边界值, 超过则使用本身的高度
      // 不管分页还是连页，页眉和正文绘制的起始点Y轴都一样的
      if (margin.marginTop! - minTopBottomMargin! > position.headerHeight) {
        position.headerHeight = margin.marginTop! - minTopBottomMargin!
      }
      if (margin.marginBottom! - minTopBottomMargin! > position.footerHeight) {
        position.footerHeight = margin.marginBottom! - minTopBottomMargin!
      }
      position.bodyOffsetY = position.headerHeight + minTopBottomMargin!

      // 分页和连页的情况， 正文的高度也是不一样
      if (this.editor.getIsPagingMode()) {
        // 分页情况
        position.bodyHeight = height - minTopBottomMargin! * 2 - position.headerHeight - position.footerHeight
      } else {
        // 连页情况
        position.bodyHeight = position.bodyHeight < height ? height : position.bodyHeight
      }

      // 分页和连页，页脚绘制的起始点Y轴逻辑原则都是一样
      position.footerOffsetY = height - margin.marginBottom!
    }
    return position
  }

  /**
   * 将相对于浏览器窗口的坐标转换成相对于页面canvas
   * */
  public toCanvas(e: any, canvas: HTMLCanvasElement) {
    let { left, top } = canvas.getBoundingClientRect()
    if (e.type == 'mousedown') {
      console.log(11111111111111, e, canvas.getBoundingClientRect())
    }
    return {
      x: e.clientX - left,
      y: e.clientY - top,
    }
  }

  /**
   * 获取坐标所在的元素的位置
   */
  public getCursorPosition(x: number, y: number, page: number, isPrecise: boolean = true) {
    // 判断光标触发的区域是在页眉，正文，还是页脚，默认状态下赋予正文
    // 1、如果y值小于页眉加上边距的和，触发区域一定在页眉; 如果大于页眉加上边距的和，但是差小于默认行高值的一半，认为是触发的页眉
    // 2、如果y值大于页眉加上边距加正文的和，触发区域一定在页脚; 如果大于页眉加上边距加正文的和，但是差大于默认行高值的一半，认为是触发的页脚
    // 3、除以上2种情况，则认为触发的正文
    let zone: string = EditorZone.BODY,
      pos: IPosition = this.startPosition(),
      editorOption: IEditorOption = this.size.getScaleEditorOption(),
      currentPaper: ICurrentPaper = editorOption.currentPaper!,
      elementList: IElementList = this.elementList,
      rowList: IRowList[] = elementList.body?.rowList!,
      diffNum: number = editorOption.defaultFontlineHeight! / 2,
      headerZoneSize: number = pos.headerHeight + pos.headerOffsetY,
      footerZoneSize: number = pos.footerOffsetY,
      startY: number = pos.bodyOffsetY, // 光标开始算的起点位置，默认为正文的起点
      curRow: IRowList = {}, // 精准到那一行
      precise: boolean = !!isPrecise // 鼠标光标是否精准定位到某个元素

    if (y <= headerZoneSize || y - headerZoneSize < diffNum) {
      zone = EditorZone.HEADER
      rowList = elementList.header?.rowList!
      startY = pos.headerOffsetY
    }
    if (y > footerZoneSize && y - footerZoneSize > diffNum && y <= currentPaper.height!) {
      zone = EditorZone.FOOTER
      rowList = elementList.footer?.rowList!
      startY = pos.footerOffsetY
    }

    // 查找鼠标光标精准到那一个元素的后面
    if (precise) {
      for (let i: number = 0; i < rowList.length; i++) {
        let itemRow: IRowList = rowList[i]
        startY += itemRow.height! + itemRow.descent! + (i > 0 ? itemRow.ascent! : 0)

        // 没有超过某一行， 判断是不是再行的范围之内
        // if(startY <= y && y <= ){

        // }

        // 超过触发行的位置，判断超过当前行多少，如果小于当前行的下降距离，则取当前行， 超过当前行的下降距离， 取下一行作为当前行
        if (startY > y) {
          curRow = startY - y <= itemRow.descent! ? itemRow : rowList[i + 1]
          break
        }

        // 如果查找到最后一行，没有查到，直接默认最后一行为当前行
        if (i === rowList.length - 1 && startY <= y) {
          curRow = rowList[rowList.length - 1]
        }
        // if (i === 5) {
        //   break;
        // }
        // console.log(i);
      }
      console.log(3333, y, startY, curRow)
    }

    return {
      x,
      y: currentPaper.height! * page + editorOption.pageGap! * page + y,
      page,
      zone,
    }
  }
}
