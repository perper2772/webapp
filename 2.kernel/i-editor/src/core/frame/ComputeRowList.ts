/*
 * @Author: actor
 * @Date: 2024-12-18 15:30:06
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-07-15 18:42:27
 * @FilePath: \wos-web\2.kernel\i-editor\src\core\frame\ComputeRowList.ts
 * @Description: 计算文本信息每一行的数据
 */
import { IComputeRowList } from '../../interface/IDraw'
import { IElement, IRowList, IMetrics } from '../../interface/IElementList'
import { WRAP, CONTROL_SYMBOL } from '../../dataset/constant/Common'
import { excludeAttrFn } from '../../utils/index'
import { generateRandomString } from '../../utils/generateMixed'
import Editor from '../Editor'
import { ElementType } from '../../dataset/enum/ElementType'

export class ComputeRowList {
  private editor: Editor
  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 计算表格相关数据
   * @param data 表格数据对象，包含表格的行数据和列数据等信息
   */
  public computeedTable(data: any) {
    // 遍历行数组
    for (let a = 0; a < data.trArr.length; a++) {
      // 遍历当前行的单元格数组
      for (let i: number = 0; i < data.trArr[a].length; i++) {
        // 初始化当前单元格的行列表为空数组
        data.trArr[a][i].rowList = []
        // 设置当前单元格的内部宽度，如果不存在则计算得出
        data.trArr[a][i].innerWidth =
          this.computeCellWidth(i, data.trArr[a][i].col ? i + data.trArr[a][i].col - 1 : i, data.cols) - 2
        // 渲染当前单元格的行列表
        this.editor.getComputedRowList().render(data.trArr[a][i])
        // 计算当前单元格的内部高度
        // let innerHeight = this.computeCellHeight(data.trArr[a][i])
        // 更新当前行的高度，如果当前单元格的高度大于当前行的高度，则更新
        // data.rows[a] = data.rows[a] > innerHeight ? data.rows[a] : innerHeight
      }
    }
    // 初始化表格的度量数据，高度为0,宽度为0
    data.metrics = {
      height: 0,
      width: 0,
    }
    // 计算表格的总高度，即所有行高度之和
    data.metrics!.height = data.rows.reduce((a: number, b: number) => a + b)
    // 计算表格的总宽度，即所有列宽度之和
    data.metrics!.width = data.cols.reduce((a: number, b: number) => a + b)
  }

  /**
   * 计算单元格高度
   *
   * 该方法用于计算给定行列表中所有行高度的总和，以确定单元格的高度
   * 主要用途是在表格布局或类似展示中，动态计算行高，以适应内容的变化
   *
   * @param tdList 包含行信息的列表，用于计算高度
   * @returns 返回所有行高度的总和
   */
  public computeCellHeight(tdList: IComputeRowList) {
    // 初始化单元格高度为0，用于累加各行的高度
    let innerHeight = 0
    // 遍历行列表，累加每行的高度
    for (const element of tdList.rowList) {
      innerHeight += element.height!
    }

    // 返回累加后的单元格高度
    return innerHeight
  }

  //计算单元格宽度
  public computeCellWidth(index: number, col: number, cols: number[]) {
    let innerWidth = 0 // 初始化单元格宽度
    let condition: boolean = false
    //是否合并单元格
    if (index != col) {
      for (let i = 0; i < cols.length; i++) {
        if (i == col) {
          /*  判断是否合并索引末尾，在末尾就添加宽度后，停止循环
           */
          innerWidth += cols[i]
          condition = false
          break
        } else if (i == index) {
          //判断是否合并索引开始，开始计算，累加宽度
          condition = true
          innerWidth += cols[i]
        } else if (condition) {
          // 累加计算 继续累加
          innerWidth += cols[i]
        }
      }
    } else {
      //不是合并单元格，只有一个索引
      innerWidth = cols[index]
    }
    return innerWidth
  }

  //设置数据
  public setTemplateData(element: IElement) {
    let TemplateData = {
      value: '',
      id: '',
      metrics: {},
    }
    TemplateData = JSON.parse(JSON.stringify(element))
    TemplateData.value = ''
    TemplateData.id = ''
    TemplateData.metrics = {}
    return TemplateData
  }

  /**
   * 计算每行的数据
   * 注意：
   * 1、在计算每一行的数据，每一个字，图片，表格等看作一个元素来计算，没有超过一行的宽度则放在一起
   * 2、计算表格中的文字，图片信息等等， 计算每行的数据是看有没有超过列的宽度，超高列的高度后，则需要改变列高
   * 3、如果是固定列高，信息超过列高需要动态生成一列跟随其后，超过的信息放到生成列中
   * 3、遇到换行符， 每一个换行符占用一行的数据（需要主要的是换行符占不占用高度的问题）
   *
   * @param payload 需要计算行的数据
   * @param innerWidth 占用的宽度
   * @param elementList 计算的元素列表
   * @param rowList 当前行的元素
   */
  public render(payload: IComputeRowList) {
    let { innerWidth, elementList, rowList = [] } = payload,
      // currentData: IElement = {}, // 当前需要处理的数据
      TemplateData: IElement = {} // 模板数据

    // 记录控件的信息，用于连续相同控件的内容有没有小于控件的最小宽度
    let recordComputedSomeMinWdthControlId: string = '', // 记录出现控件的id（小括号）
      recordControlMinWidthFullWidth: number = 0 // 记录控件实际内容占用的宽度（小括号）

    // 记录控件的信息，用于连续相同控件的内容有没有超过控件的最大宽度
    let recordComputedSomeMaxWdthControlId: string = '', // 记录出现控件的id（小括号）
      recordControlMaxWidthFullWidth: number = 0 // 记录控件实际内容占用的宽度（小括号）

    // 如果没有处理的数据，则直接返回
    if (!elementList || elementList.length <= 0) return
    // 初始化每一行的数据
    rowList.push({
      width: 0, // 行的宽度
      height: 0, // 行的高度（高度以当前行最大文本信息测量的高度为准）
      ascent: 0, // 上升的值
      elementList: [], // 行对应的文本信息
      // elementLists: [], // 渲染行对应的文本信息
    })

    // 循环文本信息进行计算处理
    for (let i: number = 0; i < elementList!.length; i++) {
      let element: IElement = elementList[i],
        // 创建一个HTML画布元素，用于测量文本宽度
        curRow: IRowList = rowList[rowList.length - 1], // 需要计算设置当前行的文本信息
        nextElement: IElement | null = elementList[i + 1], // 下一个元素
        prevElement: IElement | null = elementList[i - 1], // 上一个元素
        ascent: number = 0, // 当前元素的行间距里(行高倍数下的高度减去文字本身的高度， 上升和下降的距离的总和)
        nextElementIsSubOrSuper: boolean | undefined = !!nextElement && (nextElement.sub || nextElement.super), // 判断下一个元素是不是上标或者下标
        nextElementMeasureText: IMetrics = {}, // 存放下一个元素是上标或者下标测出来的文本信息
        isTmpldivideline: boolean = excludeAttrFn(element), // 多文书的分界线
        curRowLastElement: IElement | null = null, // 计算的当前行的最后一个元素
        isSplitMark: boolean = false // 计算的当前行的元素是不是分割的标识（例如：换行符，多文书分界线，表格等）

      if (!!curRow && !!curRow.elementList && curRow.elementList.length > 0) {
        curRowLastElement = curRow.elementList![curRow.elementList.length - 1]
        isSplitMark =
          !!curRowLastElement &&
          (curRowLastElement.value === WRAP || excludeAttrFn(curRowLastElement) || curRowLastElement.type === ElementType.TABLE)
      }

      // 处理那些元素是临时占位符的元素， 临时占位符的元素是控制符号，需要计算出占位符的宽度
      if (element.value === CONTROL_SYMBOL.CONTROL_TYPE_1[1] || element.value === CONTROL_SYMBOL.CONTROL_TYPE_2[1]) {
        if (element.metrics && element.metrics.width !== undefined) {
          element.metrics.width = this.getPlaceholderWidth(prevElement, element, element.metrics.width)
        }
      }

      // 处理表格的数据
      if (!!element.type && element.type === ElementType.TABLE) {
        this.computeedTable(element)
        rowList.push({
          width: !!element.metrics! ? element.metrics!.width : 0,
          height: !!element.metrics! ? element.metrics!.height! : 0,
          surplusWidth: innerWidth - element.metrics!.width!,
          ascent,
          elementList: [element],
          // elementLists: [JSON.parse(JSON.stringify(element))],
        })
      } else {
        // 计算那些元素属于同一行的元素， 判断当前行是否能容纳
        // 1、多文书分界标识（tempIndex）直接占用一行, 表格直接占用一行, 当前行只有一个换行符的占一行
        // 2、计算的当前行末尾元素是换行符的时候，新的元素换行下一行
        // 2、如果遇到上标或者小标的元素， 附着上标和下标的元素，如果正好在上一行的结束位置，而上标和小标的的元素超过了一行的宽度， 需要把附着上标和下标的元素放到下一行去
        let curElementWidth: number = element.metrics!.width!,
          curElementHeight: number = element.metrics!.height!
        // 图片，选择框等等的宽度要随着scale的缩放大小而改变
        // if (!!element.type && element.type === ElementType.IMAGE) {
        //   curElementWidth = curElementWidth
        //   curElementHeight = curElementHeight
        // }

        // 如果元素的宽度存在，并且元素的值等于 CONTROL_TYPE_1 或 CONTROL_TYPE_2 的第二个符号
        if (
          (element.metrics!.width && element.value === CONTROL_SYMBOL.CONTROL_TYPE_1[0]) ||
          element.value === CONTROL_SYMBOL.CONTROL_TYPE_2[0]
        ) {
          element!.metrics!.defaultWidth = element!.metrics!.width
        }

        // 针对于小括号，大括号不此操作
        // 记录遍历连续相同的的小括号控件, 并在小括号最后一个元素保留控件内容的总宽度和最小宽度的之间的差值
        // 如果控件最后一个元素的位置+差值，都大于了绘制的内容宽度，则差值也随之减小，不能超过绘制的宽度，最小为0
        if (!!element.controlId && !!element.minWidth && element.minWidth > 0) {
          if (!!recordComputedSomeMinWdthControlId && recordComputedSomeMinWdthControlId == element.controlId) {
            recordControlMinWidthFullWidth += element.metrics?.width!

            if (!!element.value && element.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1]) {
              let diffNum: number = element.minWidth! - recordControlMinWidthFullWidth
              element.diffMinWidth = diffNum

              // 判断有没有超过整个绘制区域的宽度
              if (curRow.width! + element.metrics?.width! + diffNum > innerWidth) {
                element.diffMinWidth = innerWidth - curRow.width! - element.metrics?.width!
              }

              // 设置小括号最后的宽度
              if (!!element.diffMinWidth && element.diffMinWidth > 0) {
                curElementWidth += element.diffMinWidth
              } else {
                element.diffMinWidth = 0
              }
              recordComputedSomeMinWdthControlId = ''
              recordControlMinWidthFullWidth = 0
            }
          } else {
            recordComputedSomeMinWdthControlId = element.controlId!
            recordControlMinWidthFullWidth = element.metrics?.width!
          }
        } else {
          recordComputedSomeMinWdthControlId = ''
          recordControlMinWidthFullWidth = 0
        }

        // 记录遍历连续相同的的小括号控件, 判断内容有没有超过最大宽度值，超过最大宽度值的内容不再显示（宽度为0）
        if (
          !!element.controlId &&
          !!element.maxWidth &&
          element.maxWidth > 0 &&
          element?.value != CONTROL_SYMBOL.CONTROL_TYPE_1[1]
        ) {
          if (
            !!recordComputedSomeMaxWdthControlId &&
            recordComputedSomeMaxWdthControlId == element.controlId &&
            !!element.value &&
            element.value != CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
            (recordControlMaxWidthFullWidth >= element.maxWidth! ||
              innerWidth - curRow.width! - curElementWidth <= element.metrics?.width! ||
              curRow.width! + curElementWidth > innerWidth)
          ) {
            element.metrics!.isZeroWidth = true
            curElementWidth = 0
          } else {
            recordComputedSomeMaxWdthControlId = element.controlId!
            recordControlMaxWidthFullWidth += element.metrics?.width!
            if (element.metrics!.hasOwnProperty('isZeroWidth')) {
              delete element.metrics!.isZeroWidth
            }
          }
        } else {
          recordComputedSomeMaxWdthControlId = ''
          recordControlMaxWidthFullWidth = 0
          if (!!element.metrics!.hasOwnProperty('isZeroWidth')) {
            delete element.metrics!.isZeroWidth
          }
        }

        // 计算一行的内容
        if (
          (isTmpldivideline && curRowLastElement) ||
          isSplitMark ||
          curRow.width! + curElementWidth > innerWidth ||
          (!!nextElementIsSubOrSuper && curRow.width! + curElementWidth + nextElementMeasureText.width! > innerWidth)
        ) {
          if (
            (element.metrics!.width && element.value === CONTROL_SYMBOL.CONTROL_TYPE_1[1]) ||
            element.value === CONTROL_SYMBOL.CONTROL_TYPE_2[1]
          ) {
            // 计算剩余的宽度
            let surplus: number = innerWidth - curRow.width! // 剩余的宽度
            // 确定默认值，如果存在则使用 defaultValue，否则使用 placeholder
            let defaultValue: string = !!element.defaultValue ? element.defaultValue! : element.placeholder! // 默认值
            // 用于存放剩余的文本信息
            let measureTexts: IElement = JSON.parse(JSON.stringify(element)) // 存放剩余的文本信息
            measureTexts.bold = true

            // 遍历默认值的每个字符
            for (let row of defaultValue) {
              // 获取文本的样式
              measureTexts.value = row
              // 设置文本样式
              // 测量文本的宽度
              measureTexts = this.editor.getComputeElment().render(measureTexts) // 返回的是scale放大或者缩小下行间距为1测量的文本信息
              // 如果剩余的宽度大于当前字符的宽度
              if (surplus > measureTexts.metrics!.width!) {
                // 减去当前字符的宽度
                surplus -= measureTexts.metrics!.width!
                prevElement!.metrics!.defaultWidth! += measureTexts.metrics!.width!

                // 更新元素的宽度
                let elMesW: number = element.metrics!.width! - measureTexts.metrics!.width!
                element.metrics!.width! = !!elMesW && elMesW >= 0 ? elMesW : element.metrics!.width!
              } else {
                // 结束循环
                break
              }
            }
            // 如果剩余宽度不足以显示下一个字符，重置模板数据
            TemplateData = this.setTemplateData(element)
            // 将当前元素添加到行列表中
            rowList.push({
              width: !!element.metrics! ? element.metrics!.width! : 0,
              height: !!element.metrics! ? curElementHeight : 0,
              surplusWidth: innerWidth - element.metrics!.width!,
              ascent: !!element.metrics! ? element.metrics!.ascent! : 0,
              elementList: [element],
              // elementLists: [JSON.parse(JSON.stringify(element))],
            })
          } else {
            // 如果不满足上述条件，重置模板数据并添加到行列表中
            // 初始化模版数据，模版数据用于判断  是否同时绘画的数据
            TemplateData = this.setTemplateData(element)
            // 将当前元素添加到行列表中
            rowList.push({
              width: !!element.metrics! ? curElementWidth : 0,
              height: !!element.metrics! ? curElementHeight : 0,
              surplusWidth: innerWidth - curElementWidth,
              ascent: !!element.metrics! ? element.metrics!.ascent! : 0,
              elementList: [element],
              // elementLists: [JSON.parse(JSON.stringify(element))],
            })
          }
        } else {
          //当前数据
          // currentData = this.setTemplateData(element)
          // 模版数据==当前数据，切不是[{}],  数据合并，放在一起绘画，否则放在一条数据中渲染(把相同属性的元素拼接在一起)
          // if (JSON.stringify(TemplateData) == JSON.stringify(currentData) && !element.type && !prevElement!.type) {
          //   // 判断当前行数据是否为空
          //   if (curRow.elementLists!.length > 0) {
          //     //数据合并
          //     curRow.elementLists![curRow.elementLists!.length - 1].value =
          //       `${curRow.elementLists![curRow.elementLists!.length - 1].value}${element.value}`
          //     //宽度合并 累加
          //     curRow.elementLists![curRow.elementLists!.length - 1].metrics!.width =
          //       curRow.elementLists![curRow.elementLists!.length - 1].metrics!.width! + curElementWidth
          //   } else {
          //     // 直接添加
          //     curRow.elementLists!.push(JSON.parse(JSON.stringify(element)))
          //   }
          // } else {
          //   //放在一条数据中
          //   curRow.elementLists!.push(JSON.parse(JSON.stringify(element)))
          //   TemplateData = this.setTemplateData(element) // 设置模板数据
          // }

          curRow.elementList!.push(element)
          curRow.width! += curElementWidth
          curRow.surplusWidth! = innerWidth - curRow.width!
          curRow.height = Math.max(curRow.height!, curElementHeight)
          // 分割线占一行的时候，取最小值
          if (curRow!.elementList![0].type == ElementType.SEPARATOR) {
            curRow.ascent = Math.min(curRow.ascent!, element.metrics!.ascent!)
          } else {
            curRow.ascent = Math.max(curRow.ascent!, element.metrics!.ascent!)
          }

          // 设置文本排列的方式
          if (element.textAlign) {
            curRow.textAlign = element.textAlign
          }
        }
      }
    }
  }
  /**
   * 获取占位符的宽度
   * 此函数根据前一个元素和当前元素的类型及其属性，计算出合适的占位符宽度
   * 它主要考虑了控制符号的类型，以及元素的度量信息和默认值
   *
   * @param preceding 前一个元素，用于判断当前占位符宽度的上下文信息
   * @param element 当前元素，需要计算占位符宽度的元素
   * @returns 返回计算出的占位符宽度，如果没有合适的宽度，则不返回任何值
   */
  public getPlaceholderWidth(preceding: IElement | null, element: IElement, width: number) {
    // 检查前一个元素和当前元素的值，以确定是否需要调整占位符宽度
    if (preceding && element.value == CONTROL_SYMBOL.CONTROL_TYPE_2[1] && preceding.value != CONTROL_SYMBOL.CONTROL_TYPE_2[0]) {
      // 如果当前元素的度量信息中包含宽度和占位符宽度，且占位符宽度小于实际宽度，则返回占位符宽度
      if (element.metrics && element.metrics!.defaultWidth) {
        return element.metrics!.defaultWidth
      }
    } else if (
      preceding &&
      element.value == CONTROL_SYMBOL.CONTROL_TYPE_1[1] &&
      preceding.value != CONTROL_SYMBOL.CONTROL_TYPE_1[0]
    ) {
      // 如果当前元素的度量信息中包含宽度和占位符宽度，且占位符宽度小于实际宽度，则返回占位符宽度
      if (element.metrics && element.metrics!.defaultWidth) {
        return element.metrics!.defaultWidth
      }
    } else if (
      preceding &&
      (preceding.value === CONTROL_SYMBOL.CONTROL_TYPE_1[0] || preceding.value === CONTROL_SYMBOL.CONTROL_TYPE_2[0])
    ) {
      // 如果前一个元素是控制符号，而当前元素是与其相关的控制符号，则根据当前元素的度量信息和默认值来计算宽度
      if (element.metrics && element.metrics!.defaultWidth) {
        // 初始化默认值字符串和渲染宽度，并获取度量信息
        let defaultValue: string = !!element.defaultValue ? element.defaultValue! : element.placeholder!,
          renderWidth: any = element.metrics.defaultWidth,
          measureTexts: IElement = JSON.parse(JSON.stringify(element))
        measureTexts.bold = true
        // 设置元素的宽度为占位符宽度
        // 遍历默认值的每一行，计算总宽度
        for (let row of defaultValue) {
          measureTexts.value = row
          measureTexts = this.editor.getComputeElment().render(measureTexts) //是scale放大或者缩小下行间距为1测量的文本信息
          renderWidth += measureTexts.metrics!.width!
        }
        // 返回计算出的总宽度
        return renderWidth
      }
    }
    return width
  }
}
