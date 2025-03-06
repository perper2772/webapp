'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const _sfc_main = require$$0.defineComponent({
  name: 'v_cascader',
  props: { module: { type: Object, default: null } },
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
function _sfc_render(e, o, n, s, t, u) {
  const r = require$$0.resolveComponent('el-cascader')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      r,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (l) => (e.module.options.defaultValue = l)),
        options: e.module.options.remoteOptions,
        placeholder: e.module.options.placeholder,
        filterable: e.module.options.filterable,
        clearable: e.module.options.clearable,
        disabled: e.module.options.disabled,
        style: require$$0.normalizeStyle({ width: e.module.options.width }),
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      ['modelValue', 'options', 'placeholder', 'filterable', 'clearable', 'disabled', 'style', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
var v_cascader = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_cascader
