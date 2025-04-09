'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue')
require('./cjs.js')
var index = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const _sfc_main = require$$0.defineComponent({
  name: 'v_datePicker',
  props: { module: { type: Object, default: null }, model: { type: Object } },
  components: {},
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      focus = () => {
        eval(_this.module.options.event.focus)
      },
      change = () => {
        eval(_this.module.options.event.change)
      },
      blur = () => {
        eval(_this.module.options.event.blur)
      }
    return { focus, change, blur }
  },
})
function _sfc_render(e, o, n, t, u, a) {
  const r = require$$0.resolveComponent('el-date-picker')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      r,
      {
        modelValue: e.model[e.module.model],
        'onUpdate:modelValue': o[0] || (o[0] = (l) => (e.model[e.module.model] = l)),
        placeholder: e.module.options.placeholder,
        type: e.module.type,
        readonly: e.module.options.readonly,
        editable: e.module.options.editable,
        clearable: e.module.options.clearable,
        format: e.module.options.format,
        'value-format': e.module.options.valueFormat,
        disabled: e.module.options.disabled,
        style: require$$0.normalizeStyle({ width: e.module.options.width }),
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      [
        'modelValue',
        'placeholder',
        'type',
        'readonly',
        'editable',
        'clearable',
        'format',
        'value-format',
        'disabled',
        'style',
        'onFocus',
        'onChange',
        'onBlur',
      ]
    )
  )
}
var v_datePicker = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_datePicker
