import {
  defineComponent as a,
  getCurrentInstance as s,
  resolveComponent as r,
  openBlock as p,
  createElementBlock as m,
  Fragment as u,
  createElementVNode as o,
  toDisplayString as t,
  createVNode as c,
} from 'vue'
import { _ as d } from './index-EEmAF30X.js'
const i = a({
  name: 'v_table',
  props: {
    module: {
      type: Object,
      default: null,
    },
  },
  components: {},
  setup(e, n) {
    return (
      s(),
      {
        // ...toRefs(state),
      }
    )
  },
})
function _(e, n, f, v, b, $) {
  const l = r('v-table')
  return (
    p(),
    m(
      u,
      null,
      [
        o('div', null, t(e.module.options.columns), 1),
        o('div', null, t(e.module.options.data), 1),
        c(
          l,
          {
            columns: e.module.options.columns,
            data: e.module.options.data,
          },
          null,
          8,
          ['columns', 'data']
        ),
      ],
      64
    )
  )
}
const k = /* @__PURE__ */ d(i, [['render', _]])
export { k as default }
