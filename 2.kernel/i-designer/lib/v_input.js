'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
const _sfc_main = require$$0.defineComponent({
  name: 'v_input',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      initConfig = {
        defaultValue: '',
        required: !1,
        dataType: 'string',
        pattern: '',
        placeholder: '',
        disabled: !1,
        size: 'default',
        type: 'input',
        rules: {},
        labelwidth: '0',
        style: '',
        event: {},
        eventList: [
          { type: 'focus', function: '' },
          { type: 'change', function: '' },
          { type: 'blur', function: '' },
        ],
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
function _sfc_render(e, o, l, r, s, u) {
  const n = require$$0.resolveComponent('el-input')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock(
      require$$0.Fragment,
      null,
      [
        require$$0.createTextVNode(
          'sssssssss module.options.defaultValue ' + require$$0.toDisplayString(e.module.options.defaultValue) + ' ',
          1
        ),
        require$$0.createVNode(
          n,
          {
            modelValue: e.module.options.defaultValue,
            'onUpdate:modelValue': o[0] || (o[0] = (t) => (e.module.options.defaultValue = t)),
            type: e.module.type,
            placeholder: e.module.options.placeholder,
            style: require$$0.normalizeStyle({ width: e.module.options.width }),
            maxlength: parseInt(e.module.options.maxlength),
            step: e.module.options.step,
            append: e.module.options.append,
            clearable: e.module.options.clearable,
            readonly: e.module.options.readonly,
            rows: e.module.options.rows,
            prepend: e.module.options.prepend,
            disabled: e.module.options.disabled,
            onFocus: e.focus,
            onChange: e.change,
            onBlur: e.blur,
          },
          null,
          8,
          [
            'modelValue',
            'type',
            'placeholder',
            'style',
            'maxlength',
            'step',
            'append',
            'clearable',
            'readonly',
            'rows',
            'prepend',
            'disabled',
            'onFocus',
            'onChange',
            'onBlur',
          ]
        ),
      ],
      64
    )
  )
}
var v_input = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_input
