import {
  _ as e,
  u as o,
  a as i,
  r as t,
  w as n,
  o as l,
  f as a,
  c as s,
  d as u,
  e as c,
  g as r,
  F as y,
  h as g,
  i as v,
  m as f,
  j as m,
  l as d,
  U as p,
  t as h,
  W as w,
  k as x,
  v as C,
  x as O,
  X as b,
  Y as k
} from './index-7S2ZxSm-.js'
const N = { class: 'flex-column', style: { width: '100%', height: '100%' } },
  S = { style: { height: 'calc(100% - 24px)', width: '100%' } },
  D = {
    __name: 'index',
    setup(e) {
      const { theme: D } = o(),
        L = i(),
        I = t({
          LOGON: null,
          pageW: 0,
          pageH: 0,
          defconfig: [],
          layout: {},
          layoutData: [],
          layoutConfig: {
            colNum: 100,
            layoutkey: 'layoutkey_1',
            margin: [5, 5],
            rowHeight: 1,
            colWidth: 1,
            isDraggable: !0,
            isResizable: !0
          },
          hoverkey: '',
          selectItem: null,
          menuConfig: { visible: !1, left: 0, top: 0 }
        })
      n(
        () => I.menuConfig.visible,
        (e, o) => {
          I.menuConfig.visible ? document.body.addEventListener('click', _) : document.body.removeEventListener('click', _)
        }
      )
      const _ = function (e) {
        I.menuConfig.visible = !1
      }
      t({})
      const M = function () {
          I.LOGON = k.GET_LOGON()
          const e = window.localStorage.getItem('homelayout_' + I.LOGON['USER.ID'] + '_' + I.LOGON['ROLE.ID'])
          e && (I.layout = JSON.parse(e))
          var o = document.querySelector('#LayoutContent')
          o && ((I.pageW = o.offsetWidth), (I.pageH = o.offsetHeight)),
            Promise.resolve()
              .then(
                (e) =>
                  new Promise((e, o) => {
                    ;(I.defconfig = [
                      {
                        x: 0,
                        y: 98,
                        w: 40,
                        h: 29,
                        i: 'LogonCard',
                        config: {
                          icon: 'el#UserFilled',
                          title: '登录信息',
                          type: 'vue',
                          url: 'basis/i-context/src/views/index/components/logon-card.vue'
                        },
                        moved: !1
                      },
                      {
                        x: 40,
                        y: 111,
                        w: 59,
                        h: 21,
                        i: 'ShortCut',
                        config: {
                          icon: 'el#Promotion',
                          title: '快捷入口',
                          type: 'vue',
                          url: 'basis/i-context/src/views/index/components/short-cut.vue'
                        },
                        moved: !1
                      },
                      {
                        x: 40,
                        y: 0,
                        w: 60,
                        h: 40,
                        i: 'SystemView',
                        config: {
                          icon: 'el#Menu',
                          title: '系统视图',
                          type: 'vue',
                          url: 'basis/i-context/src/views/home/topicview/SystemView.vue'
                        },
                        moved: !1
                      },
                      {
                        x: 0,
                        y: 71,
                        w: 19,
                        h: 27,
                        i: 'EmplView',
                        config: {
                          icon: 'el#Menu',
                          title: '用户视图',
                          type: 'vue',
                          url: 'basis/i-context/src/views/home/topicview/EmplView.vue'
                        },
                        moved: !1
                      },
                      {
                        x: 0,
                        y: 0,
                        w: 40,
                        h: 71,
                        i: 'DepView',
                        config: {
                          icon: 'el#Menu',
                          title: '科室视图',
                          type: 'vue',
                          url: 'basis/i-context/src/views/home/topicview/DepView.vue'
                        },
                        moved: !1
                      },
                      {
                        x: 19,
                        y: 71,
                        w: 21,
                        h: 27,
                        i: 'OrganizView',
                        config: {
                          icon: 'el#Menu',
                          title: '机构视图',
                          type: 'vue',
                          url: 'basis/i-context/src/views/home/topicview/OrganizView.vue'
                        },
                        moved: !1
                      },
                      {
                        x: 40,
                        y: 40,
                        w: 60,
                        h: 71,
                        i: 'OperationView',
                        config: {
                          icon: 'el#Menu',
                          title: '运营视图',
                          type: 'vue',
                          url: 'basis/i-context/src/views/home/topicview/OperationView.vue'
                        },
                        moved: !1
                      }
                    ]),
                      e()
                  })
              )
              .then(() => {
                let e = [],
                  o = 0,
                  i = JSON.parse(JSON.stringify(I.defconfig))
                if (I.layout && '{}' != JSON.stringify(I.layout))
                  for (let t in i)
                    if (I.layout[i[t].i]) {
                      let n = { ...i[t], ...I.layout[i[t].i] }
                      e.push(n), n.h > o && (o = n.h)
                    } else {
                      let n = { ...i[t] }
                      ;(n.h = o), e.push(n)
                    }
                else e = i
                I.layoutData = e
              })
        },
        V = function () {
          let e = {}
          for (let o in I.layoutData) {
            const i = I.layoutData[o]
            e[i.i] = { x: i.x, y: i.y, w: i.w, h: i.h, i: i.i }
          }
          ;(I.layout = e),
            window.localStorage.setItem('homelayout_' + I.LOGON['USER.ID'] + '_' + I.LOGON['ROLE.ID'], JSON.stringify(I.layout))
        },
        E = function (e, o, i, t, n) {
          V()
        },
        R = function (e, o, i) {
          V()
        }
      return (
        l(() => {
          M()
        }),
        (e, o) => {
          const i = a('grid-item'),
            t = a('grid-layout')
          return (
            s(),
            u(
              'div',
              {
                id: 'LayoutContent',
                onContextmenu:
                  o[2] ||
                  (o[2] = b(
                    (e) =>
                      (function (e) {
                        I.menuConfig.visible = !0
                        var o = document.querySelector('#LayoutContent')
                        ;(I.menuConfig.left = e.clientX - o.getBoundingClientRect().left),
                          (I.menuConfig.top = e.clientY - o.getBoundingClientRect().top),
                          e.stopPropagation()
                      })(e),
                    ['prevent', 'stop']
                  ))
              },
              [
                c(
                  t,
                  {
                    layout: I.layoutData,
                    'col-num': I.layoutConfig.colNum,
                    'row-height': I.layoutConfig.rowHeight,
                    'is-draggable': I.layoutConfig.isDraggable,
                    'is-resizable': I.layoutConfig.isResizable,
                    'is-mirrored': !1,
                    'vertical-compact': !0,
                    margin: I.layoutConfig.margin,
                    'use-css-transforms': !0
                  },
                  {
                    default: r(() => [
                      (s(!0),
                      u(
                        y,
                        null,
                        g(
                          I.layoutData,
                          (e, o) => (
                            s(),
                            v(
                              i,
                              {
                                x: parseInt(e.x),
                                y: parseInt(e.y),
                                w: parseInt(e.w),
                                h: parseInt(e.h),
                                i: e.i,
                                key: e.i,
                                dragAllowFrom: '.icon-move',
                                onClick: (o) =>
                                  (function (e, o) {
                                    I.selectItem = o
                                  })(0, e),
                                onMouseover: (o) =>
                                  (function (e, o) {
                                    I.hoverkey = o.i
                                  })(0, e),
                                onMouseleave: (e) => {
                                  I.hoverkey = ''
                                },
                                onResized: E,
                                onMoved: R,
                                style: m({ 'border-color': d(D).color })
                              },
                              {
                                default: r(() => [
                                  f('div', N, [
                                    f(
                                      'div',
                                      {
                                        class: 'card-title flex-row icon-move',
                                        style: m({ 'border-color': d(D).color, width: '100%' })
                                      },
                                      [
                                        c(
                                          d(p),
                                          {
                                            value: e.config.icon,
                                            size: '14px',
                                            color: d(D).color,
                                            style: { 'margin-right': '4px' }
                                          },
                                          null,
                                          8,
                                          ['value', 'color']
                                        ),
                                        f('span', null, h(e.config.title), 1)
                                      ],
                                      4
                                    ),
                                    f('div', S, [
                                      (s(),
                                      v(w, { 'view-path': e.config.url, 'app-code': "'basis--i-context'", key: o }, null, 8, [
                                        'view-path'
                                      ]))
                                    ])
                                  ]),
                                  I.hoverkey === e.i ? (s(), u(y, { key: 0 }, [], 64)) : x('', !0)
                                ]),
                                _: 2
                              },
                              1032,
                              ['x', 'y', 'w', 'h', 'i', 'onClick', 'onMouseover', 'onMouseleave', 'style']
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
                ),
                C(
                  f(
                    'ul',
                    { class: 'contextmenu', style: m({ left: I.menuConfig.left + 'px', top: I.menuConfig.top + 'px' }) },
                    [
                      f(
                        'li',
                        {
                          onClick:
                            o[0] ||
                            (o[0] = (e) => {
                              L.go(0)
                            })
                        },
                        '刷新页面'
                      ),
                      f(
                        'li',
                        {
                          onClick:
                            o[1] ||
                            (o[1] = (e) => ((I.layout = {}), (I.layoutData = JSON.parse(JSON.stringify(I.defconfig))), void V()))
                        },
                        '恢复系统设置'
                      )
                    ],
                    4
                  ),
                  [[O, I.menuConfig.visible]]
                )
              ],
              32
            )
          )
        }
      )
    }
  },
  L = e(D, [['__scopeId', 'data-v-6270f16e']])
export { L as default }
