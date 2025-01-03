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
      initConfig = { defaultValue: '', disabled: !1, activeText: '', inactiveText: '' },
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
function _sfc_render(e, o, i, s, u, l) {
  const t = require$$0.resolveComponent('el-switch')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      t,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (n) => (e.module.options.defaultValue = n)),
        'active-text': e.module.options.activeText,
        'inactive-text': e.module.options.inactiveText,
        disabled: e.module.options.disabled,
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      ['modelValue', 'active-text', 'inactive-text', 'disabled', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
var v_switch = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_switch
