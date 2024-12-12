import {
  _ as e,
  u as l,
  r as a,
  w as t,
  o as d,
  n,
  f as u,
  c as o,
  d as p,
  i,
  g as s,
  e as r,
  k as m,
  l as b,
  R as f,
  S as _,
  T as w
} from './index-7S2ZxSm-.js'
const h = { style: { width: '100%', height: '100%' } },
  V = e(
    {
      __name: 'view-config',
      props: {
        modelValue: {
          type: Object,
          default: function () {
            return {}
          }
        },
        parentPanel: {
          type: [Object, null],
          default: function () {
            return null
          }
        },
        formType: {
          type: String,
          default: function () {
            return ''
          }
        }
      },
      emits: ['update:modelValue'],
      setup(e, { expose: V, emit: c }) {
        const { theme: y } = l(),
          x = e,
          g = a({ panel: {}, moduleRequestUrl: APP_GLOBAL.API.BASE['app-module-query'] })
        t(
          () => x.modelValue,
          (e, l) => {},
          { deep: !0 }
        )
        const v = function (e) {
            ;(g.panel.modPath = e.MOD_PATH), (g.panel.appCode = e.APP_CODE)
          },
          P = c
        return (
          V({
            onCancel: () => {},
            onSubmit: () => (
              (g.panel.x = w(g.panel.x)),
              (g.panel.y = w(g.panel.y)),
              (g.panel.w = w(g.panel.w)),
              (g.panel.h = w(g.panel.h)),
              P('update:modelValue', g.panel),
              !0
            )
          }),
          d(() => {
            n(function () {
              g.panel = JSON.parse(JSON.stringify(x.modelValue))
            })
          }),
          (e, l) => {
            const a = u('el-radio'),
              t = u('el-radio-group'),
              d = u('el-form-item'),
              n = u('el-input'),
              w = u('el-col'),
              V = u('el-row'),
              c = u('el-switch'),
              P = u('el-form'),
              U = u('el-scrollbar')
            return (
              o(),
              p('div', h, [
                g.panel
                  ? (o(),
                    i(
                      U,
                      { key: 0 },
                      {
                        default: s(() => [
                          r(
                            P,
                            { model: g.panel, 'label-width': '80px', onsubmit: 'return false;' },
                            {
                              default: s(() => [
                                r(
                                  d,
                                  { label: '面板类型', 'label-width': '80px' },
                                  {
                                    default: s(() => [
                                      r(
                                        t,
                                        {
                                          modelValue: g.panel.layout,
                                          'onUpdate:modelValue': l[0] || (l[0] = (e) => (g.panel.layout = e)),
                                          size: 'small',
                                          disabled: 'edit' == x.formType
                                        },
                                        {
                                          default: s(() => [
                                            r(a, { label: '设计面板', value: 'drawpanel', border: '' }),
                                            r(a, { label: '流式面板', value: 'gridpanel', border: '' }),
                                            r(a, { label: '页签面板', value: 'tabpanel', border: '' }),
                                            r(a, { label: '组件面板', value: 'singlepanel', border: '' })
                                          ]),
                                          _: 1
                                        },
                                        8,
                                        ['modelValue', 'disabled']
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                r(
                                  d,
                                  { 'label-width': '0px' },
                                  {
                                    default: s(() => [
                                      r(
                                        V,
                                        { style: { width: '100%' } },
                                        {
                                          default: s(() => [
                                            r(
                                              w,
                                              { span: 12 },
                                              {
                                                default: s(() => [
                                                  r(
                                                    d,
                                                    { label: '编码', 'label-width': '80px' },
                                                    {
                                                      default: s(() => [
                                                        r(
                                                          n,
                                                          {
                                                            modelValue: g.panel.i,
                                                            'onUpdate:modelValue': l[1] || (l[1] = (e) => (g.panel.i = e)),
                                                            size: 'small',
                                                            disabled: '',
                                                            style: { width: '100%' }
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
                                              }
                                            ),
                                            r(
                                              w,
                                              { span: 12 },
                                              {
                                                default: s(() => [
                                                  r(
                                                    d,
                                                    { label: '名称', 'label-width': '80px' },
                                                    {
                                                      default: s(() => [
                                                        r(
                                                          n,
                                                          {
                                                            modelValue: g.panel.label,
                                                            'onUpdate:modelValue': l[2] || (l[2] = (e) => (g.panel.label = e)),
                                                            size: 'small',
                                                            style: { width: '100%' }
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
                                              }
                                            )
                                          ]),
                                          _: 1
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                r(
                                  d,
                                  { 'label-width': '0px' },
                                  {
                                    default: s(() => [
                                      r(
                                        V,
                                        { style: { width: '100%' } },
                                        {
                                          default: s(() => [
                                            r(
                                              w,
                                              { span: 12 },
                                              {
                                                default: s(() => [
                                                  r(
                                                    d,
                                                    { label: '左边距', 'label-width': '80px' },
                                                    {
                                                      default: s(() => [
                                                        r(
                                                          n,
                                                          {
                                                            modelValue: g.panel.x,
                                                            'onUpdate:modelValue': l[3] || (l[3] = (e) => (g.panel.x = e)),
                                                            size: 'small',
                                                            style: { width: '100%' }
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
                                              }
                                            ),
                                            r(
                                              w,
                                              { span: 12 },
                                              {
                                                default: s(() => [
                                                  r(
                                                    d,
                                                    { label: '上边距', 'label-width': '80px' },
                                                    {
                                                      default: s(() => [
                                                        r(
                                                          n,
                                                          {
                                                            modelValue: g.panel.y,
                                                            'onUpdate:modelValue': l[4] || (l[4] = (e) => (g.panel.y = e)),
                                                            size: 'small',
                                                            style: { width: '100%' }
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
                                              }
                                            )
                                          ]),
                                          _: 1
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                r(
                                  d,
                                  { 'label-width': '0px' },
                                  {
                                    default: s(() => [
                                      r(
                                        V,
                                        { style: { width: '100%' } },
                                        {
                                          default: s(() => [
                                            r(
                                              w,
                                              { span: 12 },
                                              {
                                                default: s(() => [
                                                  r(
                                                    d,
                                                    { label: '宽度', 'label-width': '80px' },
                                                    {
                                                      default: s(() => [
                                                        r(
                                                          n,
                                                          {
                                                            modelValue: g.panel.w,
                                                            'onUpdate:modelValue': l[5] || (l[5] = (e) => (g.panel.w = e)),
                                                            size: 'small',
                                                            style: { width: '100%' }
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
                                              }
                                            ),
                                            r(
                                              w,
                                              { span: 12 },
                                              {
                                                default: s(() => [
                                                  r(
                                                    d,
                                                    { label: '高度', 'label-width': '80px' },
                                                    {
                                                      default: s(() => [
                                                        r(
                                                          n,
                                                          {
                                                            modelValue: g.panel.h,
                                                            'onUpdate:modelValue': l[6] || (l[6] = (e) => (g.panel.h = e)),
                                                            size: 'small',
                                                            style: { width: '100%' }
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
                                              }
                                            )
                                          ]),
                                          _: 1
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                x.parentPanel && 'tabpanel' == x.parentPanel.layout
                                  ? (o(),
                                    i(
                                      d,
                                      { key: 0, label: '页签样式', 'label-width': '80px' },
                                      {
                                        default: s(() => [
                                          r(
                                            t,
                                            {
                                              modelValue: g.panel.banner,
                                              'onUpdate:modelValue': l[7] || (l[7] = (e) => (g.panel.banner = e)),
                                              size: 'small'
                                            },
                                            {
                                              default: s(() => [
                                                r(a, { label: '普通', value: 'normal', border: '' }),
                                                r(a, { label: '箭头', value: 'arrows', border: '' })
                                              ]),
                                              _: 1
                                            },
                                            8,
                                            ['modelValue']
                                          )
                                        ]),
                                        _: 1
                                      }
                                    ))
                                  : m('', !0),
                                !x.parentPanel || ('drawpanel' != x.parentPanel.layout && 'gridpanel' != x.parentPanel.layout)
                                  ? m('', !0)
                                  : (o(),
                                    i(
                                      d,
                                      { key: 1, 'label-width': '0px' },
                                      {
                                        default: s(() => [
                                          r(
                                            V,
                                            { style: { width: '100%' } },
                                            {
                                              default: s(() => [
                                                r(
                                                  w,
                                                  { span: 12 },
                                                  {
                                                    default: s(() => [
                                                      r(
                                                        d,
                                                        { label: '标题显示', 'label-width': '80px' },
                                                        {
                                                          default: s(() => [
                                                            r(
                                                              c,
                                                              {
                                                                'active-color': '#13ce66',
                                                                'inactive-color': '#ff4949',
                                                                'active-value': 'Y',
                                                                'inactive-value': 'N',
                                                                modelValue: g.panel.showLabel,
                                                                'onUpdate:modelValue':
                                                                  l[8] || (l[8] = (e) => (g.panel.showLabel = e))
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
                                                  }
                                                ),
                                                r(
                                                  w,
                                                  { span: 12 },
                                                  {
                                                    default: s(() => [
                                                      r(
                                                        d,
                                                        { label: '标题图标', 'label-width': '80px' },
                                                        {
                                                          default: s(() => [
                                                            r(
                                                              b(f),
                                                              {
                                                                modelValue: g.panel.labelIcon,
                                                                'onUpdate:modelValue':
                                                                  l[9] || (l[9] = (e) => (g.panel.labelIcon = e)),
                                                                size: '16px',
                                                                color: b(y).color
                                                              },
                                                              null,
                                                              8,
                                                              ['modelValue', 'color']
                                                            )
                                                          ]),
                                                          _: 1
                                                        }
                                                      )
                                                    ]),
                                                    _: 1
                                                  }
                                                )
                                              ]),
                                              _: 1
                                            }
                                          )
                                        ]),
                                        _: 1
                                      }
                                    )),
                                g.panel && 'singlepanel' == g.panel.layout
                                  ? (o(),
                                    i(
                                      d,
                                      { key: 2, label: '渲染组件' },
                                      {
                                        default: s(() => [
                                          r(
                                            b(_),
                                            {
                                              modelValue: g.panel.modId,
                                              'onUpdate:modelValue': l[10] || (l[10] = (e) => (g.panel.modId = e)),
                                              inputText: g.panel.modName,
                                              'onUpdate:inputText': l[11] || (l[11] = (e) => (g.panel.modName = e)),
                                              'text-field': 'MOD_NAME',
                                              'value-field': 'MOD_ID',
                                              'grid-height': '300',
                                              'grid-width': '400',
                                              'grid-column': [
                                                { field: 'MOD_NAME', title: '名称' },
                                                { field: 'MOD_PATH', title: '地址' }
                                              ],
                                              'request-event': ['change', 'enter'],
                                              'request-url': g.moduleRequestUrl,
                                              'request-args': { keyword: g.panel.modName },
                                              pagination: !0,
                                              'row-dblclick': v
                                            },
                                            null,
                                            8,
                                            ['modelValue', 'inputText', 'request-url', 'request-args']
                                          )
                                        ]),
                                        _: 1
                                      }
                                    ))
                                  : m('', !0)
                              ]),
                              _: 1
                            },
                            8,
                            ['model']
                          )
                        ]),
                        _: 1
                      }
                    ))
                  : m('', !0)
              ])
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-0349bc26']]
  )
export { V as default }
