'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue')
const d = {
  __name: 'v_button',
  props: { module: { type: Object, default: null }, model: { type: Object } },
  setup(t) {
    e.ref(!1), e.getCurrentInstance()
    const o = t,
      l = e.inject('formModel', {}),
      i = e.inject('$api', {}),
      c = () => {
        o.module.options.event.click && new Function('$api', o.module.options.event.click)(i)
      }
    return (
      e.watchEffect(() => {
        var n
        ;(n = o.module.options.event) != null && n.effect && new Function('model', o.module.options.event.effect)(l.value)
      }),
      (n, s) => {
        const u = e.resolveComponent('el-button')
        return (
          e.openBlock(),
          e.createBlock(
            u,
            { type: t.module.options.type, size: t.module.options.size, disabled: t.module.options.disabled, onClick: c },
            { default: e.withCtx(() => [e.createTextVNode(e.toDisplayString(t.module.options.defaultValue), 1)]), _: 1 },
            8,
            ['type', 'size', 'disabled']
          )
        )
      }
    )
  },
}
exports.default = d
