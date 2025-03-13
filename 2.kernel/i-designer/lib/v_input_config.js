'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var n = require('vue'),
  u = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const d = n.defineComponent({
  name: 'v_input_config',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(p, c) {
    const o = n.ref(!1),
      { proxy: r } = n.getCurrentInstance(),
      e = r,
      s = { eveName: '' },
      l = (t) => {
        ;(e.module.options.eveName = t.type), (o.value = !0)
      },
      a = n.computed(() => {
        let t = []
        return (
          e.module.options.eventList &&
            e.module.options.eventList.forEach((i) => {
              e.module.options.event[i.type] && t.push({ type: i.type, function: e.module.options.event[i.type] })
            }),
          t
        )
      })
    return (
      (function () {
        e.module.options && (e.module.options = u.cjs(e.module.options, s))
      })(),
      { scriptVisible: o, haveBeenUsed: a, clickLine: l }
    )
  },
})
function f(p, c, o, r, e, s) {
  return null
}
var m = u._export_sfc(d, [['render', f]])
exports.default = m
