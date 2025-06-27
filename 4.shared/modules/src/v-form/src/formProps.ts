import { buildProps, definePropType, isBoolean } from '@e-hit/shared--utils'
import { type ExtractPropTypes, PropType } from 'vue'

export interface Item {
  item: any
  prop: string
  subassembly: String
}

export interface FieldsItem {
  prop: String
  label?: String
  span?: number
  subassembly?: string | Function | Object
  subOptions?: Object
}

// export interface VFormProps {
//   fields: FieldsItem[]
//   inline: boolean
//   model: Record<string, any>
//   rules: FormRules
//   showMessage: boolean
// }

export const formProps = buildProps({
  /**
   * @description whether to append Dialog itself to body. A nested Dialog should have this attribute set to `true`
   */
  appendToBody: Boolean,
  /**
   * 选择数据 key 值设置
   * @description visibility of Dialog
   */
  modelValue: {
    type: Boolean,
    default: false,
  },
  /**
   * 是否显示 遮罩层
   * @description whether a mask is displayed
   */
  modal: {
    type: [Boolean, String],
    default: true,
  },
  title: {
    type: [String],
  },

  fields: {
    type: Array,
    default: Array as PropType<FieldsItem[]>,
  },
  inline: {
    type: Boolean,
    default: false,
  },
  model: {
    type: Object,
    default: () => ({}),
  },
  rules: {
    type: Object,
    default: () => ({}),
  },
  showMessage: {
    type: Boolean,
    default: false,
  },
} as const)

export type VFormProps = ExtractPropTypes<typeof formProps>
