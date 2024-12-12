import {
  _ as e,
  Z as t,
  u as o,
  r as a,
  $ as s,
  o as l,
  n as i,
  a0 as n,
  a1 as r,
  f as c,
  v as u,
  c as d,
  d as h,
  e as p,
  g as f,
  m,
  l as b,
  a5 as y,
  U as v,
  j as g,
  F as w,
  h as x,
  i as _,
  a6 as F,
  a7 as z
} from './index-7S2ZxSm-.js'
const N = { class: 'flex-column', style: { height: '100%', width: '100%' } },
  A = { class: 'flex-row adm-st' },
  R = e(
    {
      __name: 'OperationView',
      props: {},
      setup(e) {
        t((e) => ({ '659e8692': b(L).color }))
        const { proxy: R } = z(),
          T = R,
          { theme: L } = o()
        let S = {}
        const U = a({
            RY_NUM: '1024',
            CY_NUM: '1024',
            TimeRange: [
              ['02:00', '5', '0'],
              ['04:00', '10', '5'],
              ['06:00', '12', '8'],
              ['08:00', '20', '3'],
              ['10:00', '30', '60'],
              ['12:00', '35', '20'],
              ['14:00', '40', '15'],
              ['16:00', '20', '3'],
              ['18:00', '10', '2'],
              ['20:00', '5', '1'],
              ['22:00', '2', '1'],
              ['24:00', '0', '1']
            ],
            CNT_Ary: [
              { label: '平均住院日', value: '6.45', unit: '天', color: 'rgb(64, 158, 255)' },
              { label: '次均费用', value: '400', unit: '元', color: 'rgb(22, 241, 113)' },
              { label: '病重人数', value: '20', unit: '人', color: '#FFFF00' },
              { label: '病危人数', value: '40', unit: '人', color: '#FF0000' }
            ]
          }),
          C = {
            mounted(e, t) {
              ;(e._resizer = new window.ResizeObserver(
                (function (e, t = 16) {
                  let o = null
                  return function () {
                    o && clearTimeout(o)
                    const a = this,
                      s = arguments
                    o = setTimeout(function () {
                      e.apply(a, s)
                    }, t)
                  }
                })(t.value, Number(t.arg) || 16)
              )),
                e._resizer.observe(e)
            },
            unmounted(e) {
              e._resizer.disconnect()
            }
          },
          M = function () {
            !(function () {
              const e = 'adm-chart'
              S[e] && S[e].dispose(), document.getElementById(e).removeAttribute('_echarts_instance_')
              const t = T.$echarts.init(document.getElementById(e))
              let o = U.TimeRange,
                a = [],
                s = [],
                l = []
              for (let n in o) a.push(o[n][0]), s.push(o[n][1]), l.push(o[n][2])
              const i = {
                color: ['#0000FF', '#00FF00'],
                tooltip: { trigger: 'axis', show: !0, axisPointer: { type: 'shadow' } },
                grid: { top: 10, left: '3%', right: '4%', bottom: '3%', containLabel: !0 },
                xAxis: { type: 'category', boundaryGap: !1, data: a, axisLabel: { color: '#000', fontSize: 12 } },
                yAxis: {
                  type: 'value',
                  axisLabel: { color: '#000', fontSize: 12 },
                  splitLine: { show: !0, lineStyle: { width: 0.5, type: 'dashed' } }
                },
                series: [
                  { name: '入院', data: s, type: 'line', areaStyle: {}, emphasis: { focus: 'series' } },
                  { name: '出院', data: l, type: 'line', areaStyle: {}, emphasis: { focus: 'series' } }
                ]
              }
              t.setOption(i, !0), (S[e] = t)
            })()
          },
          P = function () {
            for (let e in S) S[e].resize()
          }
        return (
          s(() => {}),
          l(() => {
            i(function () {
              window.addEventListener('resize', function () {
                P()
              }),
                M()
            })
          }),
          n(() => {}),
          r(() => {
            P()
          }),
          (e, t) => {
            const o = c('el-scrollbar')
            return u(
              (d(),
              h('div', N, [
                p(
                  o,
                  { 'wrap-style': 'width:100%;height:100%;' },
                  {
                    default: f(() => [
                      m('div', A, [
                        p(
                          b(y),
                          {
                            'font-size': '24',
                            'font-color': '#0000FF',
                            icon: 'icon5#icon5-PersonAdd',
                            label: '当日入院',
                            value: U.RY_NUM,
                            unit: '人',
                            style: { width: '49%', height: '100%' }
                          },
                          {
                            footer: f(() => [
                              p(
                                b(v),
                                {
                                  value: 'el#Promotion',
                                  size: '12px',
                                  color: b(L).color,
                                  style: { 'margin-left': '4px', cursor: 'pointer' }
                                },
                                null,
                                8,
                                ['color']
                              )
                            ]),
                            _: 1
                          },
                          8,
                          ['value']
                        ),
                        p(
                          b(y),
                          {
                            'font-size': '24',
                            'font-color': '#00FF00',
                            icon: 'icon5#icon5-PersonRemove',
                            label: '当日出院',
                            value: U.CY_NUM,
                            unit: '人',
                            style: { width: '49%', height: '100%' }
                          },
                          null,
                          8,
                          ['value']
                        )
                      ]),
                      m(
                        'div',
                        {
                          id: 'adm-chart',
                          style: g({ width: '100%', height: '200px', 'border-bottom': '0.5px dashed ' + b(L).color })
                        },
                        null,
                        4
                      ),
                      m(
                        'div',
                        { class: 'flex-row st-bar', style: g({ height: '100px', 'border-bottom': '1px dashed ' + b(L).color }) },
                        [
                          (d(!0),
                          h(
                            w,
                            null,
                            x(
                              U.CNT_Ary,
                              (e, t) => (
                                d(),
                                _(
                                  b(F),
                                  {
                                    'font-size': '24',
                                    'font-color': e.color,
                                    label: e.label,
                                    value: e.value,
                                    unit: e.unit,
                                    style: { width: '23%', height: '100%' }
                                  },
                                  null,
                                  8,
                                  ['font-color', 'label', 'value', 'unit']
                                )
                              )
                            ),
                            256
                          ))
                        ],
                        4
                      )
                    ]),
                    _: 1
                  }
                )
              ])),
              [[C, P, '10']]
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-fd152c36']]
  )
export { R as default }
