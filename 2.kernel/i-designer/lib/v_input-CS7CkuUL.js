import { defineComponent, getCurrentInstance, resolveComponent, openBlock, createBlock, normalizeStyle } from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_input',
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
function _sfc_render(e, o, t, p, s, r) {
  const n = resolveComponent('el-input')
  return (
    openBlock(),
    createBlock(
      n,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (l) => (e.module.options.defaultValue = l)),
        type: e.module.type,
        placeholder: e.module.options.placeholder,
        style: normalizeStyle({ width: e.module.options.width }),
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
    )
  )
}
const v_input = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_input as default }
