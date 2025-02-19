import { defineComponent, getCurrentInstance, resolveComponent, openBlock, createBlock, normalizeStyle } from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_select',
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
      },
      input = () => {
        eval(_this.module.options.event.input)
      },
      aryToObj = (e) => {
        const o = {}
        return (
          e.forEach((l) => {
            const t = l.label.replace(/\s+/g, '')
            o[t] = l.value
          }),
          o
        )
      }
    return {
      focus,
      change,
      blur,
      input,
      aryToObj,
      // ...toRefs(state),
    }
  },
})
function _sfc_render(e, o, l, t, u, a) {
  const s = resolveComponent('v-select')
  return e.module.options.remoteFunc
    ? (openBlock(),
      createBlock(
        s,
        {
          key: 0,
          modelValue: e.module.options.defaultValue,
          'onUpdate:modelValue': o[0] || (o[0] = (n) => (e.module.options.defaultValue = n)),
          remoteOptions: e.module.options.remoteOptions,
          url: e.module.options.remoteFunc,
          params: e.aryToObj(e.module.options.params),
          placeholder: e.module.options.placeholder,
          multiple: e.module.options.multiple,
          clearable: e.module.options.clearable,
          filterable: e.module.options.filterable,
          disabled: e.module.options.disabled,
          style: normalizeStyle({ width: e.module.options.width }),
          onFocus: e.focus,
          onChange: e.change,
          onBlur: e.blur,
          onInput: e.input,
        },
        null,
        8,
        [
          'modelValue',
          'remoteOptions',
          'url',
          'params',
          'placeholder',
          'multiple',
          'clearable',
          'filterable',
          'disabled',
          'style',
          'onFocus',
          'onChange',
          'onBlur',
          'onInput',
        ]
      ))
    : (openBlock(),
      createBlock(
        s,
        {
          key: 1,
          modelValue: e.module.options.defaultValue,
          'onUpdate:modelValue': o[1] || (o[1] = (n) => (e.module.options.defaultValue = n)),
          options: e.module.options.options,
          placeholder: e.module.options.placeholder,
          multiple: e.module.options.multiple,
          clearable: e.module.options.clearable,
          filterable: e.module.options.filterable,
          disabled: e.module.options.disabled,
          style: normalizeStyle({ width: e.module.options.width }),
          onFocus: e.focus,
          onChange: e.change,
          onBlur: e.blur,
          onInput: e.input,
        },
        null,
        8,
        [
          'modelValue',
          'options',
          'placeholder',
          'multiple',
          'clearable',
          'filterable',
          'disabled',
          'style',
          'onFocus',
          'onChange',
          'onBlur',
          'onInput',
        ]
      ))
}
const v_select = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_select as default }
