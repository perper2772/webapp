import {
  _ as e,
  u as l,
  E as i,
  r as a,
  G as n,
  H as t,
  o,
  n as r,
  I as p,
  f as s,
  c as d,
  d as u,
  e as c,
  g as f,
  l as _,
  J as m,
  K as E,
  L as V,
  j as v,
  p as h,
  i as w,
  k as I,
  m as x,
  M as W,
  y,
  N as b,
  O as P,
  P as z,
  Q as g
} from './index-7S2ZxSm-.js'
import C from './view-config-KO1I3IWK.js'
const k = { class: 'content flex-column', style: { width: '100%', height: '100%' } },
  N = { class: 'dialog-footer' },
  A = '400px',
  T = e(
    {
      __name: 'view-designer',
      props: {
        modelValue: {
          type: Object,
          default: function () {
            return { VIEW_ID: '', VIEW_CODE: '', VIEW_NAME: '', VIEW_STATE: '', VIEW_DESC: '', VIEW_UNIT: [], VIEW_PANEL: [] }
          }
        }
      },
      emits: ['save'],
      setup(e, { emit: T }) {
        const { theme: D } = l(),
          { $EventBus: L } = i(),
          S = e,
          U = a({
            sideMin: '0px',
            sideMax: A,
            sideWidth: '400px',
            zIndex: 9,
            renderType: 'D',
            formType: '',
            panelVisible: !1,
            panel: {},
            parentPanel: null,
            definePanel: {
              id: '',
              label: '',
              layout: 'singlepanel',
              pi: '',
              i: '',
              x: '0',
              y: '0',
              w: '400px',
              h: '200px',
              seqno: '',
              banner: '',
              modId: '',
              modName: '',
              modPath: '',
              appCode: '',
              showLabel: '',
              labelIcon: '',
              children: []
            },
            view: { VIEW_ID: '', VIEW_CODE: '', VIEW_NAME: '', VIEW_STATE: '', VIEW_DESC: '', VIEW_UNIT: [], VIEW_PANEL: [] }
          }),
          M = n(null),
          O = n(null)
        t('view', U.view)
        const J = T,
          R = (e) => {
            U.sideWidth = e.width
          },
          j = function () {
            U.sideWidth === A ? (U.sideWidth = '0px') : (U.sideWidth = A)
          },
          F = function (e) {
            return (U.panel = e), M.value.setCurrentRow(e), event.preventDefault(), event.stopPropagation(), !1
          },
          q = function (e) {
            return G(e), event.preventDefault(), event.stopPropagation(), !1
          }
        L.on('panelClick', F), L.on('panelDoubleClick', q)
        const B = function (e) {
            ;(U.formType = 'add'),
              (U.panelVisible = !0),
              e
                ? ((U.parentPanel = e),
                  (U.panel = JSON.parse(JSON.stringify(U.definePanel))),
                  (U.panel.i = 'v_panel_' + y.guid(16)),
                  (U.panel.pi = e.i))
                : ((U.parentPanel = null),
                  (U.panel = JSON.parse(JSON.stringify(U.definePanel))),
                  (U.panel.i = 'v_panel_' + y.guid(16)))
          },
          G = function (e) {
            return (
              (U.formType = 'edit'),
              (U.parentPanel = b(U.view.VIEW_PANEL, e.i)),
              (U.panel = e),
              (U.panelVisible = !0),
              event.preventDefault(),
              event.stopPropagation(),
              !1
            )
          },
          H = function () {
            if (O.value.onSubmit()) {
              if ('add' == U.formType)
                U.parentPanel
                  ? (U.parentPanel.children || (U.parentPanel.children = []), U.parentPanel.children.push(U.panel))
                  : U.view.VIEW_PANEL.push(U.panel)
              else if (U.parentPanel) {
                const e = P(U.parentPanel.children, U.panel.i, 'i')
                U.parentPanel.children.splice(e, 1, U.panel)
              } else {
                const e = P(U.view.VIEW_PANEL, U.panel.i, 'i')
                U.view.VIEW_PANEL.splice(e, 1, U.panel)
              }
              r(function () {
                K(U.panel), (U.panelVisible = !1), (U.parentPanel = null)
              })
            }
          },
          K = function (e) {
            return M.value.setCurrentRow(e), L.emit('panelSelect', e), event.preventDefault(), event.stopPropagation(), !1
          },
          Q = function (e) {},
          Y = function () {
            !(function (e) {
              for (var l in U.view) 'VIEW_UNIT' != l && 'VIEW_PANEL' != l && e[l] && (U.view[l] = e[l])
              U.view.VIEW_PANEL = g(e)
            })(S.modelValue)
          }
        return (
          o(() => {
            r(function () {
              Y()
            })
          }),
          p(() => {
            L.off('panelClick', F), L.off('panelDoubleClick', q)
          }),
          (e, l) => {
            const i = s('el-button'),
              a = s('edit'),
              n = s('el-icon'),
              t = s('el-input'),
              o = s('el-form-item'),
              r = s('el-switch'),
              p = s('el-form'),
              P = s('el-scrollbar'),
              g = s('el-table-column'),
              A = s('el-table'),
              T = s('el-dialog')
            return (
              d(),
              u('div', k, [
                c(
                  _(E),
                  {
                    style: { height: '100%', width: '100%' },
                    'splitter-color': _(D)['border-color'],
                    'active-color': _(D)['background-color']
                  },
                  {
                    default: f(() => [
                      c(
                        _(m),
                        { onUpdate: R, size: U.sideWidth, 'min-size': U.sideMin, 'max-size': U.sideMax },
                        {
                          default: f(() => [
                            c(
                              _(E),
                              {
                                horizontal: '',
                                'splitter-size': '0px',
                                'splitter-color': _(D)['border-color'],
                                'active-color': _(D)['background-color']
                              },
                              {
                                default: f(() => [
                                  c(
                                    _(m),
                                    { size: '30px', 'min-size': '30px', 'max-size': '30px' },
                                    {
                                      default: f(() => [
                                        c(
                                          _(V),
                                          { text: '基础设置', size: '12', style: { height: '30px' } },
                                          {
                                            left: f(() => [
                                              c(
                                                i,
                                                {
                                                  onClick: l[0] || (l[0] = (e) => j()),
                                                  link: '',
                                                  style: v({ color: _(D).color }),
                                                  icon: 'Fold',
                                                  size: 'small'
                                                },
                                                null,
                                                8,
                                                ['style']
                                              )
                                            ]),
                                            _: 1
                                          }
                                        )
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  c(
                                    _(m),
                                    { size: '200px', 'min-size': '200px', 'max-size': '200px' },
                                    {
                                      default: f(() => [
                                        c(
                                          P,
                                          { style: { width: '100%', height: '100%', padding: '2px' } },
                                          {
                                            default: f(() => [
                                              c(
                                                p,
                                                { model: U.view, 'label-width': '80px', onsubmit: 'return false;' },
                                                {
                                                  default: f(() => [
                                                    c(
                                                      o,
                                                      { label: '视图编码', prop: 'VIEW_CODE' },
                                                      {
                                                        default: f(() => [
                                                          c(
                                                            t,
                                                            {
                                                              disabled: '',
                                                              modelValue: U.view.VIEW_CODE,
                                                              'onUpdate:modelValue':
                                                                l[1] || (l[1] = (e) => (U.view.VIEW_CODE = e))
                                                            },
                                                            {
                                                              suffix: f(() => [
                                                                c(
                                                                  n,
                                                                  { class: 'el-input__icon' },
                                                                  { default: f(() => [c(a)]), _: 1 }
                                                                )
                                                              ]),
                                                              _: 1
                                                            },
                                                            8,
                                                            ['modelValue']
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    ),
                                                    c(
                                                      o,
                                                      { label: '视图名称', prop: 'VIEW_NAME' },
                                                      {
                                                        default: f(() => [
                                                          c(
                                                            t,
                                                            {
                                                              modelValue: U.view.VIEW_NAME,
                                                              'onUpdate:modelValue':
                                                                l[2] || (l[2] = (e) => (U.view.VIEW_NAME = e))
                                                            },
                                                            {
                                                              suffix: f(() => [
                                                                c(
                                                                  n,
                                                                  { class: 'el-input__icon' },
                                                                  { default: f(() => [c(a)]), _: 1 }
                                                                )
                                                              ]),
                                                              _: 1
                                                            },
                                                            8,
                                                            ['modelValue']
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    ),
                                                    c(
                                                      o,
                                                      { label: '视图说明', prop: 'VIEW_DESC' },
                                                      {
                                                        default: f(() => [
                                                          c(
                                                            t,
                                                            {
                                                              type: 'textarea',
                                                              autosize: { minRows: 2, maxRows: 2 },
                                                              modelValue: U.view.VIEW_DESC,
                                                              'onUpdate:modelValue':
                                                                l[3] || (l[3] = (e) => (U.view.VIEW_DESC = e))
                                                            },
                                                            null,
                                                            8,
                                                            ['modelValue']
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    ),
                                                    c(
                                                      o,
                                                      { label: '生效状态', prop: 'VIEW_STATE' },
                                                      {
                                                        default: f(() => [
                                                          c(
                                                            r,
                                                            {
                                                              'active-color': '#13ce66',
                                                              'inactive-color': '#ff4949',
                                                              'active-value': 'Y',
                                                              'inactive-value': 'N',
                                                              modelValue: U.view.VIEW_STATE,
                                                              'onUpdate:modelValue':
                                                                l[4] || (l[4] = (e) => (U.view.VIEW_STATE = e))
                                                            },
                                                            null,
                                                            8,
                                                            ['modelValue']
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    )
                                                  ]),
                                                  _: 1
                                                },
                                                8,
                                                ['model']
                                              )
                                            ]),
                                            _: 1
                                          }
                                        )
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  c(
                                    _(m),
                                    { size: '30px', 'min-size': '30px', 'max-size': '30px' },
                                    {
                                      default: f(() => [
                                        c(
                                          _(V),
                                          { text: '面板列表', size: '12', style: { height: '30px' }, icon: 'el#Tickets' },
                                          {
                                            right: f(() => [
                                              c(
                                                i,
                                                {
                                                  onClick: l[5] || (l[5] = (e) => B(null)),
                                                  link: '',
                                                  type: 'primary',
                                                  icon: 'CirclePlus',
                                                  size: 'small'
                                                },
                                                { default: f(() => [h('添加')]), _: 1 }
                                              )
                                            ]),
                                            _: 1
                                          }
                                        )
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  c(_(m), null, {
                                    default: f(() => [
                                      c(
                                        A,
                                        {
                                          data: U.view.VIEW_PANEL,
                                          'row-key': 'i',
                                          border: !0,
                                          'default-expand-all': '',
                                          'highlight-current-row': '',
                                          onRowClick: K,
                                          onCurrentChange: Q,
                                          'tree-props': { children: 'children' },
                                          ref_key: 'panelTable',
                                          ref: M,
                                          style: { width: '100%', height: '100%' }
                                        },
                                        {
                                          default: f(() => [
                                            c(g, { prop: 'i', label: '编码', width: '150', 'show-overflow-tooltip': '' }),
                                            c(g, { prop: 'label', label: '名称', 'show-overflow-tooltip': '' }),
                                            c(
                                              g,
                                              { label: '操作', fixed: 'right', width: '100' },
                                              {
                                                default: f((e) => [
                                                  c(
                                                    i,
                                                    {
                                                      onClick: (l) => {
                                                        return (
                                                          (i = e.row),
                                                          void y
                                                            .confirm('确定删除')
                                                            .then(() => {
                                                              const e = b(U.view.VIEW_PANEL, i.i)
                                                              e
                                                                ? (e.children = e.children.filter((e) => e.i !== i.i))
                                                                : (U.view.VIEW_PANEL = U.view.VIEW_PANEL.filter(
                                                                    (e) => e.i !== i.i
                                                                  ))
                                                            })
                                                            .catch((e) => {
                                                              console.log('取消')
                                                            })
                                                        )
                                                        var i
                                                      },
                                                      link: '',
                                                      type: 'danger',
                                                      icon: 'delete',
                                                      size: 'small'
                                                    },
                                                    null,
                                                    8,
                                                    ['onClick']
                                                  ),
                                                  c(
                                                    i,
                                                    {
                                                      onClick: (l) => G(e.row),
                                                      link: '',
                                                      type: 'primary',
                                                      icon: 'edit',
                                                      size: 'small'
                                                    },
                                                    null,
                                                    8,
                                                    ['onClick']
                                                  ),
                                                  'singlepanel' != e.row.layout
                                                    ? (d(),
                                                      w(
                                                        i,
                                                        {
                                                          key: 0,
                                                          onClick: (l) => B(e.row),
                                                          link: '',
                                                          type: 'primary',
                                                          icon: 'CirclePlus',
                                                          size: 'small'
                                                        },
                                                        null,
                                                        8,
                                                        ['onClick']
                                                      ))
                                                    : I('', !0)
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
                                      U.panel && U.panelVisible
                                        ? (d(),
                                          w(
                                            T,
                                            {
                                              key: 0,
                                              modelValue: U.panelVisible,
                                              'onUpdate:modelValue': l[8] || (l[8] = (e) => (U.panelVisible = e)),
                                              title: '面板设置',
                                              width: '40%'
                                            },
                                            {
                                              footer: f(() => [
                                                x('div', N, [
                                                  c(
                                                    i,
                                                    { onClick: l[7] || (l[7] = (e) => (U.panelVisible = !1)) },
                                                    { default: f(() => [h('取消')]), _: 1 }
                                                  ),
                                                  c(i, { type: 'primary', onClick: H }, { default: f(() => [h('保存')]), _: 1 })
                                                ])
                                              ]),
                                              default: f(() => [
                                                c(
                                                  C,
                                                  {
                                                    ref_key: 'config',
                                                    ref: O,
                                                    modelValue: U.panel,
                                                    'onUpdate:modelValue': l[6] || (l[6] = (e) => (U.panel = e)),
                                                    'parent-panel': U.parentPanel,
                                                    'form-type': U.formType
                                                  },
                                                  null,
                                                  8,
                                                  ['modelValue', 'parent-panel', 'form-type']
                                                )
                                              ]),
                                              _: 1
                                            },
                                            8,
                                            ['modelValue']
                                          ))
                                        : I('', !0)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              },
                              8,
                              ['splitter-color', 'active-color']
                            )
                          ]),
                          _: 1
                        },
                        8,
                        ['size', 'min-size', 'max-size']
                      ),
                      c(_(m), null, {
                        default: f(() => [
                          c(
                            _(E),
                            {
                              horizontal: '',
                              'splitter-size': '0px',
                              'splitter-color': _(D)['border-color'],
                              'active-color': _(D)['background-color']
                            },
                            {
                              default: f(() => [
                                c(
                                  _(m),
                                  { size: '30px', 'min-size': '30px', 'max-size': '30px' },
                                  {
                                    default: f(() => [
                                      c(
                                        _(V),
                                        { text: '视图设计', size: '12', style: { height: '30px' } },
                                        {
                                          left: f(() => [
                                            c(
                                              i,
                                              {
                                                onClick: l[9] || (l[9] = (e) => j()),
                                                link: '',
                                                style: v({ color: _(D).color }),
                                                icon: U.sideWidth === U.sideMax ? 'Fold' : 'Expand',
                                                size: 'small'
                                              },
                                              null,
                                              8,
                                              ['style', 'icon']
                                            )
                                          ]),
                                          right: f(() => [
                                            c(
                                              i,
                                              {
                                                onClick:
                                                  l[10] ||
                                                  (l[10] = (e) =>
                                                    (function () {
                                                      let e = {}
                                                      for (var l in U.view)
                                                        'VIEW_UNIT' != l && 'VIEW_PANEL' != l && (e[l] = U.view[l])
                                                      ;(e.VIEW_UNIT = z(U.view)), J('save', e)
                                                    })()),
                                                type: 'primary',
                                                icon: 'UploadFilled',
                                                size: 'small'
                                              },
                                              { default: f(() => [h('保存')]), _: 1 }
                                            )
                                          ]),
                                          _: 1
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                c(_(m), null, {
                                  default: f(() => [
                                    c(
                                      W,
                                      {
                                        modelValue: U.view.VIEW_PANEL,
                                        'onUpdate:modelValue': l[11] || (l[11] = (e) => (U.view.VIEW_PANEL = e)),
                                        'z-index': U.zIndex,
                                        'render-type': U.renderType
                                      },
                                      null,
                                      8,
                                      ['modelValue', 'z-index', 'render-type']
                                    )
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            },
                            8,
                            ['splitter-color', 'active-color']
                          )
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  },
                  8,
                  ['splitter-color', 'active-color']
                )
              ])
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-f62b416b']]
  )
export { T as default }
