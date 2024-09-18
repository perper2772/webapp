import type { App } from 'vue'
import vSizeChange from './src/v-size-change'
import vSetColor from './src/v-set-color'
import vFocus from './src/v-foucs'
import sizeChange from './src/v-size-change'
import resizable from './src/v-resizable'
import draggable from './src/v-draggable'
import outsideClick from './src/v-outside-click'

export { vSizeChange, vFocus, vSetColor, outsideClick, sizeChange, resizable, draggable }
export const directives = { vSizeChange, vSetColor }

//提供自动注册
export default {
  install: (app: App) => {
    app.directive('size-change', vSizeChange)
    app.directive('set-color', vSetColor)
    app.directive('sizeChange', sizeChange)
    app.directive('resizable', resizable)
    app.directive('draggable', draggable)
    app.directive('outsideClick', outsideClick)
  },
}
