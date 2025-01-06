'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
const _sfc_main = require$$0.defineComponent({
  name: 'v_inputNumber',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      initConfig = {
        defaultValue: 0,
        required: !1,
        dataType: 'string',
        pattern: '',
        placeholder: '',
        disabled: !1,
        size: 'default',
        rules: {},
        labelwidth: '0',
        style: '',
        controls: !0,
      },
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
function _sfc_render(e, o, t, r, i, u) {
  const n = require$$0.resolveComponent('el-input-number')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      n,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (l) => (e.module.options.defaultValue = l)),
        placeholder: e.module.options.placeholder,
        readonly: e.module.options.readonly,
        style: require$$0.normalizeStyle({ width: e.module.options.width }),
        max: e.module.options.max,
        min: e.module.options.min,
        controls: e.module.options.controls,
        disabled: e.module.options.disabled,
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      ['modelValue', 'placeholder', 'readonly', 'style', 'max', 'min', 'controls', 'disabled', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
var v_inputNumber = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_inputNumber
