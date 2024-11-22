import { buildProps, iconPropType } from '@e-hit/shared--utils'

export const vContentProps = buildProps({
  /**
   * @description whether to align the header and footer in center
   */
  center: Boolean,
  /**
   * @description whether to align the dialog both horizontally and vertically
   */
  alignCenter: Boolean,
  /**
   * @description custom close icon, default is Close
   */
  closeIcon: {
    type: iconPropType,
  },
  /**
   * @deprecated will be removed in version 2.4.0, please use class
   */
  customClass: {
    type: String,
    default: '',
  },
  /**
   * @description enable dragging feature for Dialog
   */
  draggable: {
    type: Boolean,
    default: true,
  },
  /**
   * @description whether the Dialog takes up full screen
   */
  fullscreen: Boolean,
  /**
   * @description whether to show a close button
   */
  showClose: {
    type: Boolean,
    default: true,
  },
  /**
   * @description title of Dialog. Can also be passed with a named slot (see the following table)
   */
  title: {
    type: String,
    default: '',
  },
  /**
   * @description header's aria-level attribute
   */
  ariaLevel: {
    type: String,
    default: '2',
  },
  /**
   * @description 移动右下角改变大小
   */
  resizable: {
    type: [Boolean, String],
    default: true,
  },
  /***
   * @description 最小化
   */
  minimize: {
    type: Boolean,
    default: true,
  },
  /***
   * @description 最大化
   */
  maxmize: {
    type: Boolean,
    default: true,
  },
} as const)

export const dialogContentEmits = {
  close: () => true,
}
