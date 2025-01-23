import { defineComponent, getCurrentInstance, resolveComponent, openBlock, createBlock, normalizeStyle } from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_cascader',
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
function _sfc_render(e, o, t, s, a, r) {
  const n = resolveComponent('el-cascader')
  return (
    openBlock(),
    createBlock(
      n,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (l) => (e.module.options.defaultValue = l)),
        options: e.module.options.remoteOptions,
        placeholder: e.module.options.placeholder,
        filterable: e.module.options.filterable,
        clearable: e.module.options.clearable,
        disabled: e.module.options.disabled,
        style: normalizeStyle({ width: e.module.options.width }),
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      ['modelValue', 'options', 'placeholder', 'filterable', 'clearable', 'disabled', 'style', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
const v_cascader = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_cascader as default }
