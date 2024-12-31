'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  p = require('./index.js')
require('element-plus')
require('lodash')
const c = e.defineComponent({
    name: 'v_combogrid_config',
    props: { module: { type: Object, default: null } },
    components: { Draggable: p.Draggable },
    setup(t, n) {
      const r = e.ref(!1),
        { proxy: m } = e.getCurrentInstance(),
        o = m,
        a = { eveName: '' },
        l = (s) => {
          ;(o.module.options.eveName = s.type), (r.value = !0)
        },
        u = e.computed(() => {
          let s = []
          return (
            o.module.options.eventList &&
              o.module.options.eventList.forEach((d) => {
                o.module.options.event[d.type] && s.push({ type: d.type, function: o.module.options.event[d.type] })
              }),
            s
          )
        })
      return (
        (function () {
          o.module.options && (o.module.options = p.cjs(o.module.options, a))
        })(),
        { scriptVisible: r, haveBeenUsed: u, clickLine: l }
      )
    },
  }),
  f = { style: { display: 'flex' } }
function v(t, n, r, m, o, a) {
  const l = e.resolveComponent('el-input'),
    u = e.resolveComponent('el-form-item')
  return (
    e.openBlock(),
    e.createBlock(
      u,
      { label: '\u8868\u5355\u9009\u4E2D\u6570\u636E\u56DE\u663E\u503C' },
      {
        default: e.withCtx(() => [
          e.createElementVNode('div', f, [
            e.createVNode(
              l,
              {
                modelValue: t.module.options.fields[0],
                'onUpdate:modelValue': n[0] || (n[0] = (i) => (t.module.options.fields[0] = i)),
                modelModifiers: { number: !0 },
              },
              null,
              8,
              ['modelValue']
            ),
            e.createVNode(
              l,
              {
                modelValue: t.module.options.fields[1],
                'onUpdate:modelValue': n[1] || (n[1] = (i) => (t.module.options.fields[1] = i)),
                modelModifiers: { number: !0 },
              },
              null,
              8,
              ['modelValue']
            ),
          ]),
        ]),
        _: 1,
      }
    )
  )
}
var _ = p._export_sfc(c, [['render', v]])
exports.default = _
