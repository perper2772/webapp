import { defineComponent, getCurrentInstance, resolveComponent, openBlock, createBlock, normalizeStyle } from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_timePicker',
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
function _sfc_render(e, o, t, r, a, s) {
  const n = resolveComponent('el-time-picker')
  return (
    openBlock(),
    createBlock(
      n,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (l) => (e.module.options.defaultValue = l)),
        placeholder: e.module.options.placeholder,
        readonly: e.module.options.readonly,
        editable: e.module.options.editable,
        clearable: e.module.options.clearable,
        format: e.module.options.format,
        'value-format': e.module.options.format,
        disabled: e.module.options.disabled,
        style: normalizeStyle({ width: e.module.options.width }),
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      [
        'modelValue',
        'placeholder',
        'readonly',
        'editable',
        'clearable',
        'format',
        'value-format',
        'disabled',
        'style',
        'onFocus',
        'onChange',
        'onBlur',
      ]
    )
  )
}
const v_timePicker = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_timePicker as default }
