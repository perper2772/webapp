import {
  u as e,
  r as l,
  $ as a,
  o,
  n as t,
  a0 as s,
  a1 as n,
  f as r,
  c as i,
  d as u,
  e as c,
  g as m,
  l as p,
  a2 as f,
  U as d
} from './index-7S2ZxSm-.js'
const x = { class: 'flex-column', style: { height: '100%', width: '100%' } },
  v = {
    __name: 'SystemView',
    props: {},
    setup(v) {
      const { theme: h } = e(),
        y = l({
          cpu: { name: 'CPU使用', value: '0.7577' },
          memory: { name: '内存占用', value: '0.35' },
          disk: { name: '磁盘使用', value: '0.272' }
        }),
        b = function () {
          alert(1)
        }
      return (
        a(() => {}),
        o(() => {
          t(function () {
            window.addEventListener('resize', function () {})
          })
        }),
        s(() => {}),
        n(() => {}),
        (e, l) => {
          const a = r('el-scrollbar')
          return (
            i(),
            u('div', x, [
              c(
                a,
                { 'view-style': 'display:flex;flex-wrap: wrap;justify-content: flex-start;align-items: flex-start;' },
                {
                  default: m(() => [
                    c(
                      p(f),
                      {
                        label: y.cpu.name,
                        value: y.cpu.value,
                        'font-size': 18,
                        'font-color': '#4050FF',
                        'border-color': '#4050FF',
                        outline: !0,
                        height: '200px',
                        width: '200px',
                        style: { margin: '4px' }
                      },
                      {
                        footer: m(() => [
                          c(
                            p(d),
                            {
                              onClick: b,
                              value: 'el#Promotion',
                              size: '12px',
                              color: p(h).color,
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
                      ['label', 'value']
                    ),
                    c(
                      p(f),
                      {
                        label: y.memory.name,
                        value: y.memory.value,
                        'font-size': 18,
                        'font-color': '#680AE3',
                        'border-color': '#680AE3',
                        outline: !0,
                        height: '200px',
                        width: '200px',
                        style: { margin: '4px' }
                      },
                      null,
                      8,
                      ['label', 'value']
                    ),
                    c(
                      p(f),
                      {
                        label: y.disk.name,
                        value: y.disk.value,
                        'font-size': 18,
                        'font-color': '#16F171',
                        'border-color': '#16F171',
                        outline: !0,
                        height: '200px',
                        width: '200px',
                        style: { margin: '4px' }
                      },
                      null,
                      8,
                      ['label', 'value']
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
  }
export { v as default }
