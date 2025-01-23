import { defineComponent, getCurrentInstance, resolveComponent, openBlock, createBlock } from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_rate',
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
function _sfc_render(e, o, l, s, a, r) {
  const n = resolveComponent('el-rate')
  return (
    openBlock(),
    createBlock(
      n,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (t) => (e.module.options.defaultValue = t)),
        max: e.module.options.max,
        'allow-half': e.module.options.allowHalf,
        disabled: e.module.options.disabled,
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      ['modelValue', 'max', 'allow-half', 'disabled', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
const v_rate = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_rate as default }
