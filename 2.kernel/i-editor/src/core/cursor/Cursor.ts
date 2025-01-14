/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-13 18:22:19
 * @FilePath: \webapp\2.kernel\i-editor\src\core\cursor\Cursor.ts
 * @Description: 计算相关的位置以及配置变化
 */
import Editor from '../Editor'
import { CanvasEvent } from '../event/CanvasEvent'
import { Size } from '../frame/Size'
import { Position } from '../position/Position'
import { IElement, IElementList, IRowList } from '../../interface/IElementList'
import { IEditorOption } from '../../interface/IEditor'
import { ICurrentPaper } from '../../interface/IPaperConfig'
import { IPosition } from '../../interface/IPosition'
import { EditorZone } from '../../dataset/enum/Editor'

export class Cursor {
  private editor: Editor
  private canvasEvent: CanvasEvent
  private elementList: IElementList
  private size: Size
  private position: Position

  constructor(editor: Editor, canvasEvent: CanvasEvent) {
    ;(this.editor = editor),
      (this.elementList = this.editor.getElementList()),
      (this.size = editor.getSize()),
      (this.position = editor.getPosition()),
      (this.canvasEvent = canvasEvent)
  }

  /**
   * 获取坐标所在的元素的位置
   *
   * @param x 鼠标触发X轴的位置
   * @param y 鼠标触发Y轴的位置
   * @param page 鼠标触发的那个页面
   * @param isPrecise 通过鼠标的位置，是否定精准定位到某个元素
   */
  public getCursorPosition(x: number, y: number, page: number, isPrecise: boolean = true) {
    // 初始化数据
    let zone: string = EditorZone.BODY,
      pos: IPosition = this.position.startPosition(),
      editorOption: IEditorOption = this.size.getScaleEditorOption(),
      currentPaper: ICurrentPaper = editorOption.currentPaper!,
      elementList: IElementList = this.elementList,
      rowList: IRowList[] = elementList.body?.pageElmentList![page]!,
      diffNum: number = editorOption.defaultFontlineHeight! / 2, // 光标触发位置在两行之间，通过差值判断在哪一行，和那行差值越小，决定在哪一行
      headerZoneSize: number = pos.bodyOffsetY, // 判断光标在不在页眉的区间
      footerZoneSize: number = pos.footerOffsetY, // 判断光标在不在页脚的区间
      cursorPosX: number = pos.bodyOffsetX, // 光标开始计算的X轴起点位置， 默认为最左侧
      cursorPosY: number = pos.bodyOffsetY, // 光标开始计算的Y轴起点位置， 默认为正文的起点
      cursorHeight: number = 20, // 光标的高度
      curRow: IRowList = {}, // 精准到那一行
      curElment: IElement = {}, // 精准到哪一个元素
      curElmentRowCol: number[] = [], // 精准那一个元素多少行，行当中的那一个位置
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
    if (precise && !!rowList && rowList.length > 0) {
      // 查找是在哪一行，行的位置即为光标Y轴的位置
      for (let i: number = 0; i < rowList.length; i++) {
        let itemRow: IRowList = rowList[i],
          itemRowHeight: number = itemRow.height! > 0 ? itemRow.height! + itemRow.ascent! : 0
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
        curElmentRowCol = [i]
      }

      // 从确定的行中，找某一个具体的元素， 具体元素X轴的位置即为光标X轴的位置
      // 如果光标触发的位置，小于等于最左侧的边界值，直接定位到最左侧边界值的位置
      // 如果光标触发的位置，大于等于最右侧的边界值，直接定位到最右侧边界值的位置
      if (x > cursorPosX) {
        if (!!curRow.elementList && curRow.elementList.length > 0) {
          for (let j: number = 0; j < curRow.elementList.length; j++) {
            let itemElWidth: number = curRow.elementList[j].metrics?.width!
            cursorPosX += itemElWidth

            if (x <= cursorPosX) {
              if (cursorPosX - x < itemElWidth / 2) {
                curElment = curRow.elementList[j]
                curElmentRowCol.push(j)
              } else {
                curElment = curRow.elementList[j - 1]
                cursorPosX = cursorPosX - itemElWidth
                curElmentRowCol.push(j - 1)
              }
              break
            } else {
              if (j + 1 === curRow.elementList.length) {
                curElment = curRow.elementList[j]
                curElmentRowCol.push(j)
              }
            }
          }
        }
      }

      if (!!curElment) {
        cursorHeight = curElment.metrics?.height! + 8
        this.editor.setCursorElement(curElmentRowCol)
      }
      cursorPosY = currentPaper.height! * page + editorOption.pageGap! * page + cursorPosY - cursorHeight - curRow.ascent! / 2 + 4
    } else {
      cursorPosX = x
      cursorPosY = currentPaper.height! * page + editorOption.pageGap! * page + y
    }

    return {
      x: cursorPosX,
      y: cursorPosY,
      h: cursorHeight,
      page,
      zone,
    }
  }

  /**
   * 通过textarea聚焦绑定输入事件
   *
   * @param x 鼠标触发X轴的位置
   * @param y 鼠标触发Y轴的位置
   */
  public getTextareaFocus(x: number, y: number) {
    let textareaEl: HTMLTextAreaElement | null = document.querySelector('.editor-textarea')
    if (!!textareaEl) {
      textareaEl.style.top = y - 30 + 'px'
      textareaEl.style.left = x + 'px'
      textareaEl.innerText = ''
      textareaEl.focus()

      // 事件
      // 监听textarea的输入事件
      textareaEl.addEventListener('input', this.input.bind(this))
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
   * 输入事件
   *
   * @param evt 输入事件
   */
  public input(evt: Event) {
    setTimeout(() => {
      const data = (<InputEvent>evt).data
      if (!data || this.canvasEvent.getIsCompositing()) return
      this.canvasEvent.input(data)
    }, 0)
  }
}
