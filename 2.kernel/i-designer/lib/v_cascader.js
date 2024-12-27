'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
const _sfc_main = require$$0.defineComponent({
  name: 'v_cascader',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      initConfig = {
        defaultValue: [],
        width: '',
        placeholder: '',
        disabled: !1,
        clearable: !1,
        filterable: !1,
        remote: !0,
        remoteOptions: [],
        props: {},
        remoteFunc: '',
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
function _sfc_render(e, o, r, t, s, i) {
  const l = require$$0.resolveComponent('el-cascader')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      l,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (n) => (e.module.options.defaultValue = n)),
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
