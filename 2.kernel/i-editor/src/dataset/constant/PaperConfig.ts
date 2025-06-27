/*
 * @Author: actor
 * @Date: 2024-10-14 17:04:45
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-09 16:13:07
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\PaperConfig.ts
 * @Description: 纸张选择的相关配置数据
 */
import { IPaperConfig } from '../../interface/IPaperConfig'
import { PxMmRate } from '../enum/ConvertRate'
import { PaperDirection } from '../enum/Editor'

// 纸张配置
export const paperConfig: Readonly<IPaperConfig> = {
  currentPaper: {
    name: 'A4', // 纸张名称
    width: Math.floor(210 * PxMmRate.RATE), // 纸张宽度， 通过mm转换成px的值，不进行四舍五入，直接向下取整
    height: Math.floor(297 * PxMmRate.RATE), // 纸张高度， 通过mm转换成px的值，不进行四舍五入，直接向下取整
    direction: {
      // 纸张方向
      label: '纵向',
      value: PaperDirection.VERTICAL,
    },
    margin: {
      // 纸张边界
      name: '窄',
      marginTop: Math.floor(25.4 * PxMmRate.RATE), // 上边距， 通过mm转换成px的值，不进行四舍五入，直接向下取整
      marginBottom: Math.floor(25.4 * PxMmRate.RATE), // 下边距， 通过mm转换成px的值，不进行四舍五入，直接向下取整
      marginRight: Math.floor(19.1 * PxMmRate.RATE), // 右边距， 通过mm转换成px的值，不进行四舍五入，直接向下取整
      marginLeft: Math.floor(19.1 * PxMmRate.RATE), // 左边距， 通过mm转换成px的值，不进行四舍五入，直接向下取整
    },
    // headerHeight: 0,
    // footerHeight: 0,
    // headerMaxHeight: 0, // 页眉最大高度
    // footerMaxHeight: 0, // 页脚最大高度
  },
  direction: [
    // 纸张方向选择项
    { label: '纵向', value: PaperDirection.VERTICAL },
    { label: '横向', value: PaperDirection.HORIZONTAL },
  ],
  szie: [
    // 纸张选择项
    // A类纸张
    { label: 'A0', value: 'A0', width: 841, height: 1189 },
    { label: 'A1', value: 'A1', width: 594, height: 841 },
    { label: 'A2', value: 'A2', width: 420, height: 594 },
    { label: 'A3', value: 'A3', width: 297, height: 420 },
    { label: 'A4', value: 'A4', width: 210, height: 297 },
    { label: 'A5', value: 'A5', width: 148, height: 210 },
    { label: 'A6', value: 'A6', width: 105, height: 148 },
    { label: 'A7', value: 'A7', width: 74, height: 105 },
    { label: 'A8', value: 'A8', width: 52, height: 74 },
    { label: 'A9', value: 'A9', width: 37, height: 52 },
    { label: 'A10', value: 'A10', width: 26, height: 37, isDivideLine: true },
    // B类纸张
    { label: 'B0', value: 'B0', width: 1000, height: 1414 },
    { label: 'B1', value: 'B1', width: 707, height: 1000 },
    { label: 'B2', value: 'B2', width: 500, height: 707 },
    { label: 'B3', value: 'B3', width: 353, height: 500 },
    { label: 'B4', value: 'B4', width: 250, height: 353 },
    { label: 'B5', value: 'B5', width: 176, height: 250 },
    { label: 'B6', value: 'B6', width: 125, height: 176 },
    { label: 'B7', value: 'B7', width: 88, height: 125 },
    { label: 'B8', value: 'B8', width: 62, height: 88 },
    { label: 'B9', value: 'B9', width: 44, height: 62 },
    { label: 'B10', value: 'B10', width: 31, height: 44, isDivideLine: true },
    // C类纸张
    { label: 'C0', value: 'C0', width: 917, height: 1297 },
    { label: 'C1', value: 'C1', width: 648, height: 917 },
    { label: 'C2', value: 'C2', width: 458, height: 648 },
    { label: 'C3', value: 'C3', width: 324, height: 458 },
    { label: 'C4', value: 'C4', width: 229, height: 324 },
    { label: 'C5', value: 'C5', width: 162, height: 229 },
    { label: 'C6', value: 'C6', width: 114, height: 162 },
    { label: 'C7', value: 'C7', width: 81, height: 114 },
    { label: 'C8', value: 'C8', width: 57, height: 81 },
    { label: 'C9', value: 'C9', width: 40, height: 57 },
    { label: 'C10', value: 'C10', width: 28, height: 40, isDivideLine: true },
    //  其他类型纸张
    { label: '40X50', value: '40X50', width: 40, height: 50 },
    { label: '40X60', value: '40X60', width: 40, height: 60 },
    { label: '50X60', value: '50X60', width: 50, height: 60 },
    { label: '50X70', value: '50X70', width: 50, height: 70 },
    { label: '50X80', value: '50X80', width: 50, height: 80 },
    { label: '60X80', value: '60X80', width: 60, height: 80 },
    { label: '二等分', value: '二等分', width: 241, height: 140 },
    { label: '三等分', value: '三等分', width: 241, height: 93 },
    { label: '新三联', value: '新三联', width: 241, height: 93.1 },
    { label: '自定义', value: '自定义' },
  ],
  margin: [
    // 边界值设置项
    { label: '自定义', value: '自定义' },
    { label: '常规', value: '常规', marginTop: 25.4, marginBottom: 25.4, marginLeft: 31.8, marginRight: 31.8 },
    { label: '窄', value: '窄', marginTop: 12.7, marginBottom: 12.7, marginLeft: 12.7, marginRight: 12.7 },
    { label: '中等', value: '中等', marginTop: 25.4, marginBottom: 25.4, marginLeft: 19.1, marginRight: 19.1 },
    { label: '宽', value: '宽', marginTop: 24.4, marginBottom: 24.4, marginLeft: 50.8, marginRight: 50.8 },
  ],
}
