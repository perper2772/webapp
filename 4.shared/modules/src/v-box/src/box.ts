import { definePropType, buildProps } from '@e-hit/shared--utils/src/vue/props/runtime'
import { PatchFlags, mutable } from '@e-hit/shared--utils'
import type { AppContext, ExtractPropTypes, VNode } from 'vue'
import type { Mutable } from '@e-hit/shared--utils'
import type MessageConstructor from './box.vue'
import { isClient } from '@vueuse/core'

export const messageTypes = ['success', 'info', 'warning', 'error'] as const

export type messageType = (typeof messageTypes)[number]

export interface MessageConfigContext {
  max?: number
}

export interface messageList {
  msg: String
  info: any
  expand: boolean
}

export const messageDefaults = mutable({
  customClass: '',
  center: false,
  dangerouslyUseHTMLString: false,
  duration: 3000,
  icon: undefined,
  id: '',
  message: '',
  onClose: undefined,
  onClearMsg: undefined,
  showClose: false,
  type: 'info',
  plain: false,
  offset: 68,
  zIndex: 0,
  grouping: false,
  repeatNum: 1,
  appendTo: isClient ? document.body : (undefined as never),
  list: [] as messageList[],
  draggable: true,
  top: undefined,
  left: undefined,
  right: undefined,
  bottom: undefined,
} as const)

export const messageProps = buildProps({
  /**
   * @description custom class name for Message
   */
  customClass: {
    type: String,
    default: messageDefaults.customClass,
  },
  /**
   * @description The position of the message
   */
  top: {
    type: Number,
    default: messageDefaults.top,
  },
  /**
   * @description The position of the message
   */
  left: {
    type: Number,
    default: messageDefaults.left,
  },
  /**
   * @description The position of the message
   */
  right: {
    type: Number,
    default: messageDefaults.right,
  },
  /**
   * @description The position of the message
   */
  bottom: {
    type: Number,
    default: messageDefaults.bottom,
  },
  /**
   * @description whether to center the text
   */
  center: {
    type: Boolean,
    default: messageDefaults.center,
  },
  /**
   * @description whether `message` is treated as HTML string
   */
  dangerouslyUseHTMLString: {
    type: Boolean,
    default: messageDefaults.dangerouslyUseHTMLString,
  },
  /**
   * @description display duration, millisecond. If set to 0, it will not turn off automatically
   */
  duration: {
    type: Number,
    default: messageDefaults.duration,
  },
  /**
   * @description custom icon component, overrides `type`
   */
  // icon: {
  //   type: iconPropType,
  //   default: messageDefaults.icon,
  // },
  /**
   * @description message dom id
   */
  id: {
    type: String,
    default: messageDefaults.id,
  },
  /**
   * @description message text
   */
  message: {
    type: definePropType<string | VNode | (() => VNode)>([String, Object, Function]),
    default: messageDefaults.message,
  },
  /**
   * @description callback function when closed with the message instance as the parameter
   */
  onClose: {
    type: definePropType<() => void>(Function),
    default: messageDefaults.onClose,
  },
  onClearMsg: {
    type: definePropType<() => void>(Function),
    default: messageDefaults.onClearMsg,
  },
  /**
   * @description whether to show a close button
   */
  showClose: {
    type: Boolean,
    default: messageDefaults.showClose,
  },
  /**
   * @description message type
   */
  type: {
    type: String,
    values: messageTypes,
    default: messageDefaults.type,
  },
  /**
   * @description whether message is plain
   */
  plain: {
    type: Boolean,
    default: messageDefaults.plain,
  },
  /**
   * @description set the distance to the top of viewport
   */
  offset: {
    type: Number,
    default: messageDefaults.offset,
  },
  /**
   * @description input box size
   */
  zIndex: {
    type: Number,
    default: messageDefaults.zIndex,
  },
  /**
   * @description merge messages with the same content, type of VNode message is not supported
   */
  grouping: {
    type: Boolean,
    default: messageDefaults.grouping,
  },
  /**
   * @description The number of repetitions, similar to badge, is used as the initial number when used with `grouping`
   */
  repeatNum: {
    type: Number,
    default: messageDefaults.repeatNum,
  },
  list: {
    type: Array<messageList>,
    default: messageDefaults.list,
  },
  draggable: {
    type: Boolean,
    default: messageDefaults.draggable,
  },
} as const)
export type MessageProps = ExtractPropTypes<typeof messageProps>

export const messageEmits = {
  destroy: () => true,
}
export type MessageEmits = typeof messageEmits

export type MessageInstance = InstanceType<typeof MessageConstructor>

export type MessageOptions = Partial<
  Mutable<
    Omit<MessageProps, 'id'> & {
      appendTo?: HTMLElement | string
    }
  >
>
export type MessageParams = MessageOptions | MessageOptions['message']
export type MessageParamsNormalized = Omit<MessageProps, 'id'> & {
  /**
   * @description set the root element for the message, default to `document.body`
   */
  appendTo: HTMLElement
}
export type MessageOptionsWithType = Omit<MessageOptions, 'type'>
export type MessageParamsWithType = MessageOptionsWithType | MessageOptions['message']

export interface MessageHandler {
  /**
   * @description close the Message
   */
  close: () => void
  /**
   * @description closeRolve the Message
   */
  // clearMsg: (falg: Boolean) => void
}

export type MessageFn = {
  (options?: MessageParams, appContext?: null | AppContext): MessageHandler
  closeAll(type?: messageType): void
}
export type MessageTypedFn = (options?: MessageParamsWithType, appContext?: null | AppContext) => MessageHandler

export interface Message extends MessageFn {
  success: MessageTypedFn
  warning: MessageTypedFn
  info: MessageTypedFn
  error: MessageTypedFn
}
