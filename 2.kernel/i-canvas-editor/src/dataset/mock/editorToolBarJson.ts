/*
 * @Author: actor
 * @Date: 2024-12-05 17:03:28
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-06 18:29:47
 * @FilePath: \webapp\2.kernel\i-canvas-editor\src\dataset\mock\editorToolBarJson.ts
 * @Description:
 */

export const editorToolBarJson: any = [
  {
    value: '布局',
    icon: 'pageMargin',
    children: [
      {
        value: '页边距',
        icon: 'pageMargin',
      },
      {
        value: '纸张大小',
        icon: 'paperSize',
      },
      {
        value: '纸张方向',
        icon: 'paperOrientation',
      },
      {
        value: '插入页眉',
        icon: 'pageHeader',
      },
      {
        value: '插入页脚',
        icon: 'pageFooter',
      },
    ],
  },
  {
    value: '编辑',
    icon: 'pageMargin',
    children: [
      {
        value: '撤销',
        icon: 'cancel',
      },
      {
        value: '重做',
        icon: 'redo',
      },
      {
        value: '字体加粗',
        icon: 'fontBold',
      },
    ],
  },
]
