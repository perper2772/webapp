import { r as a, B as l, C as e, o as t, f as s, c as o, d, m as n, e as i, g as p, p as r, t as u } from './index-7S2ZxSm-.js'
const c = { style: { width: '100%', height: '100%' } },
  m = { style: { padding: '2px' } },
  v = { class: 'v-table-toolbar border-bottom' },
  x = { class: 'flex-column', style: { padding: '2px', height: 'calc(100% - 64px)' } },
  f = {
    __name: 'global',
    setup(f) {
      const g = a({ val: '' }),
        h = l(),
        y = function () {
          h.SET_GLOBAL_VAL('V1', g.val)
        },
        V = e(() => h.VAL('V1'))
      return (
        t(() => {}),
        (a, l) => {
          const e = s('el-input'),
            t = s('el-button')
          return (
            o(),
            d('div', c, [
              n('div', m, [
                n('div', v, [
                  i(
                    e,
                    {
                      modelValue: g.val,
                      'onUpdate:modelValue': l[0] || (l[0] = (a) => (g.val = a)),
                      style: { width: '200px' },
                      placeholder: 'value'
                    },
                    null,
                    8,
                    ['modelValue']
                  ),
                  i(t, { type: 'primary', style: { 'margin-left': '4px' }, onClick: y }, { default: p(() => [r('执行')]), _: 1 })
                ])
              ]),
              n('div', x, u(V.value), 1)
            ])
          )
        }
      )
    }
  }
export { f as default }
