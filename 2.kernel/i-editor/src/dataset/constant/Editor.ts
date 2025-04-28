/*
 * @Author: actor
 * @Date: 2024-10-14 17:04:45
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-28 17:20:30
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\Editor.ts
 * @Description: 编辑器默认的配置数据
 */
import { IEditorOption } from '../../interface/IEditor'
import { ICurrentPaper } from '../../interface/IPaperConfig'
import { EditorMode, PaperMinMarin } from '../enum/Editor'
import { PxMmRate } from '../enum/ConvertRate'
import { textAlign } from '../enum/ElementType'
import { paperConfig } from '../constant/PaperConfig'

const CUR_PAPER: ICurrentPaper = paperConfig.currentPaper

// export const editorOption: Readonly<IEditorOption> = {
export const editorOption: IEditorOption = {
  mode: EditorMode.EDIT, // 模式
  defaultBackGroundColor: '#ffffff', // 背景色
  defaultFontColor: '#000000', // 字体颜色
  defaultValueFontColor: '#eee', // 默认值字体颜色
  // defaultFontFamily: 'SimSun-ExtB',                      // 宋体、扩展字库B
  defaultFontFamily: 'SimSun', // 宋体
  defaultFontSize: 16, // 字体大小
  defaultFontlineHeight: 16, // 默认行高，行与行之间的距离(此时的行高距是：1)
  defaultFontlineSpace: 1.5, // 默认行高倍数
  defaultTextAlgin: textAlign.END, // 默认对齐的方式（两端对齐）
  minFontSize: 5, // 最小字号
  maxFontSize: 72, // 最大字号
  currentPaper: CUR_PAPER, // 纸张配置
  minTopBottomMargin: Math.floor(PaperMinMarin.MARGIN * PxMmRate.RATE), // 纸张的上下最小边界值
  rate: PxMmRate.RATE, // mm 和px之间的转换率
  scale: 1, // 缩放比例
  scales: 1, // 缩放比例
  pageGap: 15, // 纸张间隔
  marginIndicatorSize: 30, // 四角直角折线的大小(宽高度)
  marginIndicatorColor: '#999', // 四个角直角折线的颜色
  pagePixelRatio: null, // 页面的像素比
  pageNo: 0, // 当前所在页的页码， 默认为：0 (因为处理循环数据的时候所有都是从0开始的， 如果要显示出来，则+1即可)
  // pageMode: PageMode.PAGING, // 纸张模式
  isHeaderDisabled: false, // 页眉是否可以操作编辑
  isFooterDisabled: false, // 页脚是否可以操作编辑

  controlColor: 'blue', // 控件符号颜色
  controlBackGroundColor: '#f8f8f8', // 控件背景色颜色
  controlDescriptorColor: '#ccc', // 控件背景色颜色
  // controlFamily: '微软雅黑' // 控件符号字体
}
