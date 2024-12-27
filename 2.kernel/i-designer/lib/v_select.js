'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
const _sfc_main = require$$0.defineComponent({
  name: 'v_select',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      initConfig = {
        defaultValue: '',
        width: '',
        multiple: !1,
        placeholder: '',
        remote: !1,
        showLabel: !1,
        filterable: !1,
        clearable: !1,
        disabled: !1,
        props: { label: 'label', value: 'value' },
        options: [],
        remoteOptions: [],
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
function _sfc_render(e, l, t, s, i, u) {
  const n = require$$0.resolveComponent('el-option'),
    r = require$$0.resolveComponent('el-select')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      r,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': l[0] || (l[0] = (o) => (e.module.options.defaultValue = o)),
        placeholder: e.module.options.placeholder,
        multiple: e.module.options.multiple,
        clearable: e.module.options.clearable,
        filterable: e.module.options.filterable,
        disabled: e.module.options.disabled,
        style: require$$0.normalizeStyle({ width: e.module.options.width }),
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
                    key: o[e.module.options.props.value],
                    value: o[e.module.options.props.value],
                    label: e.module.options.showLabel ? o[e.module.options.props.label] : o[e.module.options.props.value],
                  },
                  null,
                  8,
                  ['value', 'label']
                )
              )
            ),
            128
          )),
        ]),
        _: 1,
      },
      8,
      ['modelValue', 'placeholder', 'multiple', 'clearable', 'filterable', 'disabled', 'style', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
var v_select = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_select
