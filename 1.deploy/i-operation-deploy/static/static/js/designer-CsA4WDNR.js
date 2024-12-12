import { u as a, a as e, b as d, r as o, o as t, c as l, d as n, e as s } from './index-7S2ZxSm-.js'
import r from './adaptor-ffIsY6TI.js'
const i = { class: 'content flex-column', style: { width: '100%', height: '100%' } },
  m = {
    __name: 'designer',
    setup(m) {
      a(), e(), d()
      const p = o({
        data: [
          {
            id: 'v_1',
            component: 'drawpanel',
            valid: 'Y',
            coord: { x: 0, y: 0, w: 80, h: 100 },
            style: {},
            module: {},
            data: [
              {
                id: 'v_2_1',
                component: 'singlepanel',
                valid: 'Y',
                coord: { x: 0, y: 0, w: 40, h: 20 },
                style: {},
                module: {},
                data: []
              },
              {
                id: 'v_2_2',
                component: 'tabpanel',
                valid: 'Y',
                coord: { x: 0, y: 20, w: 40, h: 20 },
                style: {},
                module: {},
                data: []
              }
            ]
          }
        ]
      })
      return (
        t(() => {}),
        (a, e) => (
          l(),
          n('div', i, [
            s(
              r,
              {
                modelValue: p.data,
                'onUpdate:modelValue': e[0] || (e[0] = (a) => (p.data = a)),
                'render-type': 'D',
                'z-index': '9'
              },
              null,
              8,
              ['modelValue']
            )
          ])
        )
      )
    }
  }
export { m as default }
