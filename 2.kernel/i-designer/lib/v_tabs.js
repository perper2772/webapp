'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  b = require('element-plus'),
  C = require('./nestedDraggable.js'),
  u = require('./index.js')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const D = { class: 'border-container' },
  E = { key: 0, class: 'widget-view-action widget-col-action' },
  S = { key: 1, class: 'widget-view-drag widget-col-drag' },
  $ = {
    __name: 'v_tabs',
    props: { module: { type: Object, default: null }, model: { type: Object } },
    emits: ['item-click', 'delete'],
    setup(l, { emit: I }) {
      const n = l,
        m = e.inject('widgetFormSelect', {}),
        _ = e.inject('setSelectWidget', () => {}),
        d = e.ref(''),
        p = (i) => {
          _(i)
        },
        k = (i, a) => {
          console.log('output->index, list', i, a), a.splice(i, 1)
        },
        B = () => {
          n.module.options.columns && n.module.options.columns.length > 0 && (d.value = n.module.options.columns[0].name)
        },
        x = (i, a) => {
          if (a === 'add') {
            const s = `tab-${Date.now()}`
            n.module.options.columns.push({
              name: s,
              title: `\u65B0\u6807\u7B7E\u9875 ${n.module.options.columns.length + 1}`,
              list: [],
            }),
              (d.value = s)
          } else if (a === 'remove') {
            const s = n.module.options.columns,
              c = s.findIndex((t) => t.name === i)
            if (c === -1) return
            if (d.value === i) {
              const t = s[c + 1] || s[c - 1]
              d.value = (t == null ? void 0 : t.name) || ''
            }
            s.splice(c, 1),
              s.length === 0 &&
                (n.module.options.columns.push({ name: 'default-tab', title: '\u9ED8\u8BA4\u6807\u7B7E', list: [] }),
                (d.value = 'default-tab'))
          }
        }
      return (
        e.watch(
          () => n.module.options.columns,
          () => {
            B()
          },
          { immediate: !0, deep: !0 }
        ),
        e.watch(d, (i) => {
          !i && n.module.options.columns.length > 0 && (d.value = n.module.options.columns[0].name)
        }),
        (i, a) => {
          const s = e.resolveComponent('el-col'),
            c = e.resolveComponent('el-row')
          return (
            e.openBlock(),
            e.createElementBlock('div', D, [
              e.createVNode(
                e.unref(b.ElTabs),
                {
                  modelValue: l.module.options.activeName,
                  'onUpdate:modelValue': a[0] || (a[0] = (t) => (l.module.options.activeName = t)),
                  type: l.module.options.type,
                  style: e.normalizeStyle({ width: l.module.options.width, height: l.module.options.height }),
                  editable: l.module.options.editable,
                  tabPosition: l.module.options.tabPosition,
                  onEdit: x,
                },
                {
                  default: e.withCtx(() => [
                    (e.openBlock(!0),
                    e.createElementBlock(
                      e.Fragment,
                      null,
                      e.renderList(
                        l.module.options.columns,
                        (t) => (
                          e.openBlock(),
                          e.createBlock(
                            e.unref(b.ElTabPane),
                            { key: t.name, label: t.title, name: t.name },
                            {
                              default: e.withCtx(() => [
                                e.createVNode(
                                  C.NestedDraggable,
                                  {
                                    class: 'tab-content',
                                    style: { 'min-height': '200px' },
                                    'item-key': 'key',
                                    'ghost-class': 'ghost',
                                    handle: '.drag-widget',
                                    animation: 600,
                                    group: { name: 'form-design' },
                                    'no-transition-on-drag': !0,
                                    list: t.list,
                                  },
                                  {
                                    item: e.withCtx(({ element: o, index: h }) => {
                                      var f
                                      return [
                                        o.type === 'grid'
                                          ? (e.openBlock(),
                                            e.createBlock(
                                              c,
                                              {
                                                class: 'widget-col widget-view',
                                                type: 'flex',
                                                key: o.key,
                                                gutter: (f = o.options.gutter) != null ? f : 0,
                                                justify: o.options.justify,
                                                align: o.options.align,
                                                onClick: e.withModifiers((r) => p(o), ['stop']),
                                              },
                                              {
                                                default: e.withCtx(() => {
                                                  var r, y
                                                  return [
                                                    (e.openBlock(!0),
                                                    e.createElementBlock(
                                                      e.Fragment,
                                                      null,
                                                      e.renderList(o.columns, (g, N) => {
                                                        var w
                                                        return (
                                                          e.openBlock(),
                                                          e.createBlock(
                                                            s,
                                                            { key: N, span: (w = g.span) != null ? w : 0 },
                                                            {
                                                              default: e.withCtx(() => [
                                                                e.createVNode(
                                                                  C.NestedDraggable,
                                                                  {
                                                                    class: 'widget-col-list',
                                                                    'item-key': 'key',
                                                                    ghostClass: 'ghost',
                                                                    handle: '.drag-widget',
                                                                    animation: 200,
                                                                    group: { name: 'form-design' },
                                                                    'no-transition-on-drag': !0,
                                                                    list: g.list,
                                                                  },
                                                                  {
                                                                    item: e.withCtx(({ element: v, index: V }) => [
                                                                      e.createVNode(
                                                                        e.TransitionGroup,
                                                                        { name: 'fade', tag: 'div' },
                                                                        {
                                                                          default: e.withCtx(() => [
                                                                            (e.openBlock(),
                                                                            e.createBlock(
                                                                              u.WidgetFormItem,
                                                                              {
                                                                                key: v.key,
                                                                                element: v,
                                                                                model: l.model,
                                                                                selectWidget: e.unref(m),
                                                                                onClick: e.withModifiers((j) => p(v), ['stop']),
                                                                                onDelete: (j) => k(V, g.list),
                                                                              },
                                                                              null,
                                                                              8,
                                                                              [
                                                                                'element',
                                                                                'model',
                                                                                'selectWidget',
                                                                                'onClick',
                                                                                'onDelete',
                                                                              ]
                                                                            )),
                                                                          ]),
                                                                          _: 2,
                                                                        },
                                                                        1024
                                                                      ),
                                                                    ]),
                                                                    _: 2,
                                                                  },
                                                                  1032,
                                                                  ['list']
                                                                ),
                                                              ]),
                                                              _: 2,
                                                            },
                                                            1032,
                                                            ['span']
                                                          )
                                                        )
                                                      }),
                                                      128
                                                    )),
                                                    ((r = e.unref(m)) == null ? void 0 : r.key) === o.key
                                                      ? (e.openBlock(),
                                                        e.createElementBlock('div', E, [
                                                          e.createVNode(
                                                            u.SvgIcon,
                                                            {
                                                              iconClass: 'delete',
                                                              onClick: e.withModifiers((g) => k(h, t.list), ['stop']),
                                                            },
                                                            null,
                                                            8,
                                                            ['onClick']
                                                          ),
                                                        ]))
                                                      : e.createCommentVNode('', !0),
                                                    ((y = e.unref(m)) == null ? void 0 : y.key) === o.key
                                                      ? (e.openBlock(),
                                                        e.createElementBlock('div', S, [
                                                          e.createVNode(u.SvgIcon, {
                                                            iconClass: 'Rank',
                                                            className: 'drag-widget',
                                                          }),
                                                        ]))
                                                      : e.createCommentVNode('', !0),
                                                  ]
                                                }),
                                                _: 2,
                                              },
                                              1032,
                                              ['gutter', 'justify', 'align', 'onClick']
                                            ))
                                          : (e.openBlock(),
                                            e.createBlock(
                                              u.WidgetFormItem,
                                              {
                                                key: o.key,
                                                selectWidget: e.unref(m),
                                                model: l.model,
                                                element: o,
                                                onClick: e.withModifiers((r) => p(o), ['stop']),
                                                onDelete: (r) => k(h, t.list),
                                              },
                                              null,
                                              8,
                                              ['selectWidget', 'model', 'element', 'onClick', 'onDelete']
                                            )),
                                      ]
                                    }),
                                    _: 2,
                                  },
                                  1032,
                                  ['list']
                                ),
                              ]),
                              _: 2,
                            },
                            1032,
                            ['label', 'name']
                          )
                        )
                      ),
                      128
                    )),
                  ]),
                  _: 1,
                },
                8,
                ['modelValue', 'type', 'style', 'editable', 'tabPosition']
              ),
            ])
          )
        }
      )
    },
  }
var q = u._export_sfc($, [['__scopeId', 'data-v-44dc829d']])
exports.default = q
