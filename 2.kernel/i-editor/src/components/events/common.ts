// 引入 Vue 相关函数和组件
import { createApp, h, Component, VNode } from 'vue'
import { ElementType } from '../../dataset/enum/ElementType'
// import install from '@/install.ts' // 自定义插件安装函数
import Popover from './Popover.vue' // 弹出层容器组件
import CommonDict from './components/CommonDict.vue' // 公共字典事件组件
import BaseDict from './components/BaseDict.vue' // 基础字典事件组件
import AreaCascader from './components/AreaCascader.vue' // 省市区事件组件
import DiagImport from './components/DiagImport.vue' // 诊断引入组件
import DatePanel from './components/DatePanel.vue' // 日期组件
import DropDown from './components/DropDown.vue' // 下拉选项组件
import Signature from './components/Signature.vue' // 签名组件
import StandardDictCode from './components/StandardDictCode.vue' // 标准码字典
import MenstrualHistory from './components/MenstrualHistory.vue' // 月经史
import { IElement } from '../../interface/IElementList'
import Editor from '../../core/Editor'

/** 选项基础类型 */
interface Options {
  value: string
  label: string
}

/** 弹出框模式 */
export enum Model {
  POPOVER = 'popover', // 弹出层模式
  DIALOG = 'dialog', // 对话框模式
}

/** 弹出框配置参数 */
interface PopoverConfig {
  title?: string
  width?: number
  height?: number
}

/** 事件配置项类型 */
export interface EventConfig {
  /** 使用的 Vue 组件 */
  component: Component
  /** 支持的事件类型数组 */
  sourceType: string | string[]
  /** 弹出框配置 */
  popover?: PopoverConfig
  /** 组件props参数 */
  props?: string[]
  /** 弹出框模式 */
  model: Model
}

/** 弹出框创建参数 */
interface PopoverBoxConfig extends PopoverConfig {
  /** 渲染内容区域组件 */
  component: () => VNode
  /** 编辑器实例 */
  editor: Editor
  /** 弹出框模式 */
  model: Model
}

/** 事件属性值 */
export enum EventAttr {
  BASEDICT = 'baseDict',
  PERSONNEL = 'personnel',
  DEPT = 'dept',
  DIAGNOSIS = 'diagnosis',
  OPERATION = 'operation',
  PROVINCE = 'province',
  CITY = 'city',
  AREA = 'area',
  DATE = 'date',
  DIAG_IMPORT = 'diagImport',
  STANDARD_DICT_CODE = 'standardDictCode',
  DROPDOWNBOX = ElementType.DROP_DOWN_BOX,
  SIGNATURE = ElementType.SIGNATURE,
  MENSTRUAL_HISTORY = ElementType.MENSTRUAL_HISTORY,
}

/**
 * 事件类型选项列表
 * 用于前端展示的可选事件类型
 */
export const eventOptions: Options[] = [
  { label: '基础字典', value: EventAttr.BASEDICT },
  { label: '人员字典', value: EventAttr.PERSONNEL },
  { label: '科室字典', value: EventAttr.DEPT },
  { label: '诊断字典', value: EventAttr.DIAGNOSIS },
  { label: '手术字典', value: EventAttr.OPERATION },
  { label: '省级录入', value: EventAttr.PROVINCE },
  { label: '市级录入', value: EventAttr.CITY },
  { label: '区、县级录入', value: EventAttr.AREA },
  { label: '诊断引入', value: EventAttr.DIAG_IMPORT },
  { label: '签名组件', value: EventAttr.SIGNATURE },
  { label: '标准码字典', value: EventAttr.STANDARD_DICT_CODE },
]

/**
 * 事件类型配置表
 * 定义不同事件类型对应的组件和弹出框参数
 */
export const eventConfig: EventConfig[] = [
  /** 事件类型选项组件*/
  {
    component: BaseDict,
    sourceType: EventAttr.BASEDICT,
    model: Model.DIALOG,
    popover: { title: '基础字典', width: 550, height: 450 },
    props: ['code'],
  },
  {
    component: AreaCascader,
    model: Model.DIALOG,
    sourceType: [EventAttr.PROVINCE, EventAttr.CITY, EventAttr.AREA], // 支持的事件类型
    popover: { title: '地区录入', width: 550, height: 450 },
    props: ['eventAttr'],
  },
  {
    component: CommonDict,
    model: Model.DIALOG,
    sourceType: [EventAttr.PERSONNEL, EventAttr.DEPT, EventAttr.DIAGNOSIS, EventAttr.OPERATION], // 支持的事件类型
    popover: { title: '公共字典', width: 550, height: 450 },
    props: ['eventAttr'],
  },
  {
    component: DiagImport,
    model: Model.DIALOG,
    sourceType: EventAttr.DIAG_IMPORT,
    popover: { title: '诊断录入', width: 550, height: 350 },
    props: [],
  },
  {
    component: StandardDictCode,
    model: Model.DIALOG,
    sourceType: EventAttr.STANDARD_DICT_CODE,
    popover: { title: '标准码字典', width: 550, height: 450 },
    props: ['code'],
  },
  /** 自定义组件*/
  {
    component: DatePanel, //日期
    model: Model.POPOVER,
    sourceType: EventAttr.DATE,
    props: ['format'],
  },
  {
    component: DropDown, //下拉选项
    model: Model.POPOVER,
    sourceType: EventAttr.DROPDOWNBOX,
    props: ['option', 'isSelection'],
  },
  {
    component: Signature, //签名
    model: Model.DIALOG,
    sourceType: EventAttr.SIGNATURE,
    popover: { title: '签名', width: 270 },
    props: ['code'],
  },
  {
    component: MenstrualHistory, //月经史
    model: Model.DIALOG,
    sourceType: EventAttr.MENSTRUAL_HISTORY,
    popover: { title: '月经史', width: 400 },
    props: ['data'],
  },
]

/**
 * 打开弹出框配置弹窗
 * @param eventType 事件类型
 * @returns Promise 返回用户选择的数据
 */
export const popoverBox = async (editor: Editor, currentEl: IElement | undefined, eventType: EventAttr): Promise<any> => {
  return new Promise<any>((resolve) => {
    // 查找匹配的事件
    const eventItem = eventConfig.find((i: EventConfig) =>
      // 如果 sourceType 是数组，则检查是否包含 eventType，否则直接比较
      Array.isArray(i.sourceType) ? i.sourceType.includes(eventType) : i.sourceType === eventType
    )

    if (!eventItem) return

    // 用于存储组件的 props 参数
    const componentProps: Record<string, any> = {}
    // 如果 eventItem 有 props 属性且 currentEl 存在，则将 currentEl 的对应属性赋值给 componentProps
    if (eventItem.props?.length && currentEl) {
      for (const key of eventItem.props) {
        if (key in currentEl) componentProps[key] = currentEl[key]
      }
    }

    // 创建弹出框实例
    const popoverInstance = createPopoverBox({
      ...eventItem.popover,
      model: eventItem.model,
      editor,
      // 渲染内容区域组件
      component: () =>
        h(eventItem.component, {
          ...componentProps,
          editor,
          close: () => popoverInstance.close(),
          confirm: (data: any) => {
            resolve(data) // 提交数据
            popoverInstance.close() // 关闭弹出框
          },
        }),
    })
  })
}

/**
 * 创建自定义弹出框
 * @param config 弹出框配置参数
 * @returns 包含关闭方法的对象
 */
const createPopoverBox = (config: PopoverBoxConfig) => {
  // 创建 Vue 应用实例
  const popoverApp = createApp(Popover, { ...config, close: close })

  //   install(popoverApp) // 安装自定义插件

  // 创建挂载容器
  const div = document.createElement('div')
  div.style.display = 'inline-block'
  const container = config.editor.getContainerParentNode()
  container.appendChild(div)
  popoverApp.mount(div)

  /** 关闭并销毁弹出框 */
  function close() {
    popoverApp.unmount()
    container.removeChild(div)
    if (config.model == Model.POPOVER) document.removeEventListener('mousedown', handleClickOutside)
  }

  //点击div外部关闭
  function handleClickOutside(event: MouseEvent) {
    const target = event.target as Node
    // 如果点击在当前弹窗div内不关闭
    if (div.contains(target)) return
    close()
  }

  // 监听点击事件
  if (config.model == Model.POPOVER) document.addEventListener('mousedown', handleClickOutside)
  return {
    close,
  }
}
