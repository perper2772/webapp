'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  index = require('./index.js')
require('element-plus')
require('lodash')
const _sfc_main = require$$0.defineComponent({
  name: 'v_combogrid',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      initConfig = {
        defaultValue: '',
        required: !1,
        pattern: '',
        placeholder: '',
        disabled: !1,
        width: 420,
        rules: {},
        style: '',
        options: [],
        fields: ['id', 'name'],
        remoteFunc: null,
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
    Initializer()
    const columns = require$$0.computed(() => _this.module.options.options.map((e) => ({ prop: e.value, label: e.label, ...e })))
    return { focus, change, blur, columns }
  },
})
function _sfc_render(e, o, t, i, u, r) {
  const n = require$$0.resolveComponent('v-combogrid')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock(
      require$$0.Fragment,
      null,
      [
        require$$0.createTextVNode(
          ' module.options.defaultValue ' + require$$0.toDisplayString(e.module.options.defaultValue) + ' ',
          1
        ),
        require$$0.createVNode(
          n,
          {
            modelValue: e.module.options.defaultValue,
            'onUpdate:modelValue': o[0] || (o[0] = (l) => (e.module.options.defaultValue = l)),
            inputlabel: e.module.options.inputlabel,
            'onUpdate:inputlabel': o[1] || (o[1] = (l) => (e.module.options.inputlabel = l)),
            fields: e.module.options.fields,
            width: e.module.options.width,
            data: e.module.options.options,
            disabled: e.module.options.disabled,
            columns: e.columns,
            url: typeof e.module.options.remoteFunc == 'object' ? null : e.module.options.remoteFunc,
          },
          null,
          8,
          ['modelValue', 'inputlabel', 'fields', 'width', 'data', 'disabled', 'columns', 'url']
        ),
      ],
      64
    )
  )
}
var v_combogrid = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_combogrid
