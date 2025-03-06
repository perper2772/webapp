'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var t = require('vue'),
  f = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const v = t.defineComponent({
  name: 'v_text',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(e, o) {
    const { proxy: l } = t.getCurrentInstance(),
      n = l,
      s = t.inject('model', {}),
      u = t.inject('$api', {}),
      i = () => {
        e.module.options.event.click && new Function('$api', e.module.options.event.click)(u)
      }
    t.watchEffect(() => {
      e.module.options.event.effect && new Function('model', e.module.options.event.effect)(s.value)
    })
    const p = t.computed(
      () =>
        n.module.options.style &&
        n.module.options.style.split(';').reduce((r, m) => {
          const [c, d] = m.split(':').map((a) => a.trim())
          return c && d && (r[c] = d), r
        }, {})
    )
    return { clickEvt: i, styles: p }
  },
})
function y(e, o, l, n, s, u) {
  return (
    t.openBlock(),
    t.createElementBlock(
      'span',
      {
        onClick: o[0] || (o[0] = (...i) => e.clickEvt && e.clickEvt(...i)),
        style: t.normalizeStyle({ width: e.module.options.width, ...e.styles }),
      },
      t.toDisplayString(e.module.options.defaultValue),
      5
    )
  )
}
var k = f._export_sfc(v, [['render', y]])
exports.default = k
