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
  name: 'v_rate',
  props: { module: { type: Object, default: null }, model: { type: Object } },
  components: {},
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      focus = () => {
        eval(_this.module.options.event.focus)
      },
      change = () => {
        const e = `${_this.module.options.event.change} `
        new Function('model', e)(props.model)
      },
      blur = () => {
        eval(_this.module.options.event.blur)
      }
    return { focus, change, blur }
  },
})
function _sfc_render(e, o, l, u, s, t) {
  const r = require$$0.resolveComponent('el-rate')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      r,
      {
        modelValue: e.model[e.module.model],
        'onUpdate:modelValue': o[0] || (o[0] = (n) => (e.model[e.module.model] = n)),
        max: e.module.options.max,
        'allow-half': e.module.options.allowHalf,
        disabled: e.module.options.disabled,
        clearable: e.module.options.clearable,
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      ['modelValue', 'max', 'allow-half', 'disabled', 'clearable', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
var v_rate = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_rate
