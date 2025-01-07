/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-27 09:41:55
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-07 15:02:52
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\mock\tmplJson.ts
 * @Description: 模拟数据
 */
const elementList = {
  header: [
    {
      value: '电子病厉标准系统[总院]',
      fontSize: 28,
      bold: true,
    },
    {
      value: '3\n',
      actualSize: 28,
      super: true,
      color: 'red',
    },
    {
      value: '病历文书名称\n',
      fontSize: 22,
      lineSpace: 1,
      bold: true,
    },
    {
      value: '姓名：张三   性别：女   年龄：18   科室：儿一科   就诊号:421424214124124',
      fontSize: 14,
    },
  ],
  body: [
    { value: '主诉：', bold: true },
    {
      value: '[{',
      color: 'blue',
      fontFamily: '微软雅黑',
    },
    { value: '脑壳痛，咳嗽厉害！' },
    {
      value: '}\n',
      color: 'blue',
      fontFamily: '微软雅黑',
    },
    { value: '既往史：', bold: true },
    {
      value: '{',
      color: 'blue',
      fontFamily: '微软雅黑',
    },
    { value: '五年前得过脑震荡，经过3个月的治疗，      当时已完全康复 经过半年的观察期也无复发²' },
    {
      value: '}\n',
      color: 'blue',
      fontFamily: '微软雅黑',
    },
    {
      value: '测',
      bold: true,
      color: 'red',
      italic: true,
      backgroundColor: '#f1f7ff',
      underLine: true,
    },
    {
      value: '测试：加粗，字体颜色，背景色，7',
      bold: true,
      color: 'red',
      italic: true,
      backgroundColor: '#f1f7ff',
      underLine: true,
    },
    {
      value: '3',
      actualSize: 12,
      super: true,
      bold: true,
      color: 'red',
      italic: true,
      backgroundColor: '#f1f7ff',
      underLine: true,
    },
    {
      value: ',背景色，斜体，下划线，5',
      bold: true,
      color: 'red',
      italic: true,
      backgroundColor: '#f1f7ff',
      underLine: true,
    },
    {
      value: '2\n',
      actualSize: 12,
      sub: true,
      bold: true,
      color: 'red',
      italic: true,
      backgroundColor: '#f1f7ff',
      underLine: true,
    },
    {
      value: '412412\n',
    },
    {
      value: '测',
      bold: true,
      color: 'red',
      backgroundColor: '#f1f7ff',
      underLine: true,
    },
    {
      value: '试：加粗，字体颜色，背景色，斜体，删除线\n',
      bold: true,
      color: '#f9ff00',
      italic: true,
      backgroundColor: '#76e4ff',
      underLine: true,
      lineThrough: true,
    },
    {
      value: '电子病历系统，持续开发中......',
      fontSize: 40,
      fontFamily: 'SimSun',
    },
    {
      type: 'table',
      value: '',
      borderType: 'dashed', // 边框类型 solid 实线  none 无边框 inside_border 内边框  outside_border 外边框  dashed 虚线
      columnWidths: [180, 120, 150], // 列宽
      columnHeights: [70, 70, 70, 88], // 行高
      mergedCells: [[0, 0, 1, 1]], // 合并单元格--对应数据索引
      trArr: [
        [
          {
            style: '', // bias 正斜线 bias_reverse 反斜线 vertical 竖线 horizontal 横线 none 无
            serial: '1',
            value: '1',
            borderPosition: [], // 边框类型 top_border 上边框  right_border 右边框 bottom_border 下边框 left_border 左边框
            tdVal: [
              {
                type: 'table',
                value: '',
                borderType: 'none', // 边框类型 solid 实线  none 无边框 inside_border 内边框  outside_border 外边框
                columnWidths: [100, 100, 100], // 列宽
                columnHeights: [50, 50, 40], // 行高
                mergedCells: [[0, 0, 1, 1]], // 合并单元格--对应数据索引
                trArr: [
                  [
                    {
                      style: '', // bias 正斜线 bias_reverse 反斜线 vertical 竖线 horizontal 横线 none 无
                      serial: '1',
                      value: '1',
                      borderPosition: ['bottom_border', 'right_border', 'top_border', 'left_border'], // 边框类型 top_border 上边框  right_border 右边框 bottom_border 下边框 left_border 左边框
                      tdVal: [
                        { value: '嵌', fontSize: 14, color: '#ac1919', fontFamily: 'SimSun' },
                        { value: '套', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '表', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '格', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
                        { value: '格', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
                        { value: '格', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
                        { value: '格', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
                        { value: '格', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
                        { value: '格', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
                        { value: '格', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
                      ],
                    },
                    {
                      style: '',
                      serial: '1',
                      value: '1',
                      borderPosition: [],
                      tdVal: [
                        { value: '嵌', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '1', fontSize: 24, color: 'red', fontFamily: 'SimSun' },
                        { value: '2', fontSize: 24, color: 'red', fontFamily: 'SimSun' },
                      ],
                    },
                    {
                      style: '',
                      serial: '1',
                      value: '1',
                      borderPosition: [],
                      tdVal: [
                        { value: '嵌', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '1', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '3', fontSize: 24, fontFamily: 'SimSun' },
                      ],
                    },
                  ],
                  [
                    {
                      style: '',
                      serial: '1',
                      value: '1',
                      borderPosition: [],
                      tdVal: [
                        { value: '嵌', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '2', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '1', fontSize: 24, fontFamily: 'SimSun' },
                      ],
                    },
                    {
                      style: '',
                      serial: '1',
                      value: '1',
                      borderPosition: [],
                      tdVal: [
                        { value: '嵌', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '2', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '2', fontSize: 24, fontFamily: 'SimSun' },
                      ],
                    },
                    {
                      style: '',
                      serial: '1',
                      value: '1',
                      borderPosition: [],
                      tdVal: [
                        { value: '嵌', fontSize: 24, color: 'red', fontFamily: 'SimSun' },
                        { value: '2', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '3', fontSize: 24, fontFamily: 'SimSun' },
                      ],
                    },
                  ],
                  [
                    {
                      style: '',
                      serial: '1',
                      value: '1',
                      borderPosition: [],
                      tdVal: [
                        { value: '嵌', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '3', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '1', fontSize: 24, fontFamily: 'SimSun' },
                      ],
                    },
                    {
                      style: '',
                      serial: '1',
                      value: '1',
                      borderPosition: ['right_border'],
                      tdVal: [
                        { value: '嵌', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '3', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '2', fontSize: 24, fontFamily: 'SimSun' },
                      ],
                    },
                    {
                      style: '',
                      serial: '1',
                      value: '1',
                      borderPosition: [],
                      tdVal: [
                        { value: '嵌', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '3', fontSize: 24, fontFamily: 'SimSun' },
                        { value: '3', fontSize: 24, fontFamily: 'SimSun' },
                      ],
                    },
                  ],
                ],
              },
            ],
          },
          {
            style: '',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '1', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, color: 'red', fontFamily: 'SimSun' },
              { value: '2', fontSize: 24, color: 'red', fontFamily: 'SimSun' },
            ],
          },
          {
            style: '',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '1', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              { value: '3', fontSize: 24, fontFamily: 'SimSun' },
            ],
          },
        ],
        [
          {
            style: 'outside_border',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '2', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              { value: '1', fontSize: 24, fontFamily: 'SimSun' },
            ],
          },
          {
            style: '',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '2', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              { value: '2', fontSize: 24, fontFamily: 'SimSun' },
            ],
          },
          {
            style: '',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '2', fontSize: 24, color: 'red', fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              { value: '3', fontSize: 24, fontFamily: 'SimSun' },
            ],
          },
        ],
        [
          {
            style: 'horizontal',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '3', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              { value: '1', fontSize: 24, fontFamily: 'SimSun' },
            ],
          },
          {
            style: '',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '3', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              { value: '2', fontSize: 24, fontFamily: 'SimSun' },
            ],
          },
          {
            style: '',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '3', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              { value: '3', fontSize: 24, fontFamily: 'SimSun' },
            ],
          },
        ],
        [
          {
            style: 'bias_reverse',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '肆', fontSize: 24, fontFamily: 'SimSun' },
              { value: '零', fontSize: 24, fontFamily: 'SimSun' },
              { value: '壹', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
            ],
          },
          {
            style: '',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '4', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              { value: '2', fontSize: 24, color: 'red', fontFamily: 'SimSun' },
            ],
          },
          {
            style: '',
            serial: '1',
            value: '1',
            borderPosition: [],
            tdVal: [
              { value: '4', fontSize: 24, fontFamily: 'SimSun' },
              { value: '0', fontSize: 24, fontFamily: 'SimSun' },
              {
                value: '\n', // 换行
              },
              { value: '3', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
              { value: '3', fontSize: 40, color: 'red', fontFamily: 'SimSun' },
            ],
          },
        ],
      ],
    },
    {
      value: '测试测试r424124\n',
    },
    {
      value: '[',
      color: 'blue',
      fontFamily: '微软雅黑',
    },
    { value: '病历特点', bold: true },
    {
      value:
        '：病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容。。。。。。。',
    },
    {
      value: ']\n',
      color: 'blue',
      fontFamily: '微软雅黑',
    },
    {
      value: 'LY', // 文字内容
      color: 'blue', // 文字颜色
      fontSize: 20, // 文字大小
    },
    {
      value: 'M', // 文字内容
      color: '#b50073', // 文字颜色
    },
    {
      value: '<聊斋>\n', // 文字内容
    },
    {
      value:
        '测试测试测试测试测试测试测试测试测 试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试1111',
    },

    {
      value:
        '测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试试测试测试222',
    },

    {
      value: '5555\n',
    },
    {
      value: '电子病历包含以下内容：\n',
      bold: true,
      fontSzie: 20,
    },
    {
      value:
        '1. 患者基本信息：包括姓名、性别、出生日期、身份证号、联系方式等。\n2. 诊疗信息：包括病史、症状、体格检查、诊断、治疗方案、用药情况、手术记录等。\n3. 医嘱信息：医生的医嘱内容，如药物用法、饮食指导等。\n4. 检验检查结果：包括各类实验室检验报告、影像学检查报告等。\n5. 医学影像资料：如X光、CT、MRI等影像资料，通常以数字化形式存储。\n6. 住院信息：住院日期、手术日期及详细信息。\n7. 医嘱执行与响应：包括药品发放记录、治疗过程记录等。\n8. 随访与健康宣教：包括出院后的随访计划、健康宣教资料等。\n    电子病历是医疗信息化的一种表现形式，其内容包括了患者的所有医疗相关信息。这些信息被数字化后存储在数据库中，方便医生查询和调用，从而提高医疗效率和质量。电子病历不仅包括了患者的静态基本信息，更重要的是包含了患者的动态诊疗信息，如病情发展、治疗过程和效果等。此外，电子病历还具备查询统计功能，能够帮助医疗机构进行医疗质量评估和流行病学调查等。电子病历的规范化管理和使用对医疗行业的现代化有着重要的推动作用。',
    },
  ],
  footer: [
    {
      value: '页脚信息的内容部分',
      fontSize: 14,
    },
  ],
}

// 模拟后端返回来的数据
export const tmplJson = {
  elementList: {
    header: elementList.header,
    body: elementList.body,
    footer: elementList.footer,
  },
  editorOption: {
    currentPaper: {
      name: 'A5',
      width: Math.floor(210 * (96 / 25.4)),
      height: Math.floor(297 * (96 / 25.4)),
      direction: {
        label: '纵向',
        value: 'vertical',
      },
      margin: {
        name: '窄',
        marginTop: Math.floor(30 * (96 / 25.4)),
        marginBottom: Math.floor(25.4 * (96 / 25.4)),
        marginRight: Math.floor(19.1 * (96 / 25.4)),
        marginLeft: Math.floor(19.1 * (96 / 25.4)),
      },
      // headerMaxHeight: 0,
      // footerMaxHeight: 0,
    },
  },
  json: {},
}
