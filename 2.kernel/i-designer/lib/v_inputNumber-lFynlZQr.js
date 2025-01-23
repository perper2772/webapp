import { defineComponent, getCurrentInstance, resolveComponent, openBlock, createBlock, normalizeStyle } from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_inputNumber',
  props: {
    module: {
      type: Object,
      default: null,
    },
  },
  components: {},
  setup(props, context) {
    const { proxy } = getCurrentInstance(),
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
    return {
      focus,
      change,
      blur,
      // ...toRefs(state),
    }
  },
})
function _sfc_render(o, e, t, s, u, r) {
  const n = resolveComponent('el-input-number')
  return (
    openBlock(),
    createBlock(
      n,
      {
        modelValue: o.module.options.defaultValue,
        'onUpdate:modelValue': e[0] || (e[0] = (l) => (o.module.options.defaultValue = l)),
        placeholder: o.module.options.placeholder,
        readonly: o.module.options.readonly,
        style: normalizeStyle({ width: o.module.options.width }),
        max: o.module.options.max,
        min: o.module.options.min,
        controls: o.module.options.controls,
        disabled: o.module.options.disabled,
        onFocus: o.focus,
        onChange: o.change,
        onBlur: o.blur,
      },
      null,
      8,
      ['modelValue', 'placeholder', 'readonly', 'style', 'max', 'min', 'controls', 'disabled', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
const v_inputNumber = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_inputNumber as default }
