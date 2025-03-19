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
  props: { module: { type: Object, default: null }, model: { type: Object } },
  components: {},
  setup(e, o) {
    const { proxy: s } = t.getCurrentInstance(),
      n = s
    t.inject('formModel', {})
    const r = t.inject('$api', {}),
      u = () => {
        e.module.options.event.click && new Function('$api', e.module.options.event.click)(r)
      }
    t.watchEffect(() => {
      var l
      ;(l = e.module.options.event) != null && l.effect && new Function('model', e.module.options.event.effect)(e.model)
    })
    const i = t.computed(
      () =>
        n.module.options.style &&
        n.module.options.style.split(';').reduce((c, p) => {
          const [d, m] = p.split(':').map((a) => a.trim())
          return d && m && (c[d] = m), c
        }, {})
    )
    return { clickEvt: u, styles: i }
  },
})
function y(e, o, s, n, r, u) {
  return (
    t.openBlock(),
    t.createElementBlock(
      'span',
      {
        onClick: o[0] || (o[0] = (...i) => e.clickEvt && e.clickEvt(...i)),
        style: t.normalizeStyle({ width: e.module.options.width, ...e.styles }),
      },
      t.toDisplayString(e.model[e.module.model]) + t.toDisplayString(e.module.options.showColon ? ':' : ''),
      5
    )
  )
}
var k = f._export_sfc(v, [['render', y]])
exports.default = k
