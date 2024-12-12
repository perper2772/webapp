import {
  _ as e,
  r as t,
  o,
  f as a,
  c as i,
  d as l,
  m as n,
  e as s,
  D as r,
  g as d,
  p as c,
  j as m,
  t as u,
  i as p,
  l as g,
  V,
  k as _,
  q as h,
  y as I,
  n as E,
  z as w,
  A as f
} from './index-7S2ZxSm-.js'
import W from './view-designer-SjX2yVb0.js'
import './view-config-KO1I3IWK.js'
const y = { class: 'content flex-column', style: { height: '100%', width: '100%' } },
  v = { style: { padding: '2px' } },
  b = { class: 'v-table-toolbar border-bottom' },
  C = { class: 'flex-column', style: { padding: '2px', height: 'calc(100% - 36px)' } },
  A = ((e) => (w('data-v-21c99b05'), (e = e()), f(), e))(() => n('div', null, '视图配置', -1)),
  x = { class: 'flex-column', style: { width: '100%', height: '100%' } },
  S = e(
    {
      __name: 'view-manager',
      setup(e) {
        const w = t({
            wheight: '400px',
            wwidth: '400px',
            Total: 0,
            start: 0,
            PageSize: 20,
            CurPage: 1,
            formInline: { keyword: '' },
            VIEW_ID: '',
            V_Selection: [],
            VIEW_Ary: [],
            VIEW_FormVisible: !1,
            VIEW_Form: { VIEW_ID: '', VIEW_CODE: '', VIEW_NAME: '', VIEW_STATE: '', VIEW_DESC: '', VIEW_UNIT: [] }
          }),
          f = function (e) {
            w.V_Selection = e
          },
          S = function (e, t, o) {
            w.VIEW_ID = e.VIEW_ID
          },
          k = function () {
            const e = APP_GLOBAL.API.BASE['app-view-query'],
              t = { keyword: w.formInline.keyword, start: w.start, limit: w.PageSize }
            h.request('post', e, t).then((e) => {
              ;(w.VIEW_Ary = e.root), (w.Total = e.total)
            })
          },
          P = function (e) {
            ;(w.start = 0), (w.PageSize = e), k()
          },
          F = function (e) {
            ;(w.CurPage = e), (w.start = (w.CurPage - 1) * w.PageSize), k()
          },
          z = function (e) {
            for (var t in w.VIEW_Form) w.VIEW_Form[t] = ''
            ;(w.VIEW_Form.VIEW_CODE = 'v_' + I.guid(16)), (w.VIEW_Form.VIEW_UNIT = []), (w.VIEW_FormVisible = !0)
          },
          D = function (e) {
            const t = APP_GLOBAL.API.BASE['app-view-save'],
              o = { data: JSON.stringify([e]) }
            h.request('post', t, o)
              .then((e) => {
                1 == e.success ? (I.message(e.message, 'success'), (w.VIEW_FormVisible = !1), k()) : I.message(e.message, 'error')
              })
              .catch((e) => {
                console.log(e), I.message('网络异常', 'error')
              })
          },
          T = function () {
            ;(w.wheight = 0.95 * window.innerHeight + 'px'), (w.wwidth = 0.95 * window.innerWidth + 'px')
          }
        return (
          o(() => {
            E(function () {
              window.addEventListener('resize', function () {
                T()
              }),
                T(),
                k()
            })
          }),
          (e, t) => {
            const o = a('el-input'),
              E = a('el-button'),
              T = a('el-table-column'),
              O = a('el-table'),
              L = a('el-pagination')
            return (
              i(),
              l('div', y, [
                n('div', v, [
                  n('div', b, [
                    s(
                      o,
                      {
                        modelValue: w.formInline.keyword,
                        'onUpdate:modelValue': t[0] || (t[0] = (e) => (w.formInline.keyword = e)),
                        style: { width: '200px' },
                        size: 'small',
                        placeholder: '关键字',
                        onKeyup: r(k, ['enter'])
                      },
                      null,
                      8,
                      ['modelValue']
                    ),
                    s(
                      E,
                      { type: 'primary', size: 'small', style: { 'margin-left': '4px' }, onClick: k },
                      { default: d(() => [c('查询')]), _: 1 }
                    ),
                    s(
                      E,
                      { type: 'primary', size: 'small', style: { 'margin-left': '4px' }, onClick: z },
                      { default: d(() => [c('新增')]), _: 1 }
                    )
                  ])
                ]),
                n('div', C, [
                  s(
                    O,
                    {
                      data: w.VIEW_Ary,
                      'row-key': 'VIEW_ID',
                      height: '100%',
                      border: '',
                      'default-expand-all': '',
                      onSelectionChange: f,
                      'highlight-current-row': '',
                      onRowClick: S
                    },
                    {
                      default: d(() => [
                        s(T, { type: 'index', width: '45' }),
                        s(T, { prop: 'VIEW_CODE', label: '编码', width: '220', 'show-overflow-tooltip': '' }),
                        s(
                          T,
                          { prop: 'VIEW_NAME', label: '名称', width: '300', 'show-overflow-tooltip': '' },
                          {
                            default: d((e) => [
                              n(
                                'span',
                                { style: m({ color: 'Y' === e.row.VIEW_STATE ? '#000' : '#F56C6C' }) },
                                u(e.row.VIEW_NAME),
                                5
                              )
                            ]),
                            _: 1
                          }
                        ),
                        s(T, { prop: 'VIEW_DESC', label: '说明', 'show-overflow-tooltip': '' }),
                        s(
                          T,
                          { label: '操作', fixed: 'right', width: '120' },
                          {
                            default: d((e) => [
                              s(
                                E,
                                {
                                  onClick: (t) => {
                                    return (
                                      (o = e.row),
                                      void I.confirm('确定删除')
                                        .then(() => {
                                          let e = [o]
                                          const t = APP_GLOBAL.API.BASE['app-view-delete'],
                                            a = { data: JSON.stringify(e) }
                                          h.request('post', t, a)
                                            .then((e) => {
                                              1 == e.success
                                                ? (I.message(e.message, 'success'), k())
                                                : I.message(e.message, 'error')
                                            })
                                            .catch((e) => {
                                              console.log(e), I.message('网络异常', 'error')
                                            })
                                        })
                                        .catch((e) => {
                                          console.log('取消')
                                        })
                                    )
                                    var o
                                  },
                                  link: '',
                                  type: 'danger',
                                  icon: 'delete'
                                },
                                null,
                                8,
                                ['onClick']
                              ),
                              s(
                                E,
                                {
                                  onClick: (t) =>
                                    (function (e) {
                                      for (var t in w.VIEW_Form) w.VIEW_Form[t] = e[t]
                                      w.VIEW_FormVisible = !0
                                    })(e.row),
                                  link: '',
                                  type: 'primary',
                                  icon: 'edit'
                                },
                                null,
                                8,
                                ['onClick']
                              )
                            ]),
                            _: 1
                          }
                        )
                      ]),
                      _: 1
                    },
                    8,
                    ['data']
                  ),
                  s(
                    L,
                    {
                      small: '',
                      background: '',
                      onSizeChange: P,
                      onCurrentChange: F,
                      'current-page': w.CurPage,
                      'page-sizes': [10, 20, 50, 100],
                      'page-size': w.PageSize,
                      layout: 'total, sizes, prev, pager, next',
                      total: w.Total
                    },
                    null,
                    8,
                    ['current-page', 'page-size', 'total']
                  )
                ]),
                w.VIEW_FormVisible
                  ? (i(),
                    p(
                      g(V),
                      {
                        key: 0,
                        modelValue: w.VIEW_FormVisible,
                        'onUpdate:modelValue': t[2] || (t[2] = (e) => (w.VIEW_FormVisible = e)),
                        modal: '',
                        'init-height': w.wheight,
                        'init-width': w.wwidth,
                        maxable: '',
                        miniable: ''
                      },
                      {
                        head: d(() => [A]),
                        default: d(() => [
                          n('div', x, [
                            s(
                              W,
                              {
                                modelValue: w.VIEW_Form,
                                'onUpdate:modelValue': t[1] || (t[1] = (e) => (w.VIEW_Form = e)),
                                onSave: D
                              },
                              null,
                              8,
                              ['modelValue']
                            )
                          ])
                        ]),
                        _: 1
                      },
                      8,
                      ['modelValue', 'init-height', 'init-width']
                    ))
                  : _('', !0)
              ])
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-21c99b05']]
  )
export { S as default }
