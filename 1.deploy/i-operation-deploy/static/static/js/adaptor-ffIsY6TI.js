import {
  _ as e,
  u as t,
  a as n,
  b as o,
  r as a,
  w as i,
  o as r,
  n as l,
  f as s,
  c as u,
  d,
  e as c,
  g as p,
  F as y,
  h as g,
  i as f,
  j as m,
  k as h,
  l as v
} from './index-7S2ZxSm-.js'
const x = { class: 'content flex-column', style: { width: '100%', height: '100%' } },
  D = { key: 1, style: { width: '100%', height: '100%' } },
  w = { key: 2, style: { width: '100%', height: '100%' } },
  I = e(
    {
      __name: 'adaptor',
      props: {
        modelValue: {
          type: Array,
          default: function () {
            return []
          }
        },
        renderType: {
          type: String,
          default: function () {
            return 'D'
          }
        },
        zIndex: {
          type: [String, Number],
          default: function () {
            return 9
          }
        }
      },
      emits: ['update:modelValue'],
      setup(e, { emit: I }) {
        const { theme: b } = t()
        n(), o()
        const z = e,
          k = a({
            data: z.modelValue,
            renderType: z.renderType,
            cacheData: {},
            layoutData: [],
            originData: [],
            hoverkey: '',
            selectItem: null,
            config: {
              colNum: 100,
              itemW: 50,
              itemH: 40,
              layoutkey: 'dyn_layoutkey_1',
              margin: [2, 2],
              rowHeight: 1,
              isDraggable: !0,
              isResizable: !0
            },
            menuConfig: { visible: !1, left: 0, top: 0 }
          })
        i(
          () => z.modelValue,
          (e, t) => {
            ;(k.data = e), U()
          },
          { deep: !0 }
        )
        const V = function (e) {
            let t = {
                x: parseInt(e.coord.x) || 0,
                y: parseInt(e.coord.y) || 0,
                w: parseInt(e.coord.w) || k.config.itemW,
                h: parseInt(e.coord.h) || k.config.itemH,
                i: e.id,
                origin: JSON.parse(JSON.stringify(e))
              },
              n = [],
              o = 0
            k.layoutData.map((e) => {
              n.push(e.y + e.h)
            }),
              (o = (n.length && Math.max.apply(null, n)) || 0),
              (t.y = o),
              k.layoutData.push(t)
          },
          _ = I,
          M = function () {
            let e = []
            for (let t = 0; t < k.layoutData.length; t++) {
              const n = k.layoutData[t]
              e.push(N(JSON.parse(JSON.stringify(n))))
            }
            _('update:modelValue', e)
          },
          N = function (e) {
            let t = e.origin
            return (t.coord.w = e.w), (t.coord.h = e.h), (t.coord.x = e.x), (t.coord.y = e.y), t
          },
          T = function (e, t, n, o, a) {
            return event.preventDefault(), event.stopPropagation(), !1
          },
          S = function (e, t, n) {
            return event.preventDefault(), event.stopPropagation(), !1
          },
          L = function (e, t, n, o, a) {
            'V' === k.renderType || M()
          },
          R = function (e, t, n) {
            return 'V' === k.renderType || M(), event.preventDefault(), event.stopPropagation(), !1
          },
          C = function (e) {},
          H = function (e) {},
          J = function (e) {},
          O = function (e) {},
          P = function (e) {},
          U = function () {
            !(function () {
              k.layoutData = []
              for (let e = 0; e < k.data.length; e++) {
                const t = k.data[e]
                'N' != t.valid && V(t)
              }
            })()
          }
        return (
          r(() => {
            l(function () {
              U()
            })
          }),
          (e, t) => {
            const n = s('adaptor', !0),
              o = s('grid-item'),
              a = s('grid-layout'),
              i = s('el-scrollbar')
            return (
              u(),
              d('div', x, [
                c(
                  i,
                  { style: { width: '100%', height: '100%' } },
                  {
                    default: p(() => [
                      c(
                        a,
                        {
                          layout: k.layoutData,
                          'col-num': k.config.colNum,
                          'row-height': k.config.rowHeight,
                          'is-draggable': k.config.isDraggable,
                          'is-resizable': k.config.isResizable,
                          'is-mirrored': !1,
                          'vertical-compact': !0,
                          margin: k.config.margin,
                          'use-css-transforms': !0,
                          autoSize: !1,
                          onLayoutCreated: C,
                          onLayoutBeforeMount: H,
                          onLayoutMounted: J,
                          onLayoutReady: O,
                          onLayoutUpdated: P
                        },
                        {
                          default: p(() => [
                            (u(!0),
                            d(
                              y,
                              null,
                              g(
                                k.layoutData,
                                (e, t) => (
                                  u(),
                                  f(
                                    o,
                                    {
                                      onClick: (t) =>
                                        (function (e, t) {
                                          return (k.selectItem = t), e.preventDefault(), e.stopPropagation(), !1
                                        })(t, e),
                                      x: e.x,
                                      y: e.y,
                                      w: e.w,
                                      h: e.h,
                                      i: e.i,
                                      key: e.i,
                                      id: e.i,
                                      dragAllowFrom: '.icon-move',
                                      onMouseover: (t) =>
                                        (function (e, t) {
                                          k.hoverkey = t.i
                                        })(0, e),
                                      onMouseleave: (e) => {
                                        k.hoverkey = ''
                                      },
                                      onResize: T,
                                      onMove: S,
                                      onResized: L,
                                      onMoved: R,
                                      style: m([
                                        {
                                          zIndex: parseInt(z.zIndex),
                                          border:
                                            k.selectItem && k.selectItem.i == e.i && 'D' === k.renderType
                                              ? '1px dashed red'
                                              : '1px solid ' + v(b).color
                                        },
                                        e.origin.style
                                      ])
                                    },
                                    {
                                      default: p(() => [
                                        'D' === k.renderType
                                          ? (u(),
                                            d(
                                              'div',
                                              { key: 0, class: 'icon-move', style: m({ zIndex: parseInt(z.zIndex) }) },
                                              null,
                                              4
                                            ))
                                          : h('', !0),
                                        'singlepanel' == e.origin.component ? (u(), d('div', D, 'singlepanel单组件')) : h('', !0),
                                        'tabpanel' == e.origin.component ? (u(), d('div', w, 'tabpanel页签组件')) : h('', !0),
                                        'drawpanel' == e.origin.component
                                          ? (u(),
                                            f(
                                              n,
                                              {
                                                key: 3,
                                                modelValue: e.origin.data,
                                                'onUpdate:modelValue': (t) => (e.origin.data = t),
                                                'render-type': k.renderType,
                                                'z-index': 1 + parseInt(z.zIndex)
                                              },
                                              null,
                                              8,
                                              ['modelValue', 'onUpdate:modelValue', 'render-type', 'z-index']
                                            ))
                                          : h('', !0)
                                      ]),
                                      _: 2
                                    },
                                    1032,
                                    ['onClick', 'x', 'y', 'w', 'h', 'i', 'id', 'onMouseover', 'onMouseleave', 'style']
                                  )
                                )
                              ),
                              128
                            ))
                          ]),
                          _: 1
                        },
                        8,
                        ['layout', 'col-num', 'row-height', 'is-draggable', 'is-resizable', 'margin']
                      )
                    ]),
                    _: 1
                  }
                )
              ])
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-3dc3fc23']]
  )
export { I as default }
