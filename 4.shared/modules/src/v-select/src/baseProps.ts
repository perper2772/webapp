import { buildProps, definePropType, isBoolean } from '@e-hit/shared--utils'

export interface Option {
  label: string
  code: string
}

export const baseProps = buildProps({
  /**
   * v-model 绑定的值
   * @description v-model
   */
  modelValue: {
    type: [String, Number, null, Array<any>],
    default: '',
  },
  /**
   *  @description 请求后端 url 接口值
   */
  url: {
    type: String,
    default: '',
  },
  /**
   * @description 是否过滤搜索
   */
  filterable: {
    type: Boolean,
    default: false,
  },
  /**
   * @description 是否远程搜索
   */
  remote: {
    type: Boolean,
    default: false,
  },
  remoteName: {
    type: String,
    default: 'keyword',
  }, // 远程搜索字段
  /**
   *  手段传入数据，数据源值
   * */
  options: {
    type: Object,
    default: () => [],
  },
  /**
   * @description 选中展示的值
   */
  inputlabel: {
    type: [String, Number, null, Array<any>],
  },
  /**
   * @description 提示语
   */
  placeholder: {
    type: String,
    default: '请选择',
  },
  /**
   * @description 数据源需要选中的code值
   */
  code: {
    type: String,
    default: 'value',
  },
  /**
   * @description 数据源选中需要回显的label值
   */
  label: {
    type: String,
    default: 'label',
  },
  /**
   * @description 名称后面显示值
   * */
  codeName: {
    type: String,
    default: '',
  },
  /**
   * @description 请求后端的字段
   */
  params: {
    type: Object,
    default: () => ({}),
  },
  /**
   * @description 请求后端接口的类型，默认 post
   */
  type: {
    type: String,
    default: 'post',
  },
  /**
   * @description 是否默认选中第一条数据
   */
  autoSelect: {
    type: Boolean,
    default: false,
  },
  /**
   * @description 加载组件首次是否请求
   */
  initFetch: {
    type: Boolean,
    default: true,
  },
  /**
   * @description 是否有清除按钮可以清除
   */
  clearable: {
    type: Boolean,
    default: true,
  },
  /**
   * @description 自定义请求参数设置
   */
  requestConfig: {
    type: Object,
    default: () => ({}),
  },
} as const)
