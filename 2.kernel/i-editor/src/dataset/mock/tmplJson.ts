/*
 * @Date: 2024-12-27 09:41:55
 * @LastEditors: actor
 * @LastEditTime: 2025-06-16 16:11:42
 * @FilePath: \wos-web\2.kernel\i-editor\src\dataset\mock\tmplJson.ts
 * @Description: 模拟数据
 */
import {
  textInput,
  textdateInput,
  textdropDownBox,
  textImageInput,
  textcheckInput,
  textRadioInput,
} from '../constant/ElasticArea'
import { textAlign } from '../enum/ElementType'

const elementList = {
  header: [
    {
      value: '电子病厉标准系统[总院]',
      fontSize: 28,
      bold: true,
      textAlign: textAlign.CENTER,
    },
    {
      value: '\n',
    },
    {
      value: '病历文书名称',
      fontSize: 22,
      // lineSpace: 3,
      bold: true,
      textAlign: textAlign.CENTER,
    },
    {
      value: '\n',
    },
    { value: '家属姓名：' },
    {
      ...textInput,
      placeholder: '家属姓名',
      controlId: 'control_6623623fsafasfarqw',
    },
    { value: '  姓名：' },
    {
      ...textInput,
      placeholder: '页眉姓名',
      code: 'name',
      controlId: 'control_662362ydfhert5werwe',
    },
    { value: '  年龄：' },
    {
      ...textInput,
      placeholder: '页眉年龄',
      code: 'ageName',
      controlId: 'control_66gdgsaqwrqfarwe',
    },
    {
      value: '  科室：儿一科   就诊号:421424214124124',
      fontSize: 14,
    },
    {
      borderColor: '#000000',
      borderType: 'solid',
      borderWidth: 1,
      controlId: 'control_xPhsJ~S#s1Zh9u7^OQZA_sNpp~hrB@DACvl#VpkY$p5g3YEVG9',
      type: 'separator',
      width: 649,
    },
    {
      value: '\n',
    },
  ],
  body: [
    {
      ...textInput,
      placeholder: '测试控件最小宽度',
      code: 'hhh',
      controlId: 'control_bPKOWwYXAa412',
      backgroundColor: '#F2FA8F',
      border: 'bottom',
      borderColor: '#027E08',
      borderType: 'solid',
      borderWidth: 1,
      color: '#007DFE',
      minWidth: 200,
      maxWidth: 0,
      value: '46342623',
    },
    { value: '  姓名：' },
    {
      ...textInput,
      backgroundColor: '#F2FA8F',
      border: 'bottom',
      borderColor: '#027E08',
      borderType: 'solid',
      borderWidth: 1,
      code: 'name',
      color: '#007DFE',
      minWidth: 100,
      maxWidth: 200,
      placeholder: '姓名',
      controlId: 'control_bPKOWwYXA634636tsrwr23a412',
    },
    { value: '  年龄：' },
    {
      ...textInput,
      code: 'ageName',
      controlId: 'control_bhfdhdfPKOWwYXA634636tsrwgrt3a412',
      placeholder: '年龄',
      value: '{年龄}',
    },
    { value: '  性别：' },
    {
      ...textInput,
      code: 'sexCode',
      controlId: 'control_bhfdhdfPKOu6yergtesrwgrt3a412',
      placeholder: '性别',
      value: '性别',
      eventAttr: 'baseDict',
      isCode: true,
      interlinkKey: ['sexName', 'sexCode'],
    },
    {
      ...textInput,
      code: 'GGG',
      placeholder: '事件属性控制测试',
      controlId: 'control_bPK67WwY523575634677',
      controlType: 1,
    },
    { value: '\n' },
    { value: '主诉：' },
    {
      ...textInput,
      code: 'chiefComplaint',
      placeholder: '主诉',
      controlId: 'control_bPK67WwY777',
      controlType: 2,
    },
    {
      ...textInput,
      code: 'chief',
      placeholder: '主诉',
      controlId: 'control_bPKwet235124twet67WwY8d8',
      controlParentId: 'control_bPK67WwY777',
    },
    {
      ...textInput,
      code: 'chiefComplaint',
      placeholder: '主诉',
      controlId: 'control_bPK67WwY777',
      controlType: 2,
    },
    {
      ...textInput,
      code: 'chiefName',
      placeholder: '主诉',
      eventAttr: 'baseDict',
      controlId: 'control_bPK67WwY8d8',
      controlParentId: 'control_bPK67WwY777',
      interlinkKey: ['chiefName', 'chiefCode'],
    },
    {
      ...textInput,
      code: 'chiefComplaint',
      placeholder: '主诉',
      controlId: 'control_bPK67WwY777',
      controlType: 2,
    },
    {
      ...textInput,
      code: 'chiefName',
      placeholder: '主诉',
      eventAttr: 'baseDict',
      controlId: 'control_bPyeryeyweyweK67WwY8d8',
      controlParentId: 'control_bPK67WwY777',
      interlinkKey: ['chiefName', 'chiefCode'],
    },
    {
      ...textInput,
      code: 'chiefComplaint',
      placeholder: '主诉',
      controlId: 'control_bPK67WwY777',
      controlType: 2,
    },
    {
      ...textInput,
      code: 'ZZZZ',
      placeholder: 'gew',
      controlId: 'control_bPK67WwY75577',
      controlType: 2,
    },
    {
      ...textInput,
      code: 'LL',
      placeholder: 'twetwe',
      eventAttr: 'baseDict',
      controlId: 'control_bPKwet235124twet67WwY878568457854d8',
      controlParentId: 'control_bPK67WwY75577',
    },
    {
      ...textInput,
      code: 'ZZZZ',
      placeholder: 'gew',
      controlId: 'control_bPK67WwY75577',
      controlType: 2,
    },
    { value: '  姓名：' },
    {
      ...textInput,
      backgroundColor: '#F2FA8F',
      border: 'bottom',
      borderColor: '#027E08',
      borderType: 'solid',
      borderWidth: 1,
      code: 'name',
      color: '#007DFE',
      minWidth: 50,
      maxWidth: 300,
      placeholder: '姓名',
      controlId: 'control_bPKOWw6twetwetwetYXAa',
    },
    { value: '\n' },
    { value: '既往史：', bold: true },
    {
      value: '五年前得过脑震荡，经过3个月的治疗，     当时已完全康复 经过半年的观察期也无复发',
      bold: true,
      color: 'red',
    },
    { value: '\n' },
    {
      ...textInput,
      code: 'pathologicDiagnosis',
      placeholder: '科室',
      eventAttr: 'diagnosis',
      controlId: 'control_bPK67WwY557grfegmowq677',
      controlType: 1,
    },
    { value: '\n' },
    {
      ...textdateInput,
      code: 'date',
      format: 'YYYY年MM月DD日 HH时mm分',
      value: '',
      controlId: 'control_8SSYPKPevjOB_REwV0hXzH5OpT0FGKYq',
    },
    {
      ...textdateInput,
      controlId: 'control_8S0hXzH5OpT0FGKYq',
    },
    { value: '\n' },
    {
      ...textdropDownBox,
      code: 'dropDownVal',
      controlId: 'control_8SSYPKPevjOB_REwV0tetwthhXzH5OpT0FGKYq',
    },
    {
      ...textdropDownBox,
      controlId: 'control_8SSYPKPev674673467hhXzH5OpT0FGKYq',
    },
    { value: '\n' },
    {
      ...textInput,
      code: 'address',
      placeholder: '地址',
      controlId: 'control_bPK67WwY7776346',
      controlType: 2,
    },
    {
      ...textInput,
      code: 'province',
      placeholder: '省',
      eventAttr: 'province',
      controlId: 'control_2321cdsbPweK67WwY523htgkoew7',
      controlType: 1,
      controlParentId: 'control_bPK67WwY7776346',
    },
    {
      ...textInput,
      code: 'city',
      placeholder: '市',
      eventAttr: 'city',
      controlId: 'control_2321cds356ewr6rwer7ll7',
      controlType: 1,
      controlParentId: 'control_bPK67WwY7776346',
    },
    {
      ...textInput,
      code: 'area',
      placeholder: '区',
      eventAttr: 'area',
      controlId: 'control_2321cdsbPweY52fdrfwe7',
      controlType: 1,
      controlParentId: 'control_bPK67WwY7776346',
    },
    {
      ...textInput,
      code: 'address',
      placeholder: '地址',
      controlId: 'control_bPK67WwY7776346',
      controlType: 2,
    },
    { value: '\n' },
    {
      ...textInput,
      code: 'signature',
      placeholder: '签名组件',
      eventAttr: 'signature',
      controlId: 'control_2jkowe35443530fwe7',
      controlType: 2,
    },
    { value: '\n' },
    {
      ...textRadioInput,
      option: '男\n女\n未知性别',
      code: 'fff',
      selectValue: '["女"]',
      controlId: 'control_8SSYtet377752412edasgewhhXzH5OpT0FGKYq',
    },
    {
      ...textcheckInput,
      selectValue: '["选项1","选项2"]',
      code: 'checkInputVal',
      controlId: 'control_8SSYte5734twet235rwrwhhXzH5OpT0FGKYq',
    },
    {
      ...textcheckInput,
      selectValue: '["选项2"]',
      controlId: 'control_8SSYte573467346ewhhXzH5OpT0FGKYq',
    },
    {
      ...textRadioInput,
      controlId: 'control_8SSYtetdfhsdtwet34tgasfas5OpT0FGKYq',
    },
    {
      ...textRadioInput,
      selectValue: '["选项1"]',
      controlId: 'control_8SSYtejfgjfgjfgjfgjfas5OpT0FGKYq',
    },
    { value: '\n' },
    {
      type: 'table',
      minWidth: 10,
      minHeight: 20,
      cols: [400, 230], // 列宽
      rows: [30], // 行高
      borderType: 'none', // 边框类型（区分绘制外边框，内边框）
      trArr: [
        [
          {
            colIndex: '1',
            borderType: 'none',
            elementList: [{ value: '初步诊断:', textAlign: textAlign.RIGHT }, { value: '\n' }],
          },
          {
            borderType: 'none',
            borderPosition: '',
            colIndex: '2',
            elementList: [
              {
                ...textInput,
                code: 'diaglist',
                placeholder: '初步诊断',
                eventAttr: 'diagImport',
                controlId: 'control_bPK67WYERYERYwYytryrty8d8',
                controlType: 2,
              },
              { value: '\n' },
            ],
          },
        ],
      ],
    },
    { value: '\n' },
    {
      ...textImageInput,
      url: 'data:image/png;base64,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',
      width: 140,
      height: 50,
    },
    { value: '\n' },
    { value: '测试数据测试数据测试数据' },
    {
      ...textImageInput,
      url: 'data:image/png;base64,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',
      width: 140,
      height: 50,
    },
    { value: '测试数据测试' },
    { value: '\n' },
    { value: '\n' },
    {
      type: 'table',
      minWidth: 10,
      minHeight: 20,
      cols: [80, 80, 40, 90, 50, 50, 50, 40, 80, 80], // 列宽
      rows: [25, 25, 25], // 行高
      code: 'surgeryList',
      tableStartLoadingRowIndex: 2,
      insert: false,
      columns: [
        { prop: 'operationCode', associatedField: 'operationName', isCode: true },
        { prop: 'operationTime', associatedField: '', isCode: false },
        { prop: 'operationLevelName', associatedField: 'operationLevelName,operationLevelCode', isCode: false },
        { prop: 'operationName', associatedField: 'operationCode', isCode: false },
        { prop: 'surgicalDoctor', associatedField: 'surgicalDoctor,surgicalDoctorId', isCode: false },
        { prop: 'surgicalFirstAssistant', associatedField: 'surgicalFirstAssistant,surgicalFirstAssistantId', isCode: false },
        { prop: 'surgicalSecondAssistant', associatedField: 'surgicalSecondAssistant,surgicalSecondAssistantId', isCode: false },
        { prop: 'anesthesiaLevel', associatedField: 'anesthesiaLevel,anesthesiaLevelCode', isCode: false },
        { prop: 'anesthesiaMethod', associatedField: 'anesthesiaMethod,anesthesiaMethodCode', isCode: false },
        { prop: 'anesthesiaDoctor', associatedField: 'anesthesiaDoctor,anesthesiaDoctorId', isCode: false },
      ],
      trArr: [
        [
          { elementList: [{ value: '手术操作及编码' }, { value: '\n' }] },
          { elementList: [{ value: '手术操作及日期' }, { value: '\n' }] },
          { elementList: [{ value: '手术级别' }, { value: '\n' }] },
          { elementList: [{ value: '手术及操作名称' }, { value: '\n' }] },
          { elementList: [{ value: '术者' }, { value: '\n' }] },
          { elementList: [{ value: '1助' }, { value: '\n' }] },
          { elementList: [{ value: '2助' }, { value: '\n' }] },
          { elementList: [{ value: '切口愈合等级' }, { value: '\n' }] },
          { elementList: [{ value: '麻醉等级' }, { value: '\n' }] },
          { elementList: [{ value: '麻醉医师' }, { value: '\n' }] },
        ],
        [
          {
            elementList: [
              {
                ...textInput,
                code: '',
                placeholder: '手术编码',
                eventAttr: 'operation',
                controlId: 'control_bPKwemore327WwY8d8',
                controlParentId: 'control_bPK67WwY777',
                isCode: true,
              },
            ],
          },
          {
            elementList: [
              {
                ...textdateInput,
                code: '',
                format: 'YYYY-MM-DD HH:mm:ss',
                value: '',
                controlId: 'control_8SSYPKPevjjidew234T0F11Yq',
              },
            ],
          },
          {
            elementList: [{ value: '\n' }],
          },
          {
            elementList: [
              {
                ...textInput,
                code: '',
                placeholder: '手术名称',
                eventAttr: 'operation',
                controlId: 'control_bPKwnjiewrZWwY28d8',
                controlParentId: 'control_bPK67WwY777',
                isCode: false,
              },
            ],
          },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
        ],
        [
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
          { elementList: [{ value: '\n' }] },
        ],
      ],
    },
    {
      borderColor: '#000000',
      borderType: 'solid',
      borderWidth: 1,
      controlId: 'control_xPhsJ~S#s1Zh9u7^OQZA_sNpp~hrB@DACvl#VpkY$p5g3YEVG9',
      type: 'separator',
      width: 649,
    },
    {
      borderColor: '#000000',
      borderType: 'dashed',
      borderWidth: 1,
      controlId: 'control_xPhsJ~S#s1Zh9u7^OQZA_sNpp~hrB@Dp5g3YEVG9',
      type: 'separator',
      width: 649,
    },
    {
      borderColor: '#000000',
      borderType: 'dotted',
      borderWidth: 1,
      controlId: 'control_xPhA_sNpp~hrB@DACvl#VpkY$p5g3YEVG9',
      type: 'separator',
      width: 649,
    },
    {
      borderColor: '#000000',
      borderType: 'double',
      borderWidth: 1,
      controlId: 'control_xPhsJ~S#s1Zh9u7^OQZA_sNpp~hrB@Dp5g3YEVG9',
      type: 'separator',
      width: 649,
    },
    { value: '\n' },
    {
      value:
        '左左左左文字测试中马同为亚太重要发展中国家、新兴市场经济体代表和全球南方重要参与者，两国都致力于维护亚洲家园的和平发展2',
      textAlign: textAlign.LEFT,
    },
    { value: '\n' },
    {
      value:
        '中中中中中中文字测试中马同为亚太重要发展中国家、新兴市场经济体代表和全球南方重要参与者，两国都致力于维护亚洲家园的和平发展3',
      textAlign: textAlign.CENTER,
    },
    { value: '\n' },
    {
      value:
        '右右右右右文字测试中马同为亚太重要发展中国家、新兴市场经济体代表和全球南方重要参与者，两国都致力于维护亚洲家园的和平发展4',
      textAlign: textAlign.RIGHT,
    },
    { value: '\n' },
    {
      value:
        '两端对齐两端对齐两端对齐两端对齐两端对齐文字测试中马同为亚太重要发展中国家、新兴市场经济体代表和全球济体代表和全球南方重要参与者，两国都致力于维护亚洲家园的和平发展5',
      textAlign: textAlign.END,
      fontSize: 20,
    },
    { value: '\n' },
    {
      value:
        '分散对齐分散对齐分散对齐文字测试中马同为亚太重要发展中国家、新兴市场经济体代表和全球南方重要参与者，两国都致力于维护亚洲家园的和平发展6',
      textAlign: textAlign.SPACE_AROUND,
    },
    { value: '\n' },
    {
      type: 'table',
      minWidth: 10,
      minHeight: 20,
      cols: [100, 300, 100, 100], // 列宽
      rows: [70, 70, 70, 70], // 行高
      borderType: '', // 边框类型（区分绘制外边框，内边框）
      trArr: [
        [
          {
            colIndex: '1',
            borderType: 'solid',
            // borderType: 'solid', // 边框类型 solid 实线  none 无边框 inside_border 内边框  outside_border 外边框
            //  borderPosition: '', // 边框位置 top_border 上边框  right_border 右边框 bottom_border 下边框 left_border 左边框
            elementList: [
              {
                ...textInput,
                controlId: 'control_bGGY9568453',
              },
              { value: '\n' },
            ],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '2',
            elementList: [
              {
                ...textdateInput,
                code: 'time',
                format: 'YYYY年MM月DD日',
                value: '',
                controlId: 'control_8SSYPKPevj523523r5eOB_REwV0hXzH5OpT0FGKYq',
              },
              {
                ...textdateInput,
                controlId: 'control_8S0hXzH5twegfvxbdOpT0FGKYq',
              },
              {
                ...textdropDownBox,
                code: 'dropDownVal',
                controlId: 'control_8SSYPKPevjOB_REgsdgsdgwV0tetwthhXzH5OpT0FGKYq',
              },
              {
                ...textdropDownBox,
                controlId: 'control_8SSYPKPev67467346gw241247hhXzH5OpT0FGKYq',
              },
              {
                ...textcheckInput,
                option: '男\n女\n未知性别',
                controlId: 'control_8SSYtet352412edasgegsgasfasfwhhXzH5OpT0FGKYq',
              },
              {
                ...textcheckInput,
                selectValue: '["选项1","选项2"]',
                code: 'checkInputVal',
                controlId: 'control_8SSYte5734twet2fasrf3rsgsg35rwrwhhXzH5OpT0FGKYq',
              },
              {
                ...textcheckInput,
                selectValue: '["选项2"]',
                controlId: 'control_8SSYte573467346ewhhXzH5gsfgwerfdsbOpT0FGKYq',
              },
              {
                ...textRadioInput,
                controlId: 'control_8SSYtetdfhsdtwet34tggsgasgasgasfas5OpT0FGKYq',
              },
              {
                ...textRadioInput,
                selectValue: '["选项1"]',
                controlId: 'control_8SSYtejfgjfgjfgjfg5235412521523jfas5OpT0FGKYq',
              },
              { value: '\n' },
            ],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '3',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '4',
            elementList: [{ value: '\n' }],
          },
        ],
        [
          {
            colIndex: '1',
            borderType: 'solid',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '2',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '3',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '4',
            elementList: [{ value: '\n' }],
          },
        ],
        [
          {
            colIndex: '1',
            borderType: 'solid',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '2',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '3',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '4',
            elementList: [{ value: '\n' }],
          },
        ],
        [
          {
            colIndex: '1',
            borderType: 'solid',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '2',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '3',
            elementList: [{ value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '4',
            elementList: [{ value: '\n' }],
          },
        ],
      ],
    },
    {
      value: '测试：加粗，字体颜色，背景色',
      bold: true,
      color: 'red',
      italic: true,
      backgroundColor: '#f1f7ff',
      underLine: true,
    },
    {
      value: '测',
      actualSize: 14,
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
      // fontFamily:"微软雅黑"
    },
    {
      value: '2',
      actualSize: 14,
      sub: true,
      bold: true,
      color: 'red',
      italic: true,
      backgroundColor: '#f1f7ff',
      underLine: true,
    },
    { value: '\n' },
    {
      type: 'table',
      minWidth: 10,
      minHeight: 20,
      // value: '表格的测试文字',
      // borderType: 'solid', // 边框类型 solid 实线  none 无边框 inside_border 内边框  outside_border 外边框
      // style: '', // bias 正斜线 bias_reverse 反斜线 vertical 竖线 horizontal 横线 none 无
      cols: [100, 180, 200, 150], // 列宽
      rows: [100, 100, 100, 70], // 行高
      borderPosition: '', // 边框类型（区分绘制外边框，内边框）
      // mergedCells:   [[0, 0, 1, 1]], // 合并单元格--对应数据索引
      trArr: [
        [
          {
            col: 2,
            row: 3,
            colIndex: '1',
            borderType: 'solid',
            specialLine: 'horizontal',
            // borderPosition: '', // 边框位置 top_border 上边框  right_border 右边框 bottom_border 下边框 left_border 左边框
            elementList: [
              {
                ...textInput,
                code: 'chiefName',
                eventAttr: 'baseDict',
                controlId: 'control_bPKfasfgaqwrqw6764646d8',
                interlinkKey: ['chiefName', 'chiefCode'],
              },
              {
                ...textInput,
                code: 'ageName',
                eventAttr: 'baseDict',
                controlId: 'control_bPKfsdt345fssfasf36764646d8',
              },
              { value: '哈哈哈哈哈', fontSize: 14, color: '#ac1919' },
              { value: '嵌套表格的文字', fontSize: 24, fontFamily: '黑体' },
              { value: '同为亚太重要发展格3', fontSize: 40, color: 'red', fontFamily: '微软雅黑' },
              {
                value:
                  '中马同为亚太重要发展中国家、新兴市场经济体代表和全球济体代表和全球南方重要参与者，两国都致力于维护亚洲家园的和平发展',
                fontSize: 12,
                fontFamily: '黑体',
              },
              { value: '\n' },
            ],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '2',
            merged: '0,0',
            elementList: [{ value: '已合并' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '3',
            elementList: [{ value: '表格的测试文字1111' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '4',
            elementList: [{ value: '表格的测试文字1111' }, { value: '\n' }],
          },
        ],
        [
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '1',
            merged: '0,0',
            elementList: [{ value: '已合并' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '2',
            merged: '0,0',
            elementList: [{ value: '已合并' }, { value: '\n' }],
          },
          {
            colIndex: '3',
            borderType: 'solid',
            borderPosition: '',
            elementList: [
              {
                ...textInput,
                code: 'chiefCode',
                eventAttr: 'baseDict',
                isCode: true,
                controlId: 'control_bPKfasfga523523qwrqw6764646d8',
                interlinkKey: ['chiefName', 'chiefCode'],
              },
              { value: '表格的测试文字2' },
              { value: '\n' },
            ],
          },
          {
            colIndex: '4',
            borderType: 'solid',
            borderPosition: '',
            elementList: [{ value: '11表格的测试文字2' }, { value: '\n' }],
          },
        ],
        [
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '1',
            merged: '0,0',
            elementList: [{ value: '已合并' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '2',
            merged: '0,0',
            elementList: [{ value: '已合并' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '3',
            elementList: [{ value: '表格的测试文字3' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '4',
            elementList: [{ value: '表格的测试文字3' }, { value: '\n' }],
          },
        ],
        [
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '1',
            elementList: [{ value: '表格的测试文字4' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '2',
            elementList: [{ value: 'qwrqwrwv啊沙发沙发沙发上分隔符v但是v吧333' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '3',
            elementList: [{ value: '表格的测试文字4' }, { value: '\n' }],
          },
          {
            borderType: 'solid',
            borderPosition: '',
            colIndex: '4',
            elementList: [{ value: '表格的测试文字4' }, { value: '\n' }],
          },
        ],
      ],
    },
    { value: '\n' },
    {
      value: '加粗，字体颜色，背景色，斜体，删除线',
      bold: true,
      color: '#fff',
      lineSpace: 4,
      // italic: true,
      backgroundColor: '#76e4ff',
      underLine: true,
      lineThrough: true,
    },
    { value: '\n' },
    {
      value: '电子病历开发中...',
      fontSize: 40,
      fontFamily: 'SimSun',
    },
    { value: '\n\n\n' },
    { value: '病历特点：', bold: true },
    {
      value: '\n',
    },
    {
      value:
        '病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容，病历特点的信息内容。。。。。。。',
    },
    { value: '\n' },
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
      value: '<聊斋>', // 文字内容
    },
    { value: '\n' },
    {
      value:
        '测试测试测试测试测试测试测试测试测 试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试1111',
    },
    {
      value:
        '22测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试试测试测试222',
    },
    { value: '\n' },
    {
      value: '电子病历包含以下内容：',
      bold: true,
      fontSzie: 20,
    },
    { value: '\n' },
    {
      value:
        '1. 患者基本信息：包括姓名、性别、出生日期、身份证号、联系方式等。\n2. 诊疗信息：包括病史、症状、体格检查、诊断、治疗方案、用药情况、手术记录等。\n3. 医嘱信息：医生的医嘱内容，如药物用法、饮食指导等。\n4. 检验检查结果：包括各类实验室检验报告、影像学检查报告等。\n5. 医学影像资料：如X光、CT、MRI等影像资料，通常以数字化形式存储。\n6. 住院信息：住院日期、手术日期及详细信息。\n7. 医嘱执行与响应：包括药品发放记录、治疗过程记录等。\n8. 随访与健康宣教：包括出院后的随访计划、健康宣教资料等。\n    电子病历是医疗信息化的一种表现形式，其内容包括了患者的所有医疗相关信息。这些信息被数字化后存储在数据库中，方便医生查询和调用，从而提高医疗效率和质量。电子病历不仅包括了患者的静态基本信息，更重要的是包含了患者的动态诊疗信息，如病情发展、治疗过程和效果等。此外，电子病历还具备查询统计功能，能够帮助医疗机构进行医疗质量评估和流行病学调查等。电子病历的规范化管理和使用对医疗行业的现代化有着重要的推动作用。',
    },
    { value: '\n' },
  ],
  footer: [
    {
      value: '页脚',
      fontSize: 14,
    },
    { value: '\n' },
  ],
}

// 模拟后端返回来的数据
// 单文书
// export const tmplJson = {
//   elementList: {
//     header: elementList.header,
//     body: elementList.body,
//     footer: elementList.footer,
//   },
//   editorOption: {
//     currentPaper: {
//       name: 'A5',
//       width: Math.floor(210 * (96 / 25.4)),
//       height: Math.floor(297 * (96 / 25.4)),
//       direction: {
//         label: '纵向',
//         value: 'vertical',
//       },
//       margin: {
//         name: '窄',
//         marginTop: Math.floor(30 * (96 / 25.4)),
//         marginBottom: Math.floor(25.4 * (96 / 25.4)),
//         marginRight: Math.floor(19.1 * (96 / 25.4)),
//         marginLeft: Math.floor(19.1 * (96 / 25.4)),
//       },
//     },
//   },
// json:{
//   name: '张一',
//   age: '12',
//   sex: '男',
//   chiefComplaint: '经过${chief}治疗,康复情况：${chief2}, 和正常人无差别。',
//   chief:'1个月',
//   chief2: '完全康复'
// },
// }
// 多文书
export const tmplJson = [
  {
    elementList: {
      header: elementList.header,
      body: elementList.body,
      footer: elementList.footer,
    },
    editorOption: {
      currentPaper: {
        name: 'A4',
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
      },
    },
    json: {
      // 基本格式
      name: '张一方法是粉丝网认为人访问方法各方位二万人头发的日方非法结果返回给的清华人',
      date: '2025-02-15',
      time: '2024-12-05 13:23:35',
      dropDownVal: '哈哈哈',
      ageName: '12',
      ageCode: 'FSF5.0002412',
      sexName: '男',
      sexCode: 'FSF5.000GRTERG412',
      doctorName: '田野',
      doctorId: 'DDD.00234',

      // 数组格式（单选框 和 复选框 选中的值）
      checkInputVal: ['选项2', '选项3'],

      // 大控件套小空控件的格式
      chiefComplaint: '经过${chief}治疗,康复情况：${chiefName}, 目前和正常${chiefName},无任何区别',
      chief: '1个月',
      chiefName: '完全康复',
      chiefCode: 'FSF5.4535TERG412',

      // 显示不规则模式（如：病案首页诊断列表）
      diagnoseList: [
        {
          id: null,
          diagnosisName: '阑尾炎',
          diagnosisCode: 'ESFGSF3252',
        },
        {
          id: null,
          diagnosisName: '心梗',
          diagnosisCode: 'ET43623G',
        },
      ],
      diagnoseList_diagnosisName_0: '阑尾炎',
      diagnoseList_diagnosisCode_0: 'ESFGSF3252',
      diagnoseList_diagnosisName_1: '心梗',
      diagnoseList_diagnosisCode_1: 'ET43623G',

      // 显示规则列表格式（如：病案首页手术列表）
      surgeryList: [
        {
          id: null,
          operationName: '阑尾炎手术',
          operationCode: 'fFSF4235',
          operationTime: '2025-02-03',
          operationLevelName: '一级',
          operationLevelCode: 'FFF.001',
          surgicalDoctor: '田野',
          surgicalDoctorId: 'DD.0412',
          surgicalFirstAssistantId: 'DFASF53',
          surgicalFirstAssistant: '刘亦菲',
          surgicalSecondAssistantId: 'HIg7767',
          surgicalSecondAssistant: '杨幂',
          anesthesiaMethodCode: 'ft5235235',
          anesthesiaMethod: '一级',
          anesthesiaDoctorId: 'TWE4634634',
          anesthesiaDoctor: '刘诗诗',
          anesthesiaLevelCode: 'FASFS63463',
          anesthesiaLevel: '完全愈合',
        },
        {
          id: null,
          operationName: '心梗手术',
          operationCode: 'GE5462WER',
          operationTime: '2025-02-04',
          operationLevelName: '二级',
          operationLevelCode: 'FFF.002',
          surgicalDoctor: '田野2号',
          surgicalDoctorId: 'DD.0453512',
          surgicalFirstAssistantId: 'DFASF53',
          surgicalFirstAssistant: '刘亦菲',
          surgicalSecondAssistantId: 'HIg7767',
          surgicalSecondAssistant: '杨幂',
          anesthesiaMethodCode: 'ft5235235',
          anesthesiaMethod: '二级',
          anesthesiaDoctorId: 'TWE4634634',
          anesthesiaDoctor: '刘诗诗',
          anesthesiaLevelCode: 'FASFS63463',
          anesthesiaLevel: '暂时愈合',
        },
      ],
    },
  },
  {
    elementList: {
      header: elementList.header,
      body: [
        {
          value: '第二份',
          fontSize: 22,
          bold: true,
        },
        { value: '\n' },
        { value: '姓名：' },
        {
          ...textInput,
          code: 'name',
          controlId: 'control_byweOWwYrrqwrqrXAa',
          placeholder: '姓名',
        },
        { value: '  年龄：' },
        {
          ...textInput,
          code: 'ageName',
          controlId: 'control_bRWDWr23rfsd234wY745',
          placeholder: '年龄',
          value: '{年龄2}',
        },
        { value: '\n' },
        { value: '主诉：', bold: true },
        { value: '脑壳痛，咳嗽厉害！' },
        { value: '\n' },
        { value: '既往史：', bold: true },
        { value: '五年前得过脑震荡，经过3个月的治疗，     当时已完全康复 经过半年的观察期也无复发²' },
        { value: '\n\n\n\n' },
        {
          value: '测试：加粗，字体颜色，背景色',
          bold: true,
          color: 'red',
          italic: true,
          backgroundColor: '#f1f7ff',
          underLine: true,
        },
        { value: '\n' },
        {
          ...textInput,
          code: 'chiefName',
          eventAttr: 'baseDict',
          controlId: 'control_bPK6tttwetwe7WwY8d8',
          placeholder: '主诉',
          value: '{r}',
          interlinkKey: ['chiefName', 'chiefCode'],
        },
      ],
      footer: elementList.footer,
    },
    json: {
      name: '张二',
      ageName: '212',
      chiefName: '张二二二二',
      chiefCode: 'FSF5.000GRwetwetTERG412',
    },
  },
  {
    elementList: {
      header: elementList.header,
      body: [
        {
          value: '第三份',
          fontSize: 22,
          bold: true,
        },
        { value: '\n\n\n' },
        { value: '姓名：' },
        {
          ...textInput,
          code: 'name',
          controlId: 'control_byweOWwYtywetrrqwrqrXAa',
          placeholder: '姓名',
        },
        { value: '  年龄：' },
        {
          ...textInput,
          code: 'ageName',
          controlId: 'control_bRWDWrrtetwwet23rfsd234wY745',
          placeholder: '年龄',
          value: '{年龄2}',
        },
        { value: '\n' },
        { value: '主诉：', bold: true },
        { value: '脑壳痛，咳嗽厉害！\n' },
        { value: '既往史：', bold: true },
        { value: '五年前得过脑震荡，经过3个月的治疗，     当时已完全康复 经过半年的观察期也无复发²' },
        { value: '\n\n\n\n' },
        {
          value: '测试：加粗，字体颜色，背景色',
          bold: true,
          color: 'red',
          italic: true,
          backgroundColor: '#f1f7ff',
          underLine: true,
        },
        { value: '\n' },
      ],
      footer: elementList.footer,
    },
    json: {
      name: '张三',
      ageName: '312',
    },
  },
]
// export const tmplJson = {}
// export const tmplJson = [{}]
