import {
  _ as e,
  u as l,
  r as t,
  Y as a,
  G as i,
  o,
  n,
  f as s,
  c as d,
  d as r,
  m as c,
  e as u,
  g as p,
  l as h,
  L as f,
  p as g,
  D as m,
  i as w,
  v as y,
  x as b,
  F as v,
  h as _,
  ac as S,
  ad as x,
  t as V,
  k as A,
  ae as k,
  af as C,
  V as I,
  q as B,
  y as F,
  z as P,
  A as L
} from './index-7S2ZxSm-.js'
import { l as z } from './vue-draggable-plus-D3tdWQDy.js'
const U = { class: 'content flex-column', style: { height: '100%', width: '100%' } },
  O = { style: { padding: '2px' } },
  N = { class: 'v-table-toolbar border-bottom flex-row', style: { 'justify-content': 'space-between' } },
  j = { class: 'flex-column', style: { padding: '2px', height: 'calc(100% - 108px)', width: '100%' } },
  E = { class: 'bundle-icon' },
  R = { class: 'bundle-name' },
  T = { style: { 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis' } },
  D = { class: 'flex-column', style: { width: '100%', overflow: 'hidden' } },
  G = { style: { 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis' } },
  q = { style: { 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis' } },
  K = { style: { 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis' } },
  M = { style: { 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis' } },
  Y = { style: { 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis' } },
  H = { class: 'flex-row', style: { width: '100%', height: '100%', 'justify-content': 'flex-end', 'align-items': 'center' } },
  J = { class: 'pagination-bar border-top' },
  Q = ((e) => (P('data-v-5639ee8c'), (e = e()), L(), e))(() => c('div', null, '组件上传', -1)),
  W = { class: 'flex-column', style: { width: '100%', height: '100%' } },
  X = {
    class: 'flex-row border-bottom',
    style: { 'justify-content': 'center', 'align-items': 'center', height: '40px', padding: '5px' }
  },
  Z = e(
    {
      __name: 'bundleMgr',
      setup(e) {
        l()
        const P = t({
            File_FormVisible: !1,
            wheight1: '300px',
            wwidth1: '600px',
            fileImage: '/image/file/java2.png',
            viewType: 'card',
            disabled: !1,
            total: 0,
            pageSize: 10,
            curPage: 1,
            formInline: { type: 'install', keyword: '' },
            File_Selection: [],
            Original: [],
            Bundle_Ary: [],
            headers: { 'Access-Control-Allow-Origin': '*', Authorization: a.GET_TOKEN() },
            uploadPath: APP_GLOBAL.API.BASIS['bundle-install-upload'],
            fileList: [],
            curItem: null
          }),
          L = i(null),
          Z = function (e) {
            P.File_Selection = e
          },
          $ = function (e) {
            P.curItem = e
          },
          ee = function () {
            const e = APP_GLOBAL.API.BASIS['bundle-install-files'],
              l = { type: P.formInline.type, keyword: P.formInline.keyword }
            B.request('post', e, l)
              .then((e) => {
                console.log(e), (P.Original = e), de()
              })
              .catch((e) => {
                console.log(e), F.message('网络异常', 'error')
              })
          },
          le = function (e) {
            ee()
          },
          te = function (e) {
            ;(P.File_FormVisible = !0), (P.fileList = [])
          },
          ae = () => {
            L.value && L.value.submit()
          },
          ie = (e, l, t) => {
            F.message(e.message, 'success'), ee()
          },
          oe = function (e) {
            F.confirm('确定卸载?')
              .then(() => {
                const l = APP_GLOBAL.API.BASIS['bundle-install-remove'],
                  t = { path: e.filePath }
                B.request('post', l, t)
                  .then((e) => {
                    1 == e.success ? (F.message(e.message, 'success'), ee()) : F.message(e.message, 'error')
                  })
                  .catch((e) => {
                    console.log(e), F.message('网络异常', 'error')
                  })
              })
              .catch((e) => {
                console.log('取消')
              })
          },
          ne = function (e) {
            ;(P.pageSize = e), de()
          },
          se = function (e) {
            ;(P.curPage = e), de()
          },
          de = () => {
            var e, l, t, a
            P.Original.length > 0
              ? ((P.Bundle_Ary =
                  ((e = P.curPage),
                  (l = P.pageSize),
                  (t = P.Original),
                  (a = (e - 1) * l) + l >= t.length ? t.slice(a, t.length) : t.slice(a, a + l))),
                (P.total = P.Original.length))
              : ((P.Bundle_Ary = []), (P.total = 0))
          }
        return (
          o(() => {
            n(function () {})
          }),
          (e, l) => {
            const t = s('el-radio'),
              a = s('el-radio-group'),
              i = s('el-input'),
              o = s('el-button'),
              n = s('el-table-column'),
              B = s('el-table'),
              F = s('el-avatar'),
              de = s('el-tooltip'),
              re = s('el-scrollbar'),
              ce = s('el-pagination'),
              ue = s('el-upload')
            return (
              d(),
              r('div', U, [
                c('div', O, [
                  u(
                    h(f),
                    { text: '组件列表', size: '12', icon: 'el#Menu', style: { height: '32px' } },
                    { right: p(() => []), _: 1 }
                  ),
                  c('div', N, [
                    c('div', null, [
                      u(
                        a,
                        {
                          modelValue: P.formInline.type,
                          'onUpdate:modelValue': l[0] || (l[0] = (e) => (P.formInline.type = e)),
                          onChange: le
                        },
                        {
                          default: p(() => [
                            u(t, { value: 'install' }, { default: p(() => [g('服务组件')]), _: 1 }),
                            u(t, { value: 'internal' }, { default: p(() => [g('系统组件')]), _: 1 })
                          ]),
                          _: 1
                        },
                        8,
                        ['modelValue']
                      ),
                      u(
                        i,
                        {
                          modelValue: P.formInline.keyword,
                          'onUpdate:modelValue': l[1] || (l[1] = (e) => (P.formInline.keyword = e)),
                          style: { width: '200px' },
                          placeholder: '关键字',
                          onKeyup: m(ee, ['enter'])
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                      u(
                        o,
                        { type: 'primary', style: { 'margin-left': '4px' }, onClick: ee, icon: 'Search' },
                        { default: p(() => [g('查询')]), _: 1 }
                      ),
                      u(
                        o,
                        { type: 'primary', style: { 'margin-left': '4px' }, onClick: te, icon: 'UploadFilled' },
                        { default: p(() => [g('上传')]), _: 1 }
                      )
                    ]),
                    c('div', null, [
                      u(
                        a,
                        { modelValue: P.viewType, 'onUpdate:modelValue': l[2] || (l[2] = (e) => (P.viewType = e)), onChange: le },
                        {
                          default: p(() => [
                            u(t, { value: 'grid' }, { default: p(() => [g('表格')]), _: 1 }),
                            u(t, { value: 'card' }, { default: p(() => [g('卡片')]), _: 1 })
                          ]),
                          _: 1
                        },
                        8,
                        ['modelValue']
                      )
                    ])
                  ])
                ]),
                c('div', j, [
                  'grid' == P.viewType
                    ? (d(),
                      w(
                        B,
                        {
                          key: 0,
                          data: P.Bundle_Ary,
                          height: '100%',
                          border: '',
                          onSelectionChange: Z,
                          'highlight-current-row': '',
                          onRowClick: $
                        },
                        {
                          default: p(() => [
                            u(n, { type: 'index', width: '45', label: '序号' }),
                            u(n, { prop: 'SymbolicName', label: '名称', width: '200', 'show-overflow-tooltip': '' }),
                            u(n, { prop: 'Version', label: '版本', width: '100', 'show-overflow-tooltip': '' }),
                            u(n, { prop: 'Category', label: '分类', width: '100', 'show-overflow-tooltip': '' }),
                            u(n, { prop: 'Vendor', label: '发行者', width: '100', 'show-overflow-tooltip': '' }),
                            u(n, { prop: 'State', label: '状态', width: '80', 'show-overflow-tooltip': '' }),
                            u(n, { prop: 'fileName', label: '文件', 'show-overflow-tooltip': '' }),
                            u(
                              n,
                              { label: '操作', fixed: 'right', width: '80' },
                              {
                                default: p((e) => [
                                  y(
                                    u(
                                      o,
                                      { onClick: (l) => oe(e.row), plain: '', style: { color: 'red' }, icon: 'SwitchButton' },
                                      { default: p(() => [g('卸载')]), _: 2 },
                                      1032,
                                      ['onClick']
                                    ),
                                    [[b, 'install' === P.formInline.type]]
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
                      ))
                    : (d(),
                      w(
                        re,
                        { key: 1, style: { width: '100%', height: '100%' } },
                        {
                          default: p(() => [
                            u(
                              h(z),
                              {
                                modelValue: P.Bundle_Ary,
                                'onUpdate:modelValue': l[3] || (l[3] = (e) => (P.Bundle_Ary = e)),
                                disabled: P.disabled,
                                animation: 150,
                                ghostClass: 'ghost',
                                class: 'bundle-list'
                              },
                              {
                                default: p(() => [
                                  (d(!0),
                                  r(
                                    v,
                                    null,
                                    _(
                                      P.Bundle_Ary,
                                      (e) => (
                                        d(),
                                        w(
                                          h(S),
                                          {
                                            onClick: (l) => $(e),
                                            key: e.BUNDLE_CODE,
                                            id: e.BUNDLE_CODE,
                                            width: '250px',
                                            height: '215px',
                                            class: x({
                                              'bundle-card': !0,
                                              'bundle-card-Active': 'Active' == e.State,
                                              'bundle-card-Installed': 'Installed' == e.State,
                                              'bundle-card-Resolved': 'Resolved' == e.State,
                                              'bundle-card-Uninstalled': 'Uninstalled' == e.State,
                                              'bundle-card-Starting': 'Starting' == e.State,
                                              'bundle-card-Stopping': 'Stopping' == e.State
                                            })
                                          },
                                          {
                                            header: p(() => [
                                              c(
                                                'div',
                                                {
                                                  class: x({
                                                    'bundle-header': !0,
                                                    'bundle-state-Active': 'Active' == e.State,
                                                    'bundle-state-Installed': 'Installed' == e.State,
                                                    'bundle-state-Resolved': 'Resolved' == e.State,
                                                    'bundle-state-Uninstalled': 'Uninstalled' == e.State,
                                                    'bundle-state-Starting': 'Starting' == e.State,
                                                    'bundle-state-Stopping': 'Stopping' == e.State
                                                  })
                                                },
                                                [
                                                  c('div', E, [u(F, { size: 24, src: P.fileImage }, null, 8, ['src'])]),
                                                  u(
                                                    de,
                                                    { content: e.SymbolicName, placement: 'bottom' },
                                                    {
                                                      default: p(() => [c('div', R, [c('span', T, V(e.SymbolicName), 1)])]),
                                                      _: 2
                                                    },
                                                    1032,
                                                    ['content']
                                                  )
                                                ],
                                                2
                                              )
                                            ]),
                                            footer: p(() => [
                                              c('div', H, [
                                                'install' === P.formInline.type
                                                  ? (d(),
                                                    w(
                                                      o,
                                                      {
                                                        key: 0,
                                                        onClick: (l) => oe(e),
                                                        link: '',
                                                        style: { color: 'red' },
                                                        icon: 'SwitchButton'
                                                      },
                                                      null,
                                                      8,
                                                      ['onClick']
                                                    ))
                                                  : A('', !0)
                                              ])
                                            ]),
                                            default: p(() => [
                                              c('div', D, [
                                                u(
                                                  h(k),
                                                  null,
                                                  {
                                                    default: p(() => [
                                                      u(
                                                        h(C),
                                                        { label: 'BundleState', width: '100%', 'label-width': '80px' },
                                                        {
                                                          default: p(() => [
                                                            u(
                                                              de,
                                                              { content: e.State, placement: 'bottom' },
                                                              { default: p(() => [c('span', G, V(e.State), 1)]), _: 2 },
                                                              1032,
                                                              ['content']
                                                            )
                                                          ]),
                                                          _: 2
                                                        },
                                                        1024
                                                      ),
                                                      u(
                                                        h(C),
                                                        { label: 'FileName', width: '100%', 'label-width': '80px' },
                                                        {
                                                          default: p(() => [
                                                            u(
                                                              de,
                                                              { content: e.fileName, placement: 'bottom' },
                                                              { default: p(() => [c('span', q, V(e.fileName), 1)]), _: 2 },
                                                              1032,
                                                              ['content']
                                                            )
                                                          ]),
                                                          _: 2
                                                        },
                                                        1024
                                                      ),
                                                      u(
                                                        h(C),
                                                        { label: 'Version', width: '100%', 'label-width': '80px' },
                                                        {
                                                          default: p(() => [
                                                            u(
                                                              de,
                                                              { content: e.Version, placement: 'bottom' },
                                                              { default: p(() => [c('span', K, V(e.Version), 1)]), _: 2 },
                                                              1032,
                                                              ['content']
                                                            )
                                                          ]),
                                                          _: 2
                                                        },
                                                        1024
                                                      ),
                                                      u(
                                                        h(C),
                                                        { label: 'Vendor', width: '100%', 'label-width': '80px' },
                                                        {
                                                          default: p(() => [
                                                            u(
                                                              de,
                                                              { content: e.Vendor, placement: 'bottom' },
                                                              { default: p(() => [c('span', M, V(e.Vendor), 1)]), _: 2 },
                                                              1032,
                                                              ['content']
                                                            )
                                                          ]),
                                                          _: 2
                                                        },
                                                        1024
                                                      ),
                                                      u(
                                                        h(C),
                                                        { label: 'Category', width: '100%', 'label-width': '80px' },
                                                        {
                                                          default: p(() => [
                                                            u(
                                                              de,
                                                              { content: e.Category, placement: 'bottom' },
                                                              { default: p(() => [c('span', Y, V(e.Category), 1)]), _: 2 },
                                                              1032,
                                                              ['content']
                                                            )
                                                          ]),
                                                          _: 2
                                                        },
                                                        1024
                                                      )
                                                    ]),
                                                    _: 2
                                                  },
                                                  1024
                                                )
                                              ])
                                            ]),
                                            _: 2
                                          },
                                          1032,
                                          ['onClick', 'id', 'class']
                                        )
                                      )
                                    ),
                                    128
                                  ))
                                ]),
                                _: 1
                              },
                              8,
                              ['modelValue', 'disabled']
                            )
                          ]),
                          _: 1
                        }
                      ))
                ]),
                c('div', J, [
                  u(
                    ce,
                    {
                      background: '',
                      onSizeChange: ne,
                      onCurrentChange: se,
                      'current-page': P.curPage,
                      'page-sizes': [10, 20, 50, 100],
                      'page-size': P.pageSize,
                      layout: 'total, sizes, prev, pager, next',
                      total: P.total
                    },
                    null,
                    8,
                    ['current-page', 'page-size', 'total']
                  )
                ]),
                P.File_FormVisible
                  ? (d(),
                    w(
                      h(I),
                      {
                        key: 0,
                        modelValue: P.File_FormVisible,
                        'onUpdate:modelValue': l[6] || (l[6] = (e) => (P.File_FormVisible = e)),
                        modal: '',
                        'init-height': P.wheight1,
                        'init-width': P.wwidth1
                      },
                      {
                        head: p(() => [Q]),
                        default: p(() => [
                          c('div', W, [
                            u(
                              re,
                              { style: { width: '100%', height: 'calc(100% - 40px)', padding: '4px' } },
                              {
                                default: p(() => [
                                  u(
                                    ue,
                                    {
                                      ref_key: 'uploadRef',
                                      ref: L,
                                      'file-list': P.fileList,
                                      'onUpdate:fileList': l[4] || (l[4] = (e) => (P.fileList = e)),
                                      class: 'upload-demo',
                                      action: P.uploadPath,
                                      data: { type: P.formInline.type },
                                      name: 'files',
                                      headers: P.headers,
                                      multiple: '',
                                      'auto-upload': !1,
                                      'on-success': ie
                                    },
                                    {
                                      trigger: p(() => [u(o, { type: 'primary' }, { default: p(() => [g('选择文件')]), _: 1 })]),
                                      _: 1
                                    },
                                    8,
                                    ['file-list', 'action', 'data', 'headers']
                                  )
                                ]),
                                _: 1
                              }
                            ),
                            c('div', X, [
                              u(
                                o,
                                { onClick: l[5] || (l[5] = (e) => (P.File_FormVisible = !1)), style: { width: '80px' } },
                                { default: p(() => [g('取消')]), _: 1 }
                              ),
                              u(
                                o,
                                { type: 'primary', onClick: ae, style: { width: '80px' } },
                                { default: p(() => [g('上传')]), _: 1 }
                              )
                            ])
                          ])
                        ]),
                        _: 1
                      },
                      8,
                      ['modelValue', 'init-height', 'init-width']
                    ))
                  : A('', !0)
              ])
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-5639ee8c']]
  )
export { Z as default }
