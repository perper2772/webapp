import { defineComponent as l, ref as a, getCurrentInstance as f, computed as m } from 'vue'
import { _ as d, m as _ } from './index-EEmAF30X.js'
const v = l({
  name: 'v_input_config',
  props: {
    module: {
      type: Object,
      default: null,
    },
  },
  components: {},
  setup(p, c) {
    const o = a(!1),
      { proxy: s } = f(),
      e = s,
      i = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
        eveName: '',
      },
      r = (t) => {
        ;(e.module.options.eveName = t.type), (o.value = !0)
      },
      u = m(() => {
        let t = []
        return (
          e.module.options.eventList &&
            e.module.options.eventList.forEach((n) => {
              e.module.options.event[n.type] &&
                t.push({
                  type: n.type,
                  function: e.module.options.event[n.type],
                })
            }),
          t
        )
      })
    return (
      (function () {
        e.module.options && (e.module.options = _(e.module.options, i))
      })(),
      {
        scriptVisible: o,
        haveBeenUsed: u,
        clickLine: r,
        // ...toRefs(state),
      }
    )
  },
})
function y(p, c, o, s, e, i) {
  return null
}
const $ = /* @__PURE__ */ d(v, [['render', y]])
export { $ as default }
