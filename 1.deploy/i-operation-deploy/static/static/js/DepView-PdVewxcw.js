import {
  _ as e,
  Z as t,
  u as l,
  r as a,
  $ as o,
  o as n,
  n as i,
  a0 as s,
  a1 as r,
  f as c,
  s as d,
  v as u,
  c as f,
  d as h,
  e as m,
  g as p,
  m as v,
  l as g,
  a2 as E,
  a3 as b,
  U as A,
  z as x,
  A as w,
  a4 as y
} from './index-7S2ZxSm-.js'
const B = { class: 'flex-column', style: { height: '100%', width: '100%' } },
  F = ((e) => (x('data-v-72d011c4'), (e = e()), w(), e))(() => v('div', { id: 'empl-chart' }, null, -1)),
  S = { class: 'flex-row bed-st' },
  _ = { id: 'bed-chart' },
  z = { class: 'flex-column', style: { width: '50%', height: '100%', padding: '4px' } },
  L = e(
    {
      __name: 'DepView',
      props: {},
      setup(e) {
        t((e) => ({ '1ad77110': g(x).color }))
        const { theme: x } = l()
        let w = {}
        const L = a({
            EMPL_Ary: [
              { value: 10, name: '主任医师' },
              { value: 15, name: '副主任医师' },
              { value: 20, name: '主治医师' },
              { value: 70, name: '护士' },
              { value: 20, name: '技师' }
            ],
            BED: { TOTAL: 1024, USAGE: 260, USAGE_PRO: 0.2556 }
          }),
          D = function () {
            alert(1)
          },
          O = function () {
            !(function () {
              var e = 'empl-chart'
              w[e] && w[e].dispose()
              let t = document.getElementById(e)
              t.removeAttribute('_echarts_instance_')
              const l = y(document.getElementById(e)),
                a = {
                  title: { show: !1, text: '人员构成', left: 'left', textStyle: { color: '#000', fontSize: 10 } },
                  color: ['#4050FF', '#D8EB0A', '#16F171', '#05FBEA', '#FF00FF', '#409EFF', '#680AE3'],
                  tooltip: { trigger: 'item', formatter: '{b} : {c} ({d}%)', textStyle: { color: '#000', fontSize: 10 } },
                  legend: { show: !1, top: 'top', textStyle: { color: '#000', fontSize: 10 } },
                  series: [
                    {
                      name: '人员构成',
                      type: 'pie',
                      radius: '60%',
                      center: ['50%', '55%'],
                      avoidLabelOverlap: !1,
                      data: L.EMPL_Ary,
                      label: {
                        alignTo: 'edge',
                        formatter: '{name|{b}}:{value|{c}}',
                        minMargin: 20,
                        edgeDistance: 10,
                        lineHeight: 15,
                        rich: { name: { fontSize: 10, color: '#000' }, value: { fontSize: 10, color: '#000' } }
                      },
                      labelLine: { length: 20, length2: 0, maxSurfaceAngle: 80 },
                      labelLayout: function (e) {
                        const l = e.labelRect.x < t.offsetWidth / 2,
                          a = e.labelLinePoints
                        return (
                          (a[2][0] = l ? e.labelRect.x : e.labelRect.x + e.labelRect.width),
                          { verticalAlign: 'bottom', labelLinePoints: a }
                        )
                      },
                      emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } }
                    }
                  ]
                }
              l.setOption(a, !0), (w[e] = l)
            })(),
              (function () {
                let e = 0
                L.BED.TOTAL && parseFloat(L.BED.TOTAL) > 0 && (e = parseFloat(L.BED.USAGE) / parseFloat(L.BED.TOTAL)),
                  (L.BED.USAGE_PRO = e.toFixed(4))
              })()
          },
          T = function () {
            for (let e in w) w[e].resize()
          }
        return (
          o(() => {}),
          n(() => {
            i(function () {
              window.addEventListener('resize', function () {
                T()
              }),
                O()
            })
          }),
          s(() => {}),
          r(() => {
            T()
          }),
          (e, t) => {
            const l = c('el-scrollbar'),
              a = d('size-change')
            return u(
              (f(),
              h('div', B, [
                m(
                  l,
                  { 'wrap-style': 'width:100%;height:100%;' },
                  {
                    default: p(() => [
                      F,
                      v('div', S, [
                        v('div', _, [
                          m(
                            g(E),
                            {
                              label: '床位使用率',
                              value: L.BED.USAGE_PRO,
                              'font-size': 24,
                              'font-color': '#16F171',
                              'border-color': '#16F171',
                              outline: !1,
                              style: { width: '100%', height: '100%' }
                            },
                            null,
                            8,
                            ['value']
                          )
                        ]),
                        v('div', z, [
                          m(
                            g(b),
                            {
                              'font-size': '24',
                              'font-color': '#008000',
                              icon: 'icon5#icon5-Bed',
                              label: '床位总数量',
                              unit: '张',
                              value: L.BED.TOTAL,
                              style: { width: '100%', height: '50%' }
                            },
                            {
                              footer: p(() => [
                                m(
                                  g(A),
                                  {
                                    onClick: D,
                                    value: 'el#Promotion',
                                    size: '12px',
                                    color: g(x).color,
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
                          m(
                            g(b),
                            {
                              'font-size': '24',
                              'font-color': '#800080',
                              icon: 'icon5#icon5-Bed',
                              label: '床位占用数',
                              unit: '张',
                              value: L.BED.USAGE,
                              style: { width: '100%', height: '50%', 'margin-top': '2px' }
                            },
                            null,
                            8,
                            ['value']
                          )
                        ])
                      ])
                    ]),
                    _: 1
                  }
                )
              ])),
              [[a, T, '10']]
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-72d011c4']]
  )
export { L as default }
