import { defineComponent as n, getCurrentInstance as o, openBlock as r, createElementBlock as p, toDisplayString as s } from 'vue'
import { _ as a } from './index-EEmAF30X.js'
const c = n({
  name: 'v_text',
  props: {
    module: {
      type: Object,
      default: null,
    },
  },
  components: {},
  setup(e, t) {
    return (
      o(),
      {
        // ...toRefs(state),
      }
    )
  },
})
function l(e, t, u, m, f, _) {
  return r(), p('span', null, s(e.module.options.defaultValue), 1)
}
const x = /* @__PURE__ */ a(c, [['render', l]])
export { x as default }
