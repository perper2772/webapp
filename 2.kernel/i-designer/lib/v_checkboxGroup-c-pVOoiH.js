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
  name: 'v_checkboxGroup',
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
function _sfc_render(e, n, s, r, p, u) {
  const t = resolveComponent('el-checkbox'),
    l = resolveComponent('el-checkbox-group')
  return (
    openBlock(),
    createBlock(
      l,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': n[0] || (n[0] = (o) => (e.module.options.defaultValue = o)),
        style: normalizeStyle({ width: e.module.options.width }),
        disabled: e.module.options.disabled,
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      {
        default: withCtx(() => [
          (openBlock(!0),
          createElementBlock(
            Fragment,
            null,
            renderList(
              e.module.options.remote ? e.module.options.remoteOptions : e.module.options.options,
              (o) => (
                openBlock(),
                createBlock(
                  t,
                  {
                    key: o[e.module.options.props.value],
                    value: o[e.module.options.props.value],
                    style: normalizeStyle({
                      display: e.module.options.inline ? 'inline-block' : 'block',
                    }),
                  },
                  {
                    default: withCtx(() => [
                      createTextVNode(
                        toDisplayString(
                          e.module.options.showLabel ? o[e.module.options.props.label] : o[e.module.options.props.value]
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
      ['modelValue', 'style', 'disabled', 'onFocus', 'onChange', 'onBlur']
    )
  )
}
const v_checkboxGroup = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_checkboxGroup as default }
