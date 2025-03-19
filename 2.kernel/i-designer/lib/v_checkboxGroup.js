'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const _sfc_main = require$$0.defineComponent({
  name: 'v_checkboxGroup',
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
function _sfc_render(e, r, u, t, i, s) {
  const n = require$$0.resolveComponent('el-checkbox'),
    l = require$$0.resolveComponent('el-checkbox-group')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      l,
      {
        modelValue: e.model[e.module.model],
        'onUpdate:modelValue': r[0] || (r[0] = (o) => (e.model[e.module.model] = o)),
        style: require$$0.normalizeStyle({ width: e.module.options.width }),
        disabled: e.module.options.disabled,
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      {
        default: require$$0.withCtx(() => [
          (require$$0.openBlock(!0),
          require$$0.createElementBlock(
            require$$0.Fragment,
            null,
            require$$0.renderList(
              e.module.options.remote ? e.module.options.remoteOptions : e.module.options.options,
              (o) => (
                require$$0.openBlock(),
                require$$0.createBlock(
                  n,
                  {
                    key: o.value,
                    value: o.value,
                    style: require$$0.normalizeStyle({ display: e.module.options.inline ? 'inline-block' : 'block' }),
                  },
                  {
                    default: require$$0.withCtx(() => [require$$0.createTextVNode(require$$0.toDisplayString(o.label), 1)]),
                    _: 2,
                  },
                  1032,
                  ['value', 'style']
                )
              )
            ),
            128
          )),
        ]),
        _: 1,
      },
      8,
      ['modelValue', 'style', 'disabled', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
var v_checkboxGroup = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_checkboxGroup
