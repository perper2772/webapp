'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  r = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const u = e.defineComponent({
  name: 'v_table',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(t, n) {
    return e.getCurrentInstance(), {}
  },
})
function l(t, n, a, c, p, i) {
  const o = e.resolveComponent('v-table')
  return (
    e.openBlock(),
    e.createBlock(o, { columns: t.module.options.columns, data: t.module.options.data }, null, 8, ['columns', 'data'])
  )
}
var s = r._export_sfc(u, [['render', l]])
exports.default = s
