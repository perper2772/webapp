'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  i = require('./index.js')
require('element-plus')
require('lodash')
const l = e.defineComponent({
  name: 'v_switch',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(n, s) {
    const { proxy: o } = e.getCurrentInstance(),
      t = o,
      r = { defaultValue: 'This is a text' }
    return (
      (function () {
        t.module.options && (t.module.options = i.cjs(r, t.module.options))
      })(),
      {}
    )
  },
})
function a(n, s, o, t, r, u) {
  return e.openBlock(), e.createElementBlock('span', null, e.toDisplayString(n.module.options.defaultValue), 1)
}
var c = i._export_sfc(l, [['render', a]])
exports.default = c
