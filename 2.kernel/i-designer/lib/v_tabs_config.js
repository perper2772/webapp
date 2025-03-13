'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  s = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
var b = e.defineComponent({
  name: 'v_tabs_config',
  props: { module: { type: Object, default: null } },
  components: { Draggable: s.Draggable, SvgIcon: s.SvgIcon },
  setup(o, l) {
    const { proxy: m } = e.getCurrentInstance(),
      n = m
    return {
      handleColumnsRemove: (u) => {
        n.module.type, n.module.options.columns.splice(u, 1)
      },
      handleInsertColumns: () => {
        const u = n.module.options.columns.length + 1
        console.log('output->_this', n), n.module.options.columns.push({ name: `name ${u}`, title: `title ${u}`, list: [] })
      },
    }
  },
})
const f = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } }
function h(o, l, m, n, V, C) {
  const u = e.resolveComponent('el-button'),
    p = e.resolveComponent('SvgIcon'),
    r = e.resolveComponent('el-input'),
    g = e.resolveComponent('Draggable'),
    d = e.resolveComponent('el-form-item'),
    a = e.resolveComponent('el-radio-button'),
    c = e.resolveComponent('el-radio-group')
  return (
    e.openBlock(),
    e.createElementBlock(
      e.Fragment,
      null,
      [
        e.createVNode(
          d,
          { label: '\u6807\u7B7E\u9875\u6807\u9898\u8BBE\u7F6E' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                u,
                { type: 'primary', onClick: o.handleInsertColumns },
                { default: e.withCtx(() => [e.createTextVNode('\u6DFB\u52A0\u5217')]), _: 1 },
                8,
                ['onClick']
              ),
              e.createVNode(
                g,
                {
                  tag: 'ul',
                  'item-key': 'index',
                  ghostClass: 'ghost',
                  handle: '.drag-item',
                  group: { name: 'columns' },
                  list: o.module.options.columns,
                },
                {
                  item: e.withCtx(({ element: t, index: _ }) => [
                    e.createElementVNode('div', f, [
                      e.createVNode(p, {
                        style: { margin: '0 5px', cursor: 'move' },
                        iconClass: 'RemoveFilled',
                        className: 'drag-item',
                      }),
                      e.createVNode(r, { modelValue: t.name, 'onUpdate:modelValue': (i) => (t.name = i) }, null, 8, [
                        'modelValue',
                        'onUpdate:modelValue',
                      ]),
                      e.createVNode(r, { modelValue: t.title, 'onUpdate:modelValue': (i) => (t.title = i) }, null, 8, [
                        'modelValue',
                        'onUpdate:modelValue',
                      ]),
                      e.createVNode(p, { iconClass: 'delete', onClick: (i) => o.handleColumnsRemove(_) }, null, 8, ['onClick']),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ['list']
              ),
            ]),
            _: 1,
          }
        ),
        e.createVNode(
          d,
          { label: '\u6807\u7B7E\u9875\u53EF\u5173\u95ED' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                c,
                {
                  modelValue: o.module.options.editable,
                  'onUpdate:modelValue': l[0] || (l[0] = (t) => (o.module.options.editable = t)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(a, { value: !1 }, { default: e.withCtx(() => [e.createTextVNode('\u5426')]), _: 1 }),
                    e.createVNode(a, { value: !0 }, { default: e.withCtx(() => [e.createTextVNode('\u662F')]), _: 1 }),
                  ]),
                  _: 1,
                },
                8,
                ['modelValue']
              ),
            ]),
            _: 1,
          }
        ),
        e.createVNode(
          d,
          { label: '\u6807\u7B7E\u9875\u4F4D\u7F6E' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                c,
                {
                  modelValue: o.module.options.tabPosition,
                  'onUpdate:modelValue': l[1] || (l[1] = (t) => (o.module.options.tabPosition = t)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(a, { label: 'top' }, { default: e.withCtx(() => [e.createTextVNode('\u9876\u90E8')]), _: 1 }),
                    e.createVNode(
                      a,
                      { label: 'bottom' },
                      { default: e.withCtx(() => [e.createTextVNode('\u5E95\u90E8')]), _: 1 }
                    ),
                    e.createVNode(a, { label: 'left' }, { default: e.withCtx(() => [e.createTextVNode('\u5DE6\u4FA7')]), _: 1 }),
                    e.createVNode(a, { label: 'right' }, { default: e.withCtx(() => [e.createTextVNode('\u53F3\u4FA7')]), _: 1 }),
                  ]),
                  _: 1,
                },
                8,
                ['modelValue']
              ),
            ]),
            _: 1,
          }
        ),
        e.createVNode(
          d,
          { label: '\u9AD8\u5EA6' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                r,
                {
                  modelValue: o.module.options.height,
                  'onUpdate:modelValue': l[2] || (l[2] = (t) => (o.module.options.height = t)),
                  clearable: '',
                },
                null,
                8,
                ['modelValue']
              ),
            ]),
            _: 1,
          }
        ),
        e.createVNode(
          d,
          { label: '\u5BBD\u5EA6' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                r,
                {
                  modelValue: o.module.options.width,
                  'onUpdate:modelValue': l[3] || (l[3] = (t) => (o.module.options.width = t)),
                  clearable: '',
                },
                null,
                8,
                ['modelValue']
              ),
            ]),
            _: 1,
          }
        ),
      ],
      64
    )
  )
}
var N = s._export_sfc(b, [['render', h]])
exports.default = N
