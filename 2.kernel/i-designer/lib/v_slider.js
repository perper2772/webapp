'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
const _sfc_main = require$$0.defineComponent({
  name: 'v_switch',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      initConfig = { defaultValue: 0, width: '', min: 0, max: 100, step: 1, disabled: !1, range: !1 },
      Initializer = function () {
        _this.module.options && (_this.module.options = index.cjs(initConfig, _this.module.options))
      },
      focus = () => {
        eval(_this.module.options.event.focus)
      },
      change = () => {
        eval(_this.module.options.event.change)
      },
      blur = () => {
        eval(_this.module.options.event.blur)
      }
    return Initializer(), { focus, change, blur }
  },
})
function _sfc_render(e, o, s, t, l, r) {
  const n = require$$0.resolveComponent('el-slider')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      n,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (i) => (e.module.options.defaultValue = i)),
        min: e.module.options.min,
        max: e.module.options.max,
        step: e.module.options.step,
        range: e.module.options.range,
        disabled: e.module.options.disabled,
        style: require$$0.normalizeStyle({ width: e.module.options.width }),
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      ['modelValue', 'min', 'max', 'step', 'range', 'disabled', 'style', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
var v_slider = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_slider
