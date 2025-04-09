'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  l = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const s = e.defineComponent({
    name: 'v_tree',
    props: { module: { type: Object, default: null }, model: { type: Object } },
    setup(t, o) {
      return e.getCurrentInstance(), {}
    },
  }),
  a = { class: 'tree-node' },
  r = { class: 'tree-node-name' },
  i = { style: { display: 'inline-block' } }
function p(t, o, u, m, y, _) {
  const n = e.resolveComponent('el-tree')
  return (
    e.openBlock(),
    e.createElementBlock(
      'div',
      { class: 'tree_container', style: e.normalizeStyle({ height: t.module.options.height, width: t.module.options.width }) },
      [
        e.createVNode(
          n,
          {
            ref: 'tree',
            data: t.module.options.data,
            props: t.module.options.defaultProps,
            'show-checkbox': '',
            'expand-on-click-node': !1,
            'node-key': t.module.options.nodeKey,
            'check-strictly': t.module.options.checkStrictly,
            'default-expand-all': t.module.options.defaultExpandAll,
            'default-expanded-keys': t.module.options.exkeys,
            'default-checked-keys': t.module.options.ckkeys,
            class: e.normalizeClass(['tree-line', { 'hide-expand': t.module.options.hideExpandIcon }]),
          },
          {
            default: e.withCtx((d) => [
              e.createElementVNode('div', a, [
                e.createElementVNode('div', r, [e.createElementVNode('span', i, e.toDisplayString(d.data.labelName), 1)]),
              ]),
            ]),
            _: 1,
          },
          8,
          [
            'data',
            'props',
            'node-key',
            'check-strictly',
            'default-expand-all',
            'default-expanded-keys',
            'default-checked-keys',
            'class',
          ]
        ),
      ],
      4
    )
  )
}
var c = l._export_sfc(s, [
  ['render', p],
  ['__scopeId', 'data-v-8cd47392'],
])
exports.default = c
