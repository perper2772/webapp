import {
  defineComponent,
  getCurrentInstance,
  resolveComponent,
  openBlock,
  createBlock,
  normalizeStyle,
  withCtx,
  createElementBlock,
  Fragment,
  renderList,
  createTextVNode,
  toDisplayString,
} from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_radioGroup',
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
function _sfc_render(o, n, r, s, p, a) {
  const l = resolveComponent('el-radio'),
    t = resolveComponent('el-radio-group')
  return (
    openBlock(),
    createBlock(
      t,
      {
        modelValue: o.module.options.defaultValue,
        'onUpdate:modelValue': n[0] || (n[0] = (e) => (o.module.options.defaultValue = e)),
        placeholder: o.module.options.placeholder,
        style: normalizeStyle({ width: o.module.options.width }),
        disabled: o.module.options.disabled,
        onFocus: o.focus,
        onChange: o.change,
        onBlur: o.blur,
      },
      {
        default: withCtx(() => [
          (openBlock(!0),
          createElementBlock(
            Fragment,
            null,
            renderList(
              o.module.options.remote ? o.module.options.remoteOptions : o.module.options.options,
              (e) => (
                openBlock(),
                createBlock(
                  l,
                  {
                    key: e[o.module.options.props.label],
                    value: e[o.module.options.props.value],
                    style: normalizeStyle({
                      display: o.module.options.inline ? 'inline-block' : 'block',
                    }),
                  },
                  {
                    default: withCtx(() => [
                      createTextVNode(
                        toDisplayString(
                          o.module.options.showLabel ? e[o.module.options.props.label] : e[o.module.options.props.value]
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
      ['modelValue', 'placeholder', 'style', 'disabled', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
const v_radioGroup = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_radioGroup as default }
