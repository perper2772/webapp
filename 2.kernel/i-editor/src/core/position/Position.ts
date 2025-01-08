/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-08 13:00:11
 * @FilePath: \webapp\2.kernel\i-editor\src\core\position\Position.ts
 * @Description: 计算相关的位置以及配置变化
 */
import Editor from '../Editor'
import { Size } from '../frame/Size'
import { IElement, IElementList, IRowList } from '../../interface/IElementList'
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
    // 初始化数据
    let zone: string = EditorZone.BODY,
      pos: IPosition = this.startPosition(),
      editorOption: IEditorOption = this.size.getScaleEditorOption(),
      currentPaper: ICurrentPaper = editorOption.currentPaper!,
      elementList: IElementList = this.elementList,
      rowList: IRowList[] = elementList.body?.pageElmentList![page]!,
      diffNum: number = editorOption.defaultFontlineHeight! / 2, // 光标触发位置在两行之间，通过差值判断在哪一行，和那行差值越小，决定在哪一行
      headerZoneSize: number = pos.headerHeight + pos.headerOffsetY, // 判断光标在不在页眉的区间
      footerZoneSize: number = pos.footerOffsetY, // 判断光标在不在页脚的区间
      cursorPosX: number = pos.bodyOffsetX, // 光标开始计算的X轴起点位置， 默认为最左侧
      cursorPosY: number = pos.bodyOffsetY, // 光标开始计算的Y轴起点位置， 默认为正文的起点
      cursorHeight: number = 20, // 光标的高度
      curRow: IRowList = {}, // 精准到那一行
      curElment: IElement = {}, // 精准到哪一个元素
      precise: boolean = !!isPrecise // 鼠标光标是否精准定位到某个元素

    // 判断光标触发的区域是在页眉，正文，还是页脚，默认状态下赋予正文
    // 1、如果y值小于页眉加上边距的和，触发区域一定在页眉; 如果大于页眉加上边距的和，但是差小于默认行高值的一半，认为是触发的页眉
    // 2、如果y值大于页眉加上边距加正文的和，触发区域一定在页脚; 如果大于页眉加上边距加正文的和，但是差大于默认行高值的一半，认为是触发的页脚
    // 3、除以上2种情况，则认为触发的正文
    if (y <= headerZoneSize || y - headerZoneSize < diffNum) {
      zone = EditorZone.HEADER
      rowList = elementList.header?.rowList!
      cursorPosY = pos.headerOffsetY
    }
    if (y > footerZoneSize && y - footerZoneSize > diffNum && y <= currentPaper.height!) {
      zone = EditorZone.FOOTER
      rowList = elementList.footer?.rowList!
      cursorPosY = pos.footerOffsetY
    }

    // 查找鼠标光标精准到那一个元素的后面
    if (precise) {
      // 查找是在哪一行，行的位置即为光标Y轴的位置
      for (let i: number = 0; i < rowList.length; i++) {
        // 1、第一行的时候不叠加上升距离
        // 2、不叠加换行符高度为零的
        let itemRow: IRowList = rowList[i],
          itemRowHeight: number = itemRow.height! > 0 ? itemRow.height! + itemRow.descent! + (i > 0 ? itemRow.ascent! : 0) : 0
        cursorPosY += itemRowHeight

        // 判断触发在那一行
        if (y <= cursorPosY && y >= cursorPosY - itemRowHeight) {
          curRow = itemRow
          break
        }
        // 如果查找到最后一行，没有查到，直接默认最后一行为当前行
        // 如果最后一行是一个高度为0的换行符， 默认最后一行为当前行的上一行
        if (i === rowList.length - 1 && cursorPosY <= y) {
          let isHeightZero: boolean = rowList[rowList.length - 1].height == 0
          curRow = rowList[rowList.length - (isHeightZero ? 2 : 1)]
        }
        // console.log(i);
      }

      // 从确定的行中，找某一个具体的元素， 具体元素X轴的位置即为光标X轴的位置
      // 如果光标触发的位置，小于等于最左侧的边界值，直接定位到最左侧边界值的位置
      if (x > cursorPosX) {
        if (!!curRow.elementList && curRow.elementList.length > 0) {
          for (let j: number = 0; j < curRow.elementList.length; j++) {
            let itemElWidth: number = curRow.elementList[j].metrics?.width!
            cursorPosX += itemElWidth

            if (x <= cursorPosX) {
              if (cursorPosX - x < itemElWidth / 2) {
                curElment = curRow.elementList[j]
              } else {
                curElment = curRow.elementList[j - 1]
                cursorPosX = cursorPosX - itemElWidth
              }
              if (!!curElment) {
                cursorHeight = curElment.metrics?.height! + curElment.metrics?.ascent!
              }
              break
            }
          }
        }
      }
      console.log('传入的参数：', x, y, page, isPrecise, '计算的参数：', cursorPosY, cursorPosX, curElment)
    }

    return {
      x: cursorPosX,
      y: currentPaper.height! * page + editorOption.pageGap! * page + cursorPosY - cursorHeight,
      h: cursorHeight,
      page,
      zone,
    }
  }
}
