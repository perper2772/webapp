/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-10 11:16:16
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-26 11:33:43
 * @FilePath: \webapp\2.kernel\i-editor\src\dataset\constant\ElasticArea.ts
 * @Description: 弹窗内容区默认数据
 */
import { IOptionsType, IdateInput, ISignature, IMetadata } from '../../interface/IPopupData'
import { IElement, ITableCell } from '../../interface/IElementList'
import { ElementType, BorderType } from '../../dataset/enum/ElementType'
import { CONTROL_TYPE } from './Common'

//文本框初始化数据,
const textInput: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '文本输入域', // 描述值
  defaultValue: '', // 默认值
  format: '', //文本格式
  required: false, //是否必填
  isEdit: true, //是否可编辑
  minWidth: 0, //最小宽度
  backgroundColor: '', //背景颜色
  color: '', //字体颜色
  borderType: '', //边框类型
  border: '', //边框
  borderWidth: 0, //边框宽度
  borderColor: '', //边框颜色
  value: '', // 对应的值
  controlType: CONTROL_TYPE.TYPE1, // 文本框类型， 1花括号， 2中括号
  editHandleType: '', // 操作的类型
  type: ElementType.INPUT,
  controlId: '',
}
//下拉框初始化数据
const textdropDownBox: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '下拉框', // 描述值
  defaultValue: '', // 默认值
  isEdit: true, //是否可编辑
  isSelection: false, //是否多选
  minWidth: 0, //最小宽度
  backgroundColor: '', //背景颜色
  color: '', //字体颜色
  borderType: '', //边框类型
  border: '', //边框
  borderWidth: 0, //边框宽度
  borderColor: '', //边框颜色
  value: '', // 对应的值
  editHandleType: '', // 操作的类型
  controlType: CONTROL_TYPE.TYPE1,
  option: '', //选项
  type: ElementType.DROP_DOWN_BOX,
  controlId: '',
}
//初始化日期数据
const textdateInput: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '日期', // 描述值
  format: 'yyyy-MM-dd HH:mm:ss',
  defaultValue: '', // 默认值
  isEdit: true, //是否可编辑
  minWidth: 0, //最小宽度
  backgroundColor: '', //背景颜色
  color: '', //字体颜色
  borderType: '', //边框类型
  border: '', //边框
  borderWidth: 0, //边框宽度
  borderColor: '', //边框颜色
  editHandleType: '', // 操作的类型
  controlType: CONTROL_TYPE.TYPE1,
  type: ElementType.DATE,
  value: '',
  controlId: '',
}
//复选框初始化数据
const textcheckInput: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '复选', // 描述值
  option: '选项1\n选项2', //选项
  minWidth: 0, //最小宽度
  backgroundColor: '', //背景颜色
  color: '', //字体颜色
  borderType: '', //边框类型
  border: '', //边框
  borderWidth: 0, //边框宽度
  borderColor: '', //边框颜色
  editHandleType: '', // 操作的类型
  controlType: CONTROL_TYPE.TYPE1,
  type: ElementType.CHECKBOX,
  isSelect: false,
  value: '',
  controlId: '',
}
//单选框
const textRadioInput: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '单选', // 描述值
  option: '选项1\n选项2', //选项
  minWidth: 0, //最小宽度
  backgroundColor: '', //背景颜色
  color: '', //字体颜色
  borderType: '', //边框类型
  border: '', //边框
  borderWidth: 0, //边框宽度
  borderColor: '', //边框颜色
  editHandleType: '', // 操作的类型
  controlType: CONTROL_TYPE.TYPE1,
  type: ElementType.RADIO,
  isSelect: false,
  value: '',
  controlId: '',
}
//图片
const textImageInput: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '图片', // 描述值
  option: '', //选项
  minWidth: 0, //最小宽度
  backgroundColor: '', //背景颜色
  color: '', //字体颜色
  borderType: '', //边框类型
  border: '', //边框
  borderWidth: 0, //边框宽度
  borderColor: '', //边框颜色
  editHandleType: '', // 操作的类型
  type: ElementType.IMAGE,
  url: '',
  value: '',
  controlId: '',
}
//条形码
const textBarCodeInput: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '条形码', // 描述值
  type: ElementType.BAR_CODE,
  width: 160, //设置条之间的宽度
  height: 50, //高度
  url: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHoAAAA4CAYAAAAyyeyDAAAAAXNSR0IArs4c6QAAAupJREFUeF7tnMttwzAMhp0BCmSJ3nLsLJ0jx47Qo+foLDnmVnSHAB0ghZyooRlaVP2orfjLpYn1oMWf/ElKQjdf5/O54vPwGtgA9MNj3CwQoNeBM0CvBGeAXjXQry8vzfo/DocqfA9/wyc+j23yWewbFRfHxD56Lvk8jtFypZwuWZZc+c6pcZ5cvd44r3wu9aS/az1JPWqddulY6kS/r8bI6hvHmDEaoG9GLg0XoIX349EXFtR60MyIRyuj0SEghyqh7kuolR+oW+QeMt6nYj8x2qAskrFbIksyduUYsu77yoasW5WAVnbslU9eO+XVNWGijr6Yihfb9Z6BtTdBHX3drGHD5JZJe0wjKxU2TAYYEFk3WXeLxtkCFVl2zoZI36TJG+e1exSpE0AdrwEaoO8OikjGBsRSz2O9djya8qq1j0x5pSjaOmwgRt/O/mUJadXnmoFkH21s7SONjjtjnEdzHv1rKNZ5qnUOy6EGhxqta0qpna++SZM3zmsnGSMZIxmTmwjSY7gc2L5kyVUirhK18iDOozmPbgxCMiXXfQ2jyKnfScZIxkjGSMa4123WzTkU2rfe9cZ57VA31A11Q90FUbc++eB3+RrgPx6Uj2HWCgA6S03ldwLo8jHMWgFAZ6mp/E4AXT6GWSsYBejv06l63++rz+OxJfR5t6ve6rp62m4r3Ue2hUGp9rnnD+839/qy0Ex0GhXoICcCK2VGoGJ7VFzf38Fw5pz/v+UPBTmMB+i6bvQYPDbXUFcPtKRuTc0pD8xV3FzzW6FjzvX18fBJPDrlIZrGJchSoVZ876L6OEfXeM/IhoaWqeVrR5gNaC04B8wumpSJ2VhUahlTyfIXD3TKADyvG6P9UeTPBrRHfbK8sjzJGz9Glv4XlhkqzwpdQ+QvhrqnBmpsxZc232KAlnE1ZsapzZJIPWNtqKxBfh+6lmNGybqHvgTjp9cAQE+v40VIAOhFwDD9SwD09DpehASAXgQM07/ED42zu7uTWhhnAAAAAElFTkSuQmCC',
  format: 'CODE128', //选择要使用的条形码类型
  value: '',
  controlId: '',
  // backgroundColor: '#ddffff', //设置条形码的背景
  // color: '#333333', //设置条和文本的颜色。
}
//二维码
const textQrCodeInput: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '二维码', // 描述值
  type: ElementType.QR_CODE,
  width: 160, //设置条之间的宽度
  height: 50, //高度
  url: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHoAAAA4CAYAAAAyyeyDAAAAAXNSR0IArs4c6QAAAupJREFUeF7tnMttwzAMhp0BCmSJ3nLsLJ0jx47Qo+foLDnmVnSHAB0ghZyooRlaVP2orfjLpYn1oMWf/ElKQjdf5/O54vPwGtgA9MNj3CwQoNeBM0CvBGeAXjXQry8vzfo/DocqfA9/wyc+j23yWewbFRfHxD56Lvk8jtFypZwuWZZc+c6pcZ5cvd44r3wu9aS/az1JPWqddulY6kS/r8bI6hvHmDEaoG9GLg0XoIX349EXFtR60MyIRyuj0SEghyqh7kuolR+oW+QeMt6nYj8x2qAskrFbIksyduUYsu77yoasW5WAVnbslU9eO+XVNWGijr6Yihfb9Z6BtTdBHX3drGHD5JZJe0wjKxU2TAYYEFk3WXeLxtkCFVl2zoZI36TJG+e1exSpE0AdrwEaoO8OikjGBsRSz2O9djya8qq1j0x5pSjaOmwgRt/O/mUJadXnmoFkH21s7SONjjtjnEdzHv1rKNZ5qnUOy6EGhxqta0qpna++SZM3zmsnGSMZIxmTmwjSY7gc2L5kyVUirhK18iDOozmPbgxCMiXXfQ2jyKnfScZIxkjGSMa4123WzTkU2rfe9cZ57VA31A11Q90FUbc++eB3+RrgPx6Uj2HWCgA6S03ldwLo8jHMWgFAZ6mp/E4AXT6GWSsYBejv06l63++rz+OxJfR5t6ve6rp62m4r3Ue2hUGp9rnnD+839/qy0Ex0GhXoICcCK2VGoGJ7VFzf38Fw5pz/v+UPBTmMB+i6bvQYPDbXUFcPtKRuTc0pD8xV3FzzW6FjzvX18fBJPDrlIZrGJchSoVZ876L6OEfXeM/IhoaWqeVrR5gNaC04B8wumpSJ2VhUahlTyfIXD3TKADyvG6P9UeTPBrRHfbK8sjzJGz9Glv4XlhkqzwpdQ+QvhrqnBmpsxZc232KAlnE1ZsapzZJIPWNtqKxBfh+6lmNGybqHvgTjp9cAQE+v40VIAOhFwDD9SwD09DpehASAXgQM07/ED42zu7uTWhhnAAAAAElFTkSuQmCC',
  format: 'CODE128', //选择要使用的条形码类型
  value: '',
  controlId: '',
  // backgroundColor: '#ddffff', //设置条形码的背景
  // color: '#333333', //设置条和文本的颜色。
}
//签名
const textSignatureInput: IElement = {
  code: '', // 公共标识、自定义标识。//公共标识大约自定义标识
  placeholder: '签名', // 描述值
  type: ElementType.SIGNATURE,
  width: 160, //设置条之间的宽度
  height: 50, //高度
  url: '',
  format: '', //选择要使用的条形码类型
  value: '',
  controlType: CONTROL_TYPE.TYPE1,
  controlId: '',
  // backgroundColor: '#ddffff', //设置条形码的背景
  // color: '#333333', //设置条和文本的颜色。
}
//文本框类型选项数据
const textInputOptions: IOptionsType[] = [
  { label: '{ }', value: CONTROL_TYPE.TYPE1 },
  { label: '[ ]', value: CONTROL_TYPE.TYPE2 },
]

//时间选择框数据
const dateInput: IdateInput = {
  format: 'yyyy-MM-dd HH:mm:ss',
  value: '',
}
//签名数据,图片数据
const Signature: ISignature = {
  width: 0,
  height: 0,
  value: '',
}
//表格初始化数据
const TableDefaultData: IElement = {
  placeholder: '表格', // 描述值
  borderType: '', //边框类型
  minWidth: 20, //单元格最小宽度
  minHeight: 20, //单元格最小高度
  borderColor: '', //边框颜色
  cols: [],
  rows: [],
  type: ElementType.TABLE,
  trArr: [],
}
//表格单元格初始化数据
const TablecellDefaultData: ITableCell = {
  borderType: '',
  specialLine: '',
  borderPosition: '',
  elementList: [],
  merged: '',
}
const initialData: IElement = {
  value: '',
  style: '16px SimSun',
  metrics: { ascent: 8, height: 16, width: 0 },
}
// 文本格式
const textFormat: IOptionsType[] = [
  { label: '', value: '无' },
  { label: 'text', value: '文本' },
  { label: 'number', value: '数值' },
  { label: 'integer', value: '整数' },
  { label: 'tel', value: '电话号码' },
  { label: 'email', value: '邮箱' },
]
//时间格式
const dateLayout: IOptionsType[] = [
  { label: 'yyyy年MM月dd日 HH时mm分ss秒', value: 'yyyy年MM月dd日 HH时mm分ss秒' },
  { label: 'yyyy年MM月dd日 HH时mm分', value: 'yyyy年MM月dd日 HH时mm分' },
  { label: 'yyyy年MM月dd日 HH时', value: 'yyyy年MM月dd日 HH时' },
  { label: 'yyyy年MM月dd日', value: 'yyyy年MM月dd日' },
  { label: 'yyyy年MM月', value: 'yyyy年MM月' },
  { label: 'MM月dd日', value: 'MM月dd日' },
  { label: 'yyyy-MM-dd HH:mm:ss', value: 'yyyy-MM-dd HH:mm:ss' },
  { label: 'yyyy-MM-dd HH:mm', value: 'yyyy-MM-dd HH:mm' },
  { label: 'yyyy-MM-dd', value: 'yyyy-MM-dd' },
  { label: 'yyyy-MM', value: 'yyyy-MM' },
  { label: 'MM-dd', value: 'MM-dd' },
  { label: 'yyyy/MM/dd HH:mm:ss', value: 'yyyy/MM/dd HH:mm:ss' },
  { label: 'yyyy/MM/dd HH:mm', value: 'yyyy/MM/dd HH:mm' },
  { label: 'yyyy/MM/dd', value: 'yyyy/MM/dd' },
  { label: 'yyyy/MM', value: 'yyyy/MM' },
  { label: 'MM/dd', value: 'MM/dd' },
]

// 颜色数据
const colorOptions: IOptionsType[] = [
  {
    label: '黑色',
    value: '#000000',
    children: [
      { label: '黑色1', value: '#000000' },
      { label: '黑色2', value: '#222' },
      { label: '黑色3', value: '#444' },
      { label: '黑色4', value: '#666' },
      { label: '黑色5', value: '#888' },
      { label: '黑色6', value: '#ccc' },
      { label: '黑色7', value: '#eee' },
      { label: '黑色8', value: '#fff' },
    ],
  },
  {
    label: '红色',
    value: '#FF0000',
    children: [
      { label: '红色1', value: '#FF0000' },
      { label: '红色2', value: '#FF1E1E' },
      { label: '红色3', value: '#FF3F3F' },
      { label: '红色4', value: '#FF5A5A' },
      { label: '红色5', value: '#FE7979' },
      { label: '红色6', value: '#FE9797' },
      { label: '红色7', value: '#FFAEAE' },
      { label: '红色8', value: '#FFE4E4' },
    ],
  },
  {
    label: '绿色',
    value: '#027E08',
    children: [
      { label: '绿色1', value: '#027E08' },
      { label: '绿色2', value: '#118817' },
      { label: '绿色3', value: '#258C2A' },
      { label: '绿色4', value: '#388F3C' },
      { label: '绿色5', value: '#49934C' },
      { label: '绿色6', value: '#70B473' },
      { label: '绿色7', value: '#90CC93' },
      { label: '绿色8', value: '#C4E8C6' },
    ],
  },
  {
    label: '蓝色',
    value: '#007DFE',
    children: [
      { label: '蓝色1', value: '#007DFE' },
      { label: '蓝色2', value: '#409EFF' },
      { label: '蓝色3', value: '#5AABFF' },
      { label: '蓝色4', value: '#6FB5FE' },
      { label: '蓝色5', value: '#8BC3FE' },
      { label: '蓝色6', value: '#AAD3FE' },
      { label: '蓝色7', value: '#CCE4FE' },
      { label: '蓝色8', value: '#EDF6FF' },
    ],
  },
  {
    label: '黄色',
    value: '#FFD700',
    children: [
      { label: '黄色1', value: '#FFD700' },
      { label: '黄色2', value: '#FCEE21' },
      { label: '黄色3', value: '#FAF136' },
      { label: '黄色4', value: '#F8F550' },
      { label: '黄色5', value: '#F6F965' },
      { label: '黄色6', value: '#F4FA7A' },
      { label: '黄色7', value: '#F2FA8F' },
      { label: '黄色8', value: '#F0FBAA' },
    ],
  },
  {
    label: '青色',
    value: '#00FFFF',
    children: [
      { label: '青色1', value: '#00FFFF' },
      { label: '青色2', value: '#33FFFF' },
      { label: '青色3', value: '#66FFFF' },
      { label: '青色4', value: '#99FFFF' },
      { label: '青色5', value: '#CCFFFF' },
      { label: '青色6', value: '#E5FFFF' },
      { label: '青色7', value: '#F0FFFF' },
      { label: '青色8', value: '#F5FFFF' },
    ],
  },
  {
    label: '紫色',
    value: '#8A0396',
    children: [
      { label: '紫色1', value: '#8A0396' },
      { label: '紫色2', value: '#A51BB1' },
      { label: '紫色3', value: '#BC36C8' },
      { label: '紫色4', value: '#CB4CD6' },
      { label: '紫色5', value: '#DD68E7' },
      { label: '紫色6', value: '#ED8BF5' },
      { label: '紫色7', value: '#F3ACF9' },
      { label: '紫色8', value: '#F4CBF8' },
    ],
  },
  {
    label: '粉色',
    value: '#FF69B4',
    children: [
      { label: '粉色1', value: '#FF69B4' },
      { label: '粉色2', value: '#FCA3C5' },
      { label: '粉色3', value: '#FCC7D8' },
      { label: '粉色4', value: '#FCEAEF' },
      { label: '粉色5', value: '#FDF0F4' },
      { label: '粉色6', value: '#FDF5F8' },
      { label: '粉色7', value: '#FDF9FA' },
      { label: '粉色8', value: '#FEFBFC' },
    ],
  },
]
const borderOptions: IOptionsType[] = [
  { value: 'all', label: '四周边框' },
  { value: 'top', label: '上边框' },
  { value: 'bottom', label: '下边框' },
  { value: 'left', label: '左边框' },
  { value: 'right', label: '右边框' },
]
const borderTypeOptions: IOptionsType[] = [
  { value: BorderType.NONE, label: '无' },
  { value: BorderType.SOLID, label: '实线' },
  { value: BorderType.DASHED, label: '虚线' },
  { value: BorderType.DOTTED, label: '点线' },
  { value: BorderType.DOUBLE, label: '双线' },
]
const Metadata: IMetadata[] = [
  {
    id: 299,
    parentId: 298,
    parentName: '',
    en: 'orgId',
    code: 'META01812',
    name: '机构ID',
    childList: [
      {
        id: 500,
        parentId: 299,
        parentName: '',
        en: 'orgId1',
        code: 'META05555',
        name: '机构32',
        childList: [],
      },
    ],
  },
  {
    id: 300,
    parentId: 298,
    parentName: '',
    en: 'orgName',
    code: 'META01813',
    name: '机构名称',
    childList: [],
  },
  {
    id: 393,
    parentId: 298,
    parentName: '',
    en: 'orgCode',
    code: 'META04035',
    name: '组织机构代码',
    childList: [],
  },
  {
    id: 575,
    parentId: 298,
    parentName: '',
    en: 'referralInstitution',
    code: 'META04347',
    name: '转诊机构',
    childList: [],
  },
  {
    id: 607,
    parentId: 298,
    parentName: '',
    en: 'institutionalLeader',
    code: 'META04452',
    name: '机构负责人',
    childList: [],
  },
  {
    id: 776,
    parentId: 298,
    parentName: '',
    en: 'orgNameTwo',
    code: 'META10254',
    name: '机构名称2',
    childList: [],
  },
]

export {
  textInput,
  textInputOptions,
  dateInput,
  Signature,
  dateLayout,
  textFormat,
  colorOptions,
  borderOptions,
  borderTypeOptions,
  textdropDownBox,
  Metadata,
  textdateInput, //日期初始化数据
  textcheckInput, //多选框初始化数据
  textRadioInput, //单选框初始化数据
  textImageInput,
  textBarCodeInput,
  textQrCodeInput,
  textSignatureInput,
  TableDefaultData, //表格默认数据
  TablecellDefaultData, //表格单元格默认数据
  initialData, //初始数据
}
