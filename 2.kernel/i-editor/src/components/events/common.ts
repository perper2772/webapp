// 引入 Vue 相关函数和组件
import { createApp, h, Component, VNode } from 'vue'
import install from '@/install.ts' // 自定义插件安装函数
import { ElementType } from '../../dataset/enum/ElementType'
import EventModal from './EventModal.vue' // 模态框容器组件
import CommonDict from './CommonDict.vue' // 公共字典事件组件
import BaseDict from './BaseDict.vue' // 基础字典事件组件
import AreaCascader from './AreaCascader.vue' // 省市区事件组件
import DatePanel from './DatePanel .vue' // 日期组件
import { IElement } from '../../interface/IElementList'

/** 选项基础类型 */
interface Options {
  value: string
  label: string
}

/** 模态框配置参数 */
interface ModalConfig {
  title: string
  width: string | number
  height?: string | number
}

/** 事件配置项类型 */
interface EventConfig {
  /** 使用的 Vue 组件 */
  component: Component
  /** 支持的事件类型数组 */
  sourceType: string | string[]
  /** 模态框配置 */
  modal: ModalConfig
  props?: string[]
}

/** 模态框创建参数 */
interface ModalBoxOptions extends ModalConfig {
  /** 渲染函数：返回要插入模态框的内容 */
  body: () => VNode
  /** 关闭模态框的回调函数 */
  close?: () => void
}

/**
 * 事件类型选项列表
 * 用于前端展示的可选事件类型
 */
export const eventOptions: Options[] = [
  { label: '基础字典', value: 'baseDict' },
  { label: '人员录入', value: 'personnel' },
  { label: '科室录入', value: 'dept' },
  { label: '诊断录入', value: 'diagnosis' },
  { label: '手术录入', value: 'operation' },
  { label: '省级录入', value: 'province' },
  { label: '市级录入', value: 'city' },
  { label: '区、县级录入', value: 'area' },
]

/**
 * 事件类型配置表
 * 定义不同事件类型对应的组件和模态框参数
 */
const eventConfig: EventConfig[] = [
  /**
   * 事件类型选项组件
   */
  {
    component: BaseDict,
    sourceType: 'baseDict',
    modal: { title: '字典录入', width: '700px', height: '500px' },
  },
  {
    component: AreaCascader,
    sourceType: ['province', 'city', 'area'], // 支持的事件类型
    modal: { title: '地区录入', width: '700px', height: '500px' },
    props: ['eventAttr'],
  },
  {
    component: CommonDict,
    sourceType: ['personnel', 'dept', 'diagnosis', 'operation'], // 支持的事件类型
    modal: { title: '数据录入', width: '700px', height: '500px' },
    props: ['eventAttr'],
  },
  /**
   * 自定义组件
   */
  {
    component: DatePanel, //日期
    sourceType: ElementType.DATE,
    modal: { title: '日期录入', width: '350px' },
    props: ['format'],
  },
]

/**
 * 打开事件配置弹窗
 * @param eventType 事件类型
 * @returns Promise 返回用户选择的数据
 */
export const eventModal = async (currentEl: IElement | undefined): Promise<any> => {
  return new Promise<any>((resolve) => {
    // 获取当前元素的事件属性或类型
    const eventType: string = currentEl?.eventAttr || currentEl?.type || ''

    // 查找匹配的事件配置
    const item = eventConfig.find((i: EventConfig) => {
      if (typeof i.sourceType === 'string') {
        return i.sourceType == eventType
      }
      return i.sourceType.includes(eventType)
    })

    if (!item) {
      throw new Error(`未找到 ${eventType} 对应的事件配置`)
    }

    // 提取当前元素的属性，匹配事件配置中定义的 props
    const componentProps: Record<string, any> = {}
    if (item.props) {
      for (const key in currentEl) {
        if (item.props.includes(key)) {
          componentProps[key] = currentEl[key]
        }
      }
    }

    // 创建模态框实例
    const app = eventModalBox({
      ...item.modal,
      // 渲染内容区域组件
      body: () => {
        return h(item.component, {
          ...componentProps,
          // 数据回调函数
          callback: (data: any) => {
            resolve(data) // 提交数据
            app.close() // 关闭模态框
          },
        })
      },
    })
  })
}

/**
 * 创建自定义模态框
 * @param options 模态框配置参数
 * @returns 包含关闭方法的对象
 */
const eventModalBox = (options: ModalBoxOptions) => {
  // 创建 Vue 应用实例
  const app = createApp(EventModal, { ...options, close: close })

  install(app) // 安装自定义插件

  // 创建挂载容器
  const div = document.createElement('div')
  document.body.appendChild(div)
  app.mount(div)

  /** 关闭并销毁模态框 */
  function close() {
    app.unmount()
    document.body.removeChild(div)
  }

  return {
    close,
  }
}
