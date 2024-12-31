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
        controls: !1,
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
function _sfc_render(e, o, t, r, i, s) {
  const l = require$$0.resolveComponent('el-time-picker')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      l,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (n) => (e.module.options.defaultValue = n)),
        placeholder: e.module.options.placeholder,
        readonly: e.module.options.readonly,
        editable: e.module.options.editable,
        clearable: e.module.options.clearable,
        format: e.module.options.format,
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
        'readonly',
        'editable',
        'clearable',
        'format',
        'disabled',
        'style',
        'onFocus',
        'onChange',
        'onBlur',
      ]
    )
  )
}
var v_timePicker = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_timePicker
