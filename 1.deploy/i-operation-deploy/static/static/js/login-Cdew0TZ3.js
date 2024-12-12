import {
  _ as e,
  u as l,
  a as t,
  r as o,
  o as i,
  y as a,
  f as r,
  c as n,
  d as s,
  e as d,
  g as p,
  F as u,
  h as c,
  i as f,
  m,
  t as _,
  l as E,
  U as g,
  D as A,
  S as x,
  p as U,
  a9 as O,
  aa as h,
  ab as y,
  Y as S,
  n as w,
  z as N,
  A as C
} from './index-7S2ZxSm-.js'
const v = (e) => (N('data-v-37d00596'), (e = e()), C(), e),
  D = { class: 'content flex-column' },
  P = { class: 'wrapper' },
  b = { class: 'top-wrapper flex-row' },
  R = { class: 'org-logo flex-column' },
  T = { class: 'app-title flex-column' },
  L = { style: { display: 'inline-block', 'font-size': '18px' } },
  G = { style: { display: 'inline-block', 'font-size': '12px', 'margin-top': '6px' } },
  k = { class: 'login-wrapper' },
  I = { class: 'login flex-column' },
  V = v(() => m('div', { class: 'login-title flex-row' }, [m('span', { style: { display: 'inline-block' } }, '用户登录')], -1)),
  z = {
    class: 'flex-row',
    style: {
      'margin-top': '20px',
      'justify-content': 'flex-start',
      'align-content': 'center',
      'align-items': 'center',
      width: '100%'
    }
  },
  K = v(() => m('hr', { class: 'hr20' }, null, -1)),
  M = { style: { width: '100%' } },
  W = {
    __name: 'login',
    setup(e) {
      const { theme: N } = l(),
        C = t(),
        v = o({
          logo: { url: APP_GLOBAL.CONFIG.APP_LOGO, fit: 'fill' },
          app_name: APP_GLOBAL.CONFIG.APP_NAME,
          app_name_sub: APP_GLOBAL.CONFIG.APP_NAME_EN,
          wh: '400px',
          initialIndex: 0,
          bgAry: APP_GLOBAL.CAROUSEL,
          cookieUser: !0,
          loading: !1,
          TOKEN: '',
          USER: null,
          ACCESS: [],
          LOGON: null,
          form: { USER_CODE: '', USER_PWD: '', UA_ID: '' },
          filterText: '',
          UA_Ary: []
        }),
        W = () => (
          (v.loading = !0),
          O(v.form.USER_CODE, v.form.USER_PWD, v.form.UA_ID)
            .then(
              (e) =>
                new Promise((l, t) => {
                  ;(v.TOKEN = e.TOKEN), (v.USER = e.USER), (v.ACCESS = e.ACCESS)
                  const o = h(v.ACCESS)
                  ;(v.LOGON = y(v.USER, o)), (v.form.UA_ID = o.UA_ID), (v.filterText = o.DEP_NAME), (v.loading = !1), l()
                })
            )
            .catch((e) => {
              a.message(e, 'error')
            })
        ),
        B = () => {
          v.form.USER_CODE
            ? v.form.USER_PWD
              ? v.filterText && v.filterText
                ? v.TOKEN &&
                  v.LOGON &&
                  (1 == v.cookieUser && a.setCookie('User.UserCode', v.form.USER_CODE, 7),
                  S.SET_TOKEN(v.TOKEN),
                  S.SET_LOGON(v.LOGON),
                  C.replace({ name: 'index' }))
                : a.message('请选择登录权限', 'error')
              : a.message('请输入密码', 'error')
            : a.message('请输入账号', 'error')
        },
        F = function () {
          if (((v.loading = !0), v.TOKEN)) {
            let e = JSON.parse(JSON.stringify(v.ACCESS))
            ;(v.UA_Ary = a.filterTree({ value: v.filterText, data: e, prop: 'DEP_NAME', filter: !0 })), (v.loading = !1)
          } else
            W().then(() => {
              ;(v.UA_Ary = JSON.parse(JSON.stringify(v.ACCESS))), (v.loading = !1)
            })
        },
        J = function (e) {
          v.LOGON = y(v.USER, e)
        },
        j = function () {
          v.wh = window.innerHeight + 'px'
        }
      return (
        i(() => {
          const e = a.getCookie('User.UserCode')
          e && (v.form.USER_CODE = e),
            window.addEventListener('resize', function () {
              j()
            }),
            w(function () {
              j()
            })
        }),
        (e, l) => {
          const t = r('el-image'),
            o = r('el-carousel-item'),
            i = r('el-carousel'),
            a = r('el-input'),
            O = r('el-button'),
            h = r('el-checkbox')
          return (
            n(),
            s('div', D, [
              d(
                i,
                {
                  height: v.wh,
                  autoplay: !0,
                  interval: 8e3,
                  arrow: 'never',
                  loop: !0,
                  'indicator-position': 1 == v.bgAry.length ? 'none' : '',
                  'initial-index': v.initialIndex
                },
                {
                  default: p(() => [
                    (n(!0),
                    s(
                      u,
                      null,
                      c(
                        v.bgAry,
                        (e, l) => (
                          n(),
                          f(
                            o,
                            { key: l },
                            {
                              default: p(() => [
                                d(t, { style: { width: '100%', height: '100%' }, src: e.url, fit: e.fit }, null, 8, [
                                  'src',
                                  'fit'
                                ])
                              ]),
                              _: 2
                            },
                            1024
                          )
                        )
                      ),
                      128
                    ))
                  ]),
                  _: 1
                },
                8,
                ['height', 'indicator-position', 'initial-index']
              ),
              m('div', P, [
                m('div', b, [
                  m('div', R, [
                    d(t, { style: { width: '48px', height: '48px' }, src: v.logo.url, fit: v.logo.fit }, null, 8, ['src', 'fit'])
                  ]),
                  m('div', T, [m('span', L, _(v.app_name), 1), m('span', G, _(v.app_name_sub), 1)])
                ]),
                m('div', k, [
                  m('div', I, [
                    V,
                    d(
                      a,
                      {
                        style: { 'margin-top': '20px' },
                        type: 'text',
                        size: 'default',
                        modelValue: v.form.USER_CODE,
                        'onUpdate:modelValue': l[0] || (l[0] = (e) => (v.form.USER_CODE = e)),
                        placeholder: '账号',
                        onKeyup: A(W, ['enter']),
                        readonly: '',
                        onfocus: "this.removeAttribute('readonly');",
                        onblur: "this.setAttribute('readonly',true);"
                      },
                      {
                        prefix: p(() => [d(E(g), { value: 'el#Avatar', size: '14px', color: E(N).color }, null, 8, ['color'])]),
                        _: 1
                      },
                      8,
                      ['modelValue']
                    ),
                    d(
                      a,
                      {
                        style: { 'margin-top': '20px' },
                        type: 'password',
                        size: 'default',
                        modelValue: v.form.USER_PWD,
                        'onUpdate:modelValue': l[1] || (l[1] = (e) => (v.form.USER_PWD = e)),
                        clearable: '',
                        placeholder: '密码',
                        autocomplete: 'new-password',
                        'show-password': '',
                        onKeyup: A(W, ['enter']),
                        readonly: '',
                        onfocus: "this.removeAttribute('readonly');",
                        onblur: "this.setAttribute('readonly',true);"
                      },
                      {
                        prefix: p(() => [d(E(g), { value: 'el#Lock', size: '14px', color: E(N).color }, null, 8, ['color'])]),
                        _: 1
                      },
                      8,
                      ['modelValue']
                    ),
                    d(
                      E(x),
                      {
                        modelValue: v.form.UA_ID,
                        'onUpdate:modelValue': l[2] || (l[2] = (e) => (v.form.UA_ID = e)),
                        inputText: v.filterText,
                        'onUpdate:inputText': l[3] || (l[3] = (e) => (v.filterText = e)),
                        'text-field': 'DEP_NAME',
                        'value-field': 'UA_ID',
                        placeholder: '科室-角色',
                        'input-size': 'default',
                        'grid-data': v.UA_Ary,
                        'grid-height': '250',
                        'grid-width': '400',
                        loading: v.loading,
                        'grid-column': [
                          { field: 'DEP_NAME', title: '科室', width: '150' },
                          { field: 'ROLE_NAME', title: '角色', width: '100' },
                          { field: 'ORG_NAME', title: '组织' }
                        ],
                        pagination: '',
                        'request-event': ['change', 'enter'],
                        'data-filter': F,
                        'row-dblclick': J,
                        style: { 'margin-top': '20px' }
                      },
                      {
                        prefix: p(() => [d(E(g), { value: 'el#Menu', size: '14px', color: E(N).color }, null, 8, ['color'])]),
                        _: 1
                      },
                      8,
                      ['modelValue', 'inputText', 'grid-data', 'loading']
                    ),
                    m('div', z, [
                      d(
                        O,
                        { size: 'default', type: 'primary', style: { width: '100%' }, onClick: B, loading: v.loading },
                        { default: p(() => [U('登录')]), _: 1 },
                        8,
                        ['loading']
                      )
                    ]),
                    K,
                    m('div', M, [
                      d(
                        h,
                        {
                          modelValue: v.cookieUser,
                          'onUpdate:modelValue': l[4] || (l[4] = (e) => (v.cookieUser = e)),
                          class: 'remember'
                        },
                        { default: p(() => [U('记住用户')]), _: 1 },
                        8,
                        ['modelValue']
                      )
                    ])
                  ])
                ])
              ])
            ])
          )
        }
      )
    }
  },
  B = e(W, [['__scopeId', 'data-v-37d00596']])
export { B as default }
