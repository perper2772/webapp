'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  c = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
var v = e.defineComponent({
  name: 'v_combogrid_config',
  props: { module: { type: Object, default: null } },
  components: { Draggable: c.Draggable, SvgIcon: c.SvgIcon },
  setup(l, a) {
    const { proxy: C } = e.getCurrentInstance(),
      u = C,
      g = (t) => {
        u.module.type, u.module.options.columns.splice(t, 1)
      },
      N = () => {
        const t = u.module.options.columns.length + 1
        u.module.options.columns.push({ label: `label ${t}`, prop: `prop ${t}` })
      },
      d = () => {
        const t = u.module.options.options.length + 1
        u.module.options.options.push({ label: `label ${t}`, value: `value ${t}` })
      },
      r = () => {
        const t = u.module.options.requestArgs.length + 1
        u.module.options.requestArgs.push({ label: `label ${t}`, value: `value ${t}` })
      },
      s = (t) => {
        u.module.type, u.module.options.options.splice(t, 1)
      },
      i = (t) => {
        u.module.options.requestArgs.splice(t, 1)
      },
      m = e.computed({
        get() {
          return JSON.stringify(u.module.options.options)
        },
        set(t) {
          u.module.options.options = JSON.parse(t)
        },
      })
    return {
      handleColumnsRemove: g,
      handleInsertColumns: N,
      handleOptionsRemove: s,
      handleInsertOption: d,
      handleInparameterRemove: i,
      handleInparameterOption: r,
      staticData: m,
    }
  },
})
const b = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } },
  h = { style: { display: 'flex' } },
  x = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } }
function y(l, a, C, u, g, N) {
  const d = e.resolveComponent('el-input'),
    r = e.resolveComponent('el-form-item'),
    s = e.resolveComponent('el-button'),
    i = e.resolveComponent('SvgIcon'),
    m = e.resolveComponent('Draggable'),
    t = e.resolveComponent('el-radio-button'),
    p = e.resolveComponent('el-radio-group'),
    f = e.resolveComponent('el-space')
  return (
    e.openBlock(),
    e.createElementBlock(
      e.Fragment,
      null,
      [
        e.createVNode(
          r,
          { label: '\u5F39\u7A97\u6846\u5BBD\u5EA6' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                d,
                {
                  modelValue: l.module.options.floatWidth,
                  'onUpdate:modelValue': a[0] || (a[0] = (o) => (l.module.options.floatWidth = o)),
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
          r,
          { label: '\u8868\u683C\u5217\u8BBE\u7F6E' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                s,
                { type: 'primary', onClick: l.handleInsertColumns },
                { default: e.withCtx(() => [e.createTextVNode('\u6DFB\u52A0\u5217')]), _: 1 },
                8,
                ['onClick']
              ),
              e.createVNode(
                m,
                {
                  tag: 'ul',
                  'item-key': 'index',
                  ghostClass: 'ghost',
                  handle: '.drag-item',
                  group: { name: 'columns' },
                  list: l.module.options.columns,
                },
                {
                  item: e.withCtx(({ element: o, index: V }) => [
                    e.createElementVNode('div', b, [
                      e.createVNode(i, {
                        style: { margin: '0 5px', cursor: 'move' },
                        iconClass: 'RemoveFilled',
                        className: 'drag-item',
                      }),
                      e.createVNode(d, { modelValue: o.prop, 'onUpdate:modelValue': (n) => (o.prop = n) }, null, 8, [
                        'modelValue',
                        'onUpdate:modelValue',
                      ]),
                      e.createVNode(d, { modelValue: o.label, 'onUpdate:modelValue': (n) => (o.label = n) }, null, 8, [
                        'modelValue',
                        'onUpdate:modelValue',
                      ]),
                      e.createVNode(
                        d,
                        {
                          modelValue: o.width,
                          'onUpdate:modelValue': (n) => (o.width = n),
                          modelModifiers: { number: !0 },
                          placeholder: '\u5217\u5BBD',
                        },
                        null,
                        8,
                        ['modelValue', 'onUpdate:modelValue']
                      ),
                      e.createVNode(i, { iconClass: 'delete', onClick: (n) => l.handleColumnsRemove(V) }, null, 8, ['onClick']),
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
          r,
          { label: '\u8868\u5355\u9009\u4E2D\u6570\u636E\u56DE\u663E\u503C' },
          {
            default: e.withCtx(() => [
              e.createElementVNode('div', h, [
                e.createTextVNode(' key: '),
                e.createVNode(
                  d,
                  {
                    modelValue: l.module.options.fields[0],
                    'onUpdate:modelValue': a[1] || (a[1] = (o) => (l.module.options.fields[0] = o)),
                    modelModifiers: { number: !0 },
                  },
                  null,
                  8,
                  ['modelValue']
                ),
                e.createTextVNode(' value: '),
                e.createVNode(
                  d,
                  {
                    modelValue: l.module.options.fields[1],
                    'onUpdate:modelValue': a[2] || (a[2] = (o) => (l.module.options.fields[1] = o)),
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
          r,
          { label: '\u9009\u9879' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                p,
                {
                  modelValue: l.module.options.remote,
                  'onUpdate:modelValue': a[3] || (a[3] = (o) => (l.module.options.remote = o)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(
                      t,
                      { value: !1 },
                      { default: e.withCtx(() => [e.createTextVNode('\u9759\u6001\u6570\u636E')]), _: 1 }
                    ),
                    e.createVNode(
                      t,
                      { value: !0 },
                      { default: e.withCtx(() => [e.createTextVNode('\u8FDC\u7AEF\u6570\u636E')]), _: 1 }
                    ),
                  ]),
                  _: 1,
                },
                8,
                ['modelValue']
              ),
              l.module.options.remote
                ? (e.openBlock(),
                  e.createElementBlock(
                    e.Fragment,
                    { key: 0 },
                    [
                      e.createVNode(
                        f,
                        { alignment: 'start', direction: 'vertical', style: { 'margin-top': '6px', 'margin-bottom': '6px' } },
                        {
                          default: e.withCtx(() => [
                            e.createVNode(
                              d,
                              {
                                modelValue: l.module.options.remoteFunc,
                                'onUpdate:modelValue': a[4] || (a[4] = (o) => (l.module.options.remoteFunc = o)),
                              },
                              { prepend: e.withCtx(() => [e.createTextVNode(' \u8FDC\u7AEF\u65B9\u6CD5 ')]), _: 1 },
                              8,
                              ['modelValue']
                            ),
                            e.createVNode(
                              d,
                              {
                                modelValue: l.module.options.props.label,
                                'onUpdate:modelValue': a[5] || (a[5] = (o) => (l.module.options.props.label = o)),
                              },
                              { prepend: e.withCtx(() => [e.createTextVNode(' \u6807\u7B7E ')]), _: 1 },
                              8,
                              ['modelValue']
                            ),
                            e.createVNode(
                              d,
                              {
                                modelValue: l.module.options.props.value,
                                'onUpdate:modelValue': a[6] || (a[6] = (o) => (l.module.options.props.value = o)),
                              },
                              { prepend: e.withCtx(() => [e.createTextVNode(' \u503C ')]), _: 1 },
                              8,
                              ['modelValue']
                            ),
                          ]),
                          _: 1,
                        }
                      ),
                      e.createVNode(
                        m,
                        {
                          tag: 'ul',
                          'item-key': 'index',
                          ghostClass: 'ghost',
                          handle: '.drag-item1',
                          group: { name: 'params' },
                          list: l.module.options.requestArgs,
                        },
                        {
                          item: e.withCtx(({ element: o, index: V }) => [
                            e.createElementVNode('li', x, [
                              e.createVNode(d, { modelValue: o.value, 'onUpdate:modelValue': (n) => (o.value = n) }, null, 8, [
                                'modelValue',
                                'onUpdate:modelValue',
                              ]),
                              e.createVNode(d, { modelValue: o.label, 'onUpdate:modelValue': (n) => (o.label = n) }, null, 8, [
                                'modelValue',
                                'onUpdate:modelValue',
                              ]),
                              e.createVNode(i, {
                                style: { margin: '0 5px', cursor: 'move' },
                                iconClass: 'item',
                                className: 'drag-item1',
                              }),
                              e.createVNode(
                                s,
                                { type: 'primary', circle: '', onClick: (n) => l.handleInparameterRemove(V) },
                                { default: e.withCtx(() => [e.createVNode(i, { iconClass: 'delete' })]), _: 2 },
                                1032,
                                ['onClick']
                              ),
                            ]),
                          ]),
                          _: 1,
                        },
                        8,
                        ['list']
                      ),
                      e.createVNode(
                        s,
                        { type: 'primary', onClick: l.handleInparameterOption },
                        { default: e.withCtx(() => [e.createTextVNode('\u6DFB\u52A0\u5165\u53C2')]), _: 1 },
                        8,
                        ['onClick']
                      ),
                      e.createVNode(
                        r,
                        { label: '\u641C\u7D22\u5173\u952E\u5B57', style: { width: '100%', 'margin-top': '6px' } },
                        {
                          default: e.withCtx(() => [
                            e.createVNode(
                              d,
                              {
                                modelValue: l.module.options.filterCode,
                                'onUpdate:modelValue': a[7] || (a[7] = (o) => (l.module.options.filterCode = o)),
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
                  ))
                : (e.openBlock(),
                  e.createBlock(
                    d,
                    {
                      key: 1,
                      type: 'textarea',
                      modelValue: l.staticData,
                      'onUpdate:modelValue': a[8] || (a[8] = (o) => (l.staticData = o)),
                      placeholder: '',
                    },
                    null,
                    8,
                    ['modelValue']
                  )),
            ]),
            _: 1,
          }
        ),
        e.createVNode(
          r,
          { label: '\u662F\u5426\u5206\u9875' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                p,
                {
                  modelValue: l.module.options.pagination,
                  'onUpdate:modelValue': a[9] || (a[9] = (o) => (l.module.options.pagination = o)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(t, { value: !1 }, { default: e.withCtx(() => [e.createTextVNode('\u5426')]), _: 1 }),
                    e.createVNode(t, { value: !0 }, { default: e.withCtx(() => [e.createTextVNode('\u662F')]), _: 1 }),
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
          r,
          { label: '\u81EA\u5B9A\u4E49\u67E5\u8BE2\u533A\u57DF' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                p,
                {
                  modelValue: l.module.options.slotHeader,
                  'onUpdate:modelValue': a[10] || (a[10] = (o) => (l.module.options.slotHeader = o)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(t, { value: !1 }, { default: e.withCtx(() => [e.createTextVNode('\u5426')]), _: 1 }),
                    e.createVNode(t, { value: !0 }, { default: e.withCtx(() => [e.createTextVNode('\u662F')]), _: 1 }),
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
var w = c._export_sfc(v, [['render', y]])
exports.default = w
