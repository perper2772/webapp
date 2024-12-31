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
        options: [],
        remoteOptions: [],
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
function _sfc_render(e, r, t, i, u, s) {
  const n = require$$0.resolveComponent('el-checkbox'),
    l = require$$0.resolveComponent('el-checkbox-group')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      l,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': r[0] || (r[0] = (o) => (e.module.options.defaultValue = o)),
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
                    key: o[e.module.options.props.value],
                    value: o[e.module.options.props.value],
                    style: require$$0.normalizeStyle({ display: e.module.options.inline ? 'inline-block' : 'block' }),
                  },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createTextVNode(
                        require$$0.toDisplayString(
                          e.module.options.showLabel ? o[e.module.options.props.label] : o[e.module.options.props.value]
                        ),
                        1
                      ),
                    ]),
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
