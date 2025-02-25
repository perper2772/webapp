'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const _sfc_main = require$$0.defineComponent({
  name: 'v_select',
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
      },
      input = () => {
        eval(_this.module.options.event.input)
      },
      aryToObj = (e) => {
        const o = {}
        return (
          e.forEach((l) => {
            const u = l.value.replace(/\s+/g, '')
            o[u] = l.label
          }),
          o
        )
      }
    return { focus, change, blur, input, aryToObj }
  },
})
function _sfc_render(e, o, l, u, s, t) {
  const r = require$$0.resolveComponent('v-select')
  return e.module.options.remoteFunc
    ? (require$$0.openBlock(),
      require$$0.createBlock(
        r,
        {
          key: 0,
          modelValue: e.module.options.defaultValue,
          'onUpdate:modelValue': o[0] || (o[0] = (n) => (e.module.options.defaultValue = n)),
          remoteOptions: e.module.options.remoteOptions,
          url: e.module.options.remoteFunc,
          params: e.aryToObj(e.module.options.params),
          placeholder: e.module.options.placeholder,
          multiple: e.module.options.multiple,
          clearable: e.module.options.clearable,
          filterable: e.module.options.filterable,
          disabled: e.module.options.disabled,
          code: e.module.options.value,
          label: e.module.options.label,
          style: require$$0.normalizeStyle({ width: e.module.options.width }),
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
    : (require$$0.openBlock(),
      require$$0.createBlock(
        r,
        {
          key: 1,
          modelValue: e.module.options.defaultValue,
          'onUpdate:modelValue': o[1] || (o[1] = (n) => (e.module.options.defaultValue = n)),
          options: e.module.options.options,
          placeholder: e.module.options.placeholder,
          multiple: e.module.options.multiple,
          code: e.module.options.value,
          label: e.module.options.label,
          clearable: e.module.options.clearable,
          filterable: e.module.options.filterable,
          disabled: e.module.options.disabled,
          style: require$$0.normalizeStyle({ width: e.module.options.width }),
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
var v_select = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_select
