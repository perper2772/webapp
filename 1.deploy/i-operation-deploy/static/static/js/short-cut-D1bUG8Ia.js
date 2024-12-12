import {
  _ as e,
  u as t,
  a as o,
  r as l,
  G as s,
  $ as a,
  o as r,
  a0 as n,
  a1 as i,
  f as c,
  s as d,
  c as u,
  d as h,
  m as y,
  F as f,
  h as g,
  j as v,
  e as p,
  l as m,
  U as _,
  t as E,
  i as x,
  g as O,
  v as k,
  p as N,
  V as w,
  k as M,
  a8 as S,
  q as U,
  y as b,
  Y as D,
  n as I,
  z as L,
  A
} from './index-7S2ZxSm-.js'
const C = (e) => (L('data-v-7d7a5c5a'), (e = e()), A(), e),
  G = { class: 'flex-column', style: { width: '100%', 'justify-content': 'flex-start' } },
  P = { class: 'flex-row', style: { width: '100%', 'justify-content': 'flex-start', 'flex-wrap': 'wrap' } },
  K = ['routkey', 'onClick', 'onMouseover', 'onMouseleave'],
  F = { style: { width: '30px', height: '100%', 'justify-content': 'center', 'align-items': 'center' }, class: 'flex-row' },
  R = {
    style: { width: '(100% - 30px)', height: '100%', 'justify-content': 'flex-start', 'align-items': 'center' },
    class: 'flex-row'
  },
  j = { style: v([{ fontSize: '12px' }]), class: 'inner' },
  V = C(() => y('div', null, '快捷菜单', -1)),
  z = { class: 'flex-column', style: { width: '100%', height: '100%', 'justify-content': 'space-between' } },
  q = { style: { display: '-webkit-flex', 'flex-direction': 'row', 'justify-content': 'flex-start', 'align-items': 'center' } },
  B = {
    style: {
      display: 'inline-block',
      cursor: 'default',
      'margin-left': '2px',
      'white-space': 'nowrap',
      overflow: 'hidden',
      'text-overflow': 'ellipsis'
    }
  },
  J = {
    class: 'flex-row',
    style: { width: '100%', height: '40px', 'justify-content': 'center', 'align-items': 'center', 'padding-right': '20px' }
  },
  H = e(
    {
      __name: 'short-cut',
      props: { width: [String, Number], height: [String, Number], title: [String] },
      setup(e) {
        const { theme: L } = t(),
          A = o(),
          C = l({
            title: e.title,
            LOGON: null,
            hoverKey: '',
            shortAry: [],
            PFormVisible: !1,
            service_list: { height: '500px' },
            loading: !1,
            ds_menu: null,
            ds_permenu: null,
            menudata: [],
            defaultProps: { key: 'MENU_ID', children: 'children', label: 'MENU_NAME' },
            ckkeys: [],
            exkeys: [],
            wheight: '400px',
            wwidth: '400px',
            hoverStyle: { background: L.value.color, color: '#FFF' },
            leaveStyle: { background: 'linear-gradient(#f3f6fb, #f3f6fb)', color: '#000' }
          }),
          H = s(null),
          W = function () {
            const e = APP_GLOBAL.API.BASE['app-role-menu-shortcut-query'],
              t = { role_id: C.LOGON['ROLE.ID'], user_id: C.LOGON['USER.ID'] }
            U.request('post', e, t)
              .then((e) => {
                C.shortAry = e.root
              })
              .catch((e) => {
                console.log(e), b.message('网络异常', 'error')
              })
          },
          T = function () {
            let e = []
            for (var t = H.value.getCheckedNodes(!1, !0), o = 0, l = t.length; o < l; o++)
              e.push({ MENU_ID: t[o].MENU_ID, ROLE_ID: C.LOGON['ROLE.ID'], USER_ID: C.LOGON['USER.ID'] })
            const s = APP_GLOBAL.API.BASE['app-role-menu-shortcut-save'],
              a = { role_id: C.LOGON['ROLE.ID'], user_id: C.LOGON['USER.ID'], data: JSON.stringify(e) }
            U.request('post', s, a)
              .then((e) => {
                1 == e.success ? (b.message(e.message, 'success'), W()) : b.message(e.message, 'error')
              })
              .catch((e) => {
                console.log(e), b.message('网络异常', 'error')
              })
          },
          Y = function () {
            ;(C.loading = !0), (C.exkeys = []), (C.ckkeys = [])
            const e = APP_GLOBAL.API.BASE['app-role-menu-dicquery'],
              t = { user_id: C.LOGON['USER.ID'], role_id: C.LOGON['ROLE.ID'], wf_id: C.LOGON['ROLE.WF'] }
            U.request('post', e, t)
              .then((e) => {
                console.log(e.root), $(e.root), (C.loading = !1)
              })
              .catch((e) => {
                console.log(e), b.message('网络异常', 'error')
              })
          },
          $ = function (e) {
            let t = [],
              o = []
            ;(C.menudata = (function e(l, s) {
              for (var a, r = [], n = 0; n < l.length; n++)
                if (('1' == l[n].CHECKED && '-1' == t.indexOf(l[n].MENU_ID) && t.push(l[n].MENU_ID), l[n].MENU_PID == s)) {
                  var i = JSON.parse(JSON.stringify(l[n]))
                  ;(a = e(l, l[n].MENU_ID)).length > 0 &&
                    ((i.children = a), o.push(i.MENU_ID), t.splice(t.indexOf(i.MENU_ID), 1)),
                    r.push(i)
                }
              return r
            })(e, '')),
              console.log(C.menudata),
              (C.exkeys = o),
              (C.ckkeys = t)
          },
          Q = function () {
            var e = 0.6 * window.innerHeight,
              t = 0.6 * window.innerWidth
            ;(C.wheight = e + 'px'), (C.wwidth = t + 'px')
          }
        return (
          a(() => {}),
          r(() => {
            ;(C.LOGON = D.GET_LOGON()),
              I(function () {
                window.addEventListener('resize', function () {
                  Q()
                }),
                  Q(),
                  W()
              })
          }),
          n(() => {}),
          i(() => {}),
          (e, t) => {
            const o = c('el-tree'),
              l = c('el-scrollbar'),
              s = c('el-button'),
              a = d('loading')
            return (
              u(),
              h('div', G, [
                y('div', P, [
                  (u(!0),
                  h(
                    f,
                    null,
                    g(
                      C.shortAry,
                      (e, t) => (
                        u(),
                        h(
                          'div',
                          {
                            key: t,
                            class: 'flex-row shortcut inner',
                            routkey: e.MENU_CODE,
                            onClick: (t) => {
                              return (o = e.MENU_CODE), void S(A, o)
                              var o
                            },
                            onMouseover: (t) =>
                              (function (e, t) {
                                C.hoverKey = t.MENU_CODE
                              })(0, e),
                            onMouseleave: (e) => {
                              C.hoverKey = null
                            },
                            style: v([
                              {
                                width: '195px',
                                height: '34px',
                                justifyContent: 'flex-start',
                                color: C.hoverKey == e.MENU_CODE ? C.hoverStyle.color : C.leaveStyle.color,
                                background: C.hoverKey == e.MENU_CODE ? C.hoverStyle.background : C.leaveStyle.background
                              }
                            ])
                          },
                          [
                            y('div', F, [
                              p(
                                m(_),
                                {
                                  value: e.MENU_ICON,
                                  size: '12px',
                                  color: C.hoverKey == e.MENU_CODE ? C.hoverStyle.color : C.leaveStyle.color
                                },
                                null,
                                8,
                                ['value', 'color']
                              )
                            ]),
                            y('div', R, [y('span', j, E(e.MENU_NAME), 1)])
                          ],
                          44,
                          K
                        )
                      )
                    ),
                    128
                  )),
                  y(
                    'div',
                    {
                      class: 'morecut flex-column flex-center',
                      onClick: t[0] || (t[0] = (e) => ((C.PFormVisible = !0), void Y())),
                      onMouseover:
                        t[1] ||
                        (t[1] = (e) => {
                          C.hoverKey = 'more'
                        }),
                      onMouseleave:
                        t[2] ||
                        (t[2] = (e) => {
                          C.hoverKey = null
                        }),
                      style: v([
                        {
                          color: 'more' == C.hoverKey ? C.hoverStyle.color : C.leaveStyle.color,
                          background: 'more' == C.hoverKey ? C.hoverStyle.background : C.leaveStyle.background
                        }
                      ])
                    },
                    [
                      p(
                        m(_),
                        {
                          value: 'el#More',
                          size: "'12px'",
                          color: 'more' == C.hoverKey ? C.hoverStyle.color : C.leaveStyle.color
                        },
                        null,
                        8,
                        ['color']
                      )
                    ],
                    36
                  )
                ]),
                C.PFormVisible
                  ? (u(),
                    x(
                      m(w),
                      {
                        key: 0,
                        modelValue: C.PFormVisible,
                        'onUpdate:modelValue': t[4] || (t[4] = (e) => (C.PFormVisible = e)),
                        modal: '',
                        'init-height': C.wheight,
                        'init-width': C.wwidth
                      },
                      {
                        head: O(() => [V]),
                        default: O(() => [
                          y('div', z, [
                            p(
                              l,
                              { style: { width: '100%', height: 'calc(100% - 10px)' } },
                              {
                                default: O(() => [
                                  k(
                                    (u(),
                                    x(
                                      o,
                                      {
                                        id: 'service_tree',
                                        ref_key: 'menutree',
                                        ref: H,
                                        height: '300',
                                        data: C.menudata,
                                        'show-checkbox': '',
                                        'expand-on-click-node': !1,
                                        'element-loading-text': 'loading',
                                        'element-loading-spinner': 'el-icon-loading',
                                        'element-loading-background': 'rgba(0, 0, 0, 0.8)',
                                        'node-key': 'MENU_ID',
                                        'default-expanded-keys': C.exkeys,
                                        'default-checked-keys': C.ckkeys
                                      },
                                      {
                                        default: O((e) => [
                                          y('div', q, [
                                            p(m(_), { value: e.data.MENU_ICON }, null, 8, ['value']),
                                            y('span', B, E(e.data.MENU_NAME), 1)
                                          ])
                                        ]),
                                        _: 1
                                      },
                                      8,
                                      ['data', 'default-expanded-keys', 'default-checked-keys']
                                    )),
                                    [[a, C.loading]]
                                  )
                                ]),
                                _: 1
                              }
                            ),
                            y('div', J, [
                              p(
                                s,
                                { onClick: t[3] || (t[3] = (e) => (C.PFormVisible = !1)), size: 'small' },
                                { default: O(() => [N('取 消')]), _: 1 }
                              ),
                              p(s, { onClick: T, type: 'primary', size: 'small' }, { default: O(() => [N('保 存')]), _: 1 })
                            ])
                          ])
                        ]),
                        _: 1
                      },
                      8,
                      ['modelValue', 'init-height', 'init-width']
                    ))
                  : M('', !0)
              ])
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-7d7a5c5a']]
  )
export { H as default }
