'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var o = require('vue'),
  m = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const b = o.defineComponent({
  name: 'v_select',
  props: { module: { type: Object, default: null }, model: { type: Object } },
  components: {},
  setup(e, l) {
    return (
      o.getCurrentInstance(),
      {
        focus: () => {},
        change: () => {},
        blur: () => {},
        input: () => {},
        aryToObj: (n) => {
          const r = {}
          return (
            n.forEach((s) => {
              const i = s.value.replace(/\s+/g, '')
              r[i] = s.label
            }),
            r
          )
        },
      }
    )
  },
})
function c(e, l, d, a, t, p) {
  const u = o.resolveComponent('v-select')
  return e.module.options.remoteFunc
    ? (o.openBlock(),
      o.createBlock(
        u,
        {
          key: 0,
          modelValue: e.model[e.module.model],
          'onUpdate:modelValue': l[0] || (l[0] = (n) => (e.model[e.module.model] = n)),
          remoteOptions: e.module.options.remoteOptions,
          url: e.module.options.remoteFunc,
          params: e.aryToObj(e.module.options.params),
          placeholder: e.module.options.placeholder,
          multiple: e.module.options.multiple,
          clearable: e.module.options.clearable,
          filterable: e.module.options.filterable,
          disabled: e.module.options.disabled,
          code: e.module.options.code,
          label: e.module.options.label,
          style: o.normalizeStyle({ width: e.module.options.width }),
          onFocus: e.focus,
          onChange: e.change,
          onBlur: e.blur,
          onInput: e.input,
        },
        null,
        8,
        [
          'modelValue',
          'remoteOptions',
          'url',
          'params',
          'placeholder',
          'multiple',
          'clearable',
          'filterable',
          'disabled',
          'code',
          'label',
          'style',
          'onFocus',
          'onChange',
          'onBlur',
          'onInput',
        ]
      ))
    : (o.openBlock(),
      o.createBlock(
        u,
        {
          key: 1,
          modelValue: e.model[e.module.model],
          'onUpdate:modelValue': l[1] || (l[1] = (n) => (e.model[e.module.model] = n)),
          options: e.module.options.options,
          placeholder: e.module.options.placeholder,
          multiple: e.module.options.multiple,
          code: e.module.options.code,
          label: e.module.options.label,
          clearable: e.module.options.clearable,
          filterable: e.module.options.filterable,
          disabled: e.module.options.disabled,
          style: o.normalizeStyle({ width: e.module.options.width }),
          onFocus: e.focus,
          onChange: e.change,
          onBlur: e.blur,
          onInput: e.input,
        },
        null,
        8,
        [
          'modelValue',
          'options',
          'placeholder',
          'multiple',
          'code',
          'label',
          'clearable',
          'filterable',
          'disabled',
          'style',
          'onFocus',
          'onChange',
          'onBlur',
          'onInput',
        ]
      ))
}
var f = m._export_sfc(b, [['render', c]])
exports.default = f
