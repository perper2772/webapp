import { defineComponent, getCurrentInstance, resolveComponent, openBlock, createBlock } from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_switch',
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
function _sfc_render(e, o, s, l, c, u) {
  const t = resolveComponent('el-switch')
  return (
    openBlock(),
    createBlock(
      t,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (n) => (e.module.options.defaultValue = n)),
        'active-text': e.module.options.activeText,
        'inactive-text': e.module.options.inactiveText,
        disabled: e.module.options.disabled,
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      ['modelValue', 'active-text', 'inactive-text', 'disabled', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
const v_switch = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_switch as default }
