'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  i = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
var f = e.defineComponent({
  name: 'v_combogrid_config',
  props: { module: { type: Object, default: null } },
  components: { Draggable: i.Draggable, SvgIcon: i.SvgIcon },
  setup(n, u) {
    const m = e.ref(!1),
      { proxy: p } = e.getCurrentInstance(),
      t = p
    return {
      scriptVisible: m,
      handleColumnsRemove: (o) => {
        t.module.type, t.module.options.columns.splice(o, 1)
      },
      handleInsertColumns: () => {
        const o = t.module.options.columns.length + 1
        console.log('output->_this', t), t.module.options.columns.push({ prop: `prop${o}`, label: `label${o}` })
      },
      handleOptionsRemove: (o) => {
        t.module.type, t.module.options.data.splice(o, 1)
      },
      handleInsertOption: () => {
        const o = t.module.options.data.length + 1
        t.module.options.data.push({ label: `label${o}`, value: `value${o}` })
      },
      handleInparameterRemove: (o) => {
        t.module.options.requestArgs.splice(o, 1)
      },
      handleInparameterOption: () => {
        const o = t.module.options.requestArgs.length + 1
        t.module.options.requestArgs.push({ label: `label${o}`, value: `value${o}` })
      },
    }
  },
})
const N = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } },
  x = { style: { display: 'flex' } },
  E = e.createElementVNode(
    'div',
    null,
    [
      e.createTextVNode('JSON\u6570\u636E\u683C\u5F0F\uFF1A '),
      e.createElementVNode(
        'span',
        { style: { color: 'cadetblue' } },
        ' [{"prop": "\u6570\u636E1","prop": "\u6570\u636E\u4E8C"}]'
      ),
    ],
    -1
  )
function y(n, u, m, p, t, v) {
  const c = e.resolveComponent('el-button'),
    s = e.resolveComponent('SvgIcon'),
    a = e.resolveComponent('el-input'),
    V = e.resolveComponent('Draggable'),
    d = e.resolveComponent('el-form-item'),
    o = e.resolveComponent('el-checkbox'),
    C = e.resolveComponent('el-checkbox-group'),
    h = e.resolveComponent('v-codemirror'),
    g = e.resolveComponent('el-radio-button'),
    _ = e.resolveComponent('el-radio-group')
  return (
    e.openBlock(),
    e.createElementBlock(
      e.Fragment,
      null,
      [
        e.createVNode(
          d,
          { label: '\u8868\u683C\u5217\u8BBE\u7F6E' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                c,
                { type: 'primary', onClick: n.handleInsertColumns },
                { default: e.withCtx(() => [e.createTextVNode('\u6DFB\u52A0\u5217')]), _: 1 },
                8,
                ['onClick']
              ),
              e.createVNode(
                V,
                {
                  tag: 'ul',
                  'item-key': 'index',
                  ghostClass: 'ghost',
                  handle: '.drag-item',
                  group: { name: 'columns' },
                  list: n.module.options.columns,
                },
                {
                  item: e.withCtx(({ element: l, index: b }) => [
                    e.createElementVNode('div', N, [
                      e.createVNode(s, {
                        style: { margin: '0 5px', cursor: 'move' },
                        iconClass: 'RemoveFilled',
                        className: 'drag-item',
                      }),
                      e.createVNode(a, { modelValue: l.prop, 'onUpdate:modelValue': (r) => (l.prop = r) }, null, 8, [
                        'modelValue',
                        'onUpdate:modelValue',
                      ]),
                      e.createVNode(a, { modelValue: l.label, 'onUpdate:modelValue': (r) => (l.label = r) }, null, 8, [
                        'modelValue',
                        'onUpdate:modelValue',
                      ]),
                      e.createVNode(
                        a,
                        {
                          modelValue: l.width,
                          'onUpdate:modelValue': (r) => (l.width = r),
                          modelModifiers: { number: !0 },
                          placeholder: '\u5217\u5BBD',
                        },
                        null,
                        8,
                        ['modelValue', 'onUpdate:modelValue']
                      ),
                      e.createVNode(s, { iconClass: 'delete', onClick: (r) => n.handleColumnsRemove(b) }, null, 8, ['onClick']),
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
          { label: '\u64CD\u4F5C\u5217\u662F\u5426\u5C55\u793A' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                C,
                {
                  modelValue: n.module.options.operate,
                  'onUpdate:modelValue': u[0] || (u[0] = (l) => (n.module.options.operate = l)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(o, { label: '\u4FDD\u5B58', value: 'S' }),
                    e.createVNode(o, { label: '\u7F16\u8F91', value: 'E' }),
                    e.createVNode(o, { label: '\u5220\u9664', value: 'D' }),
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
          { label: '\u8868\u5355\u9009\u4E2D\u6570\u636E\u56DE\u663E\u503C' },
          {
            default: e.withCtx(() => [
              e.createElementVNode('div', x, [
                e.createVNode(
                  a,
                  {
                    modelValue: n.module.options.fields[0],
                    'onUpdate:modelValue': u[1] || (u[1] = (l) => (n.module.options.fields[0] = l)),
                    modelModifiers: { number: !0 },
                  },
                  null,
                  8,
                  ['modelValue']
                ),
                e.createVNode(
                  a,
                  {
                    modelValue: n.module.options.fields[1],
                    'onUpdate:modelValue': u[2] || (u[2] = (l) => (n.module.options.fields[1] = l)),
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
        ),
        e.createVNode(
          d,
          { label: '\u6570\u636E\u6E90' },
          {
            default: e.withCtx(() => [
              E,
              e.createVNode(
                h,
                {
                  codeStyle: { width: '100%', height: '110px', marginTop: '6px' },
                  modelValue: n.module.options.defaultValue,
                  'onUpdate:modelValue': u[3] || (u[3] = (l) => (n.module.options.defaultValue = l)),
                  dark: '',
                  language: 'json',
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
          { label: '\u662F\u5426\u5206\u9875' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                _,
                {
                  modelValue: n.module.options.pagination,
                  'onUpdate:modelValue': u[4] || (u[4] = (l) => (n.module.options.pagination = l)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(g, { value: !1 }, { default: e.withCtx(() => [e.createTextVNode('\u5426')]), _: 1 }),
                    e.createVNode(g, { value: !0 }, { default: e.withCtx(() => [e.createTextVNode('\u662F')]), _: 1 }),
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
      ],
      64
    )
  )
}
var F = i._export_sfc(f, [['render', y]])
exports.default = F
