'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  u = require('element-plus'),
  f = require('./nestedDraggable.js'),
  m = require('./index.js')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const y = { class: 'border-container' },
  k = {
    __name: 'v_tabs',
    props: { module: { type: Object, default: null } },
    emits: ['item-click', 'delete'],
    setup(l, { emit: x }) {
      const n = l,
        c = e.inject('widgetFormSelect', {}),
        r = e.inject('setSelectWidget', () => {}),
        a = e.ref(''),
        g = (o) => {
          r(o)
        },
        h = (o, s) => {
          s.splice(o, 1)
        },
        p = () => {
          n.module.options.columns.length > 0 && (a.value = n.module.options.columns[0].name)
        },
        v = (o, s) => {
          if (s === 'add') {
            const t = `tab-${Date.now()}`
            n.module.options.columns.push({
              name: t,
              title: `\u65B0\u6807\u7B7E\u9875 ${n.module.options.columns.length + 1}`,
              list: [],
            }),
              (a.value = t)
          } else if (s === 'remove') {
            const t = n.module.options.columns,
              i = t.findIndex((d) => d.name === o)
            if (i === -1) return
            if (a.value === o) {
              const d = t[i + 1] || t[i - 1]
              a.value = (d == null ? void 0 : d.name) || ''
            }
            t.splice(i, 1),
              t.length === 0 &&
                (n.module.options.columns.push({ name: 'default-tab', title: '\u9ED8\u8BA4\u6807\u7B7E', list: [] }),
                (a.value = 'default-tab'))
          }
        }
      return (
        e.watch(
          () => n.module.options.columns,
          () => {
            p()
          },
          { immediate: !0, deep: !0 }
        ),
        e.watch(a, (o) => {
          !o && n.module.options.columns.length > 0 && (a.value = n.module.options.columns[0].name)
        }),
        (o, s) => (
          e.openBlock(),
          e.createElementBlock('div', y, [
            e.createVNode(
              e.unref(u.ElTabs),
              {
                modelValue: l.module.options.activeName,
                'onUpdate:modelValue': s[0] || (s[0] = (t) => (l.module.options.activeName = t)),
                type: l.module.options.type,
                style: e.normalizeStyle({ width: l.module.options.width, height: l.module.options.height, ...o.styles }),
                editable: l.module.options.editable,
                tabPosition: l.module.options.tabPosition,
                onEdit: v,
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
                          e.unref(u.ElTabPane),
                          { key: t.name, label: t.title, name: t.name },
                          {
                            default: e.withCtx(() => [
                              e.createVNode(
                                f.NestedDraggable,
                                {
                                  class: 'tab-content',
                                  style: e.normalizeStyle({ height: `calc(${l.module.options.height} - 52px)` }),
                                  'item-key': 'key',
                                  'ghost-class': 'ghost',
                                  handle: '.drag-widget',
                                  animation: 600,
                                  group: { name: 'form-design' },
                                  'no-transition-on-drag': !0,
                                  list: t.list,
                                },
                                {
                                  item: e.withCtx(({ element: i, index: d }) => [
                                    e.createVNode(
                                      e.TransitionGroup,
                                      { name: 'fade', tag: 'div' },
                                      {
                                        default: e.withCtx(() => [
                                          (e.openBlock(),
                                          e.createBlock(
                                            m.WidgetFormItem,
                                            {
                                              key: i.key,
                                              element: i,
                                              selectWidget: e.unref(c),
                                              onClick: e.withModifiers((b) => g(i), ['stop']),
                                              onDelete: (b) => h(d, t.list),
                                            },
                                            null,
                                            8,
                                            ['element', 'selectWidget', 'onClick', 'onDelete']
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
                                ['style', 'list']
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
      )
    },
  }
var w = m._export_sfc(k, [['__scopeId', 'data-v-67ede3e8']])
exports.default = w
