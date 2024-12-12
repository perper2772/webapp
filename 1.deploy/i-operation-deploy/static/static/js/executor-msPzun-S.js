import {
  _ as e,
  r as s,
  o as a,
  f as t,
  c as l,
  d as n,
  m as o,
  e as d,
  g as i,
  p as c,
  t as r,
  q as p
} from './index-7S2ZxSm-.js'
const u = { class: 'content flex-row' },
  h = { style: { width: '100%', height: '100%' } },
  m = { style: { padding: '2px' } },
  x = { class: 'v-table-toolbar border-bottom' },
  g = { class: 'flex-column', style: { padding: '2px', height: 'calc(100% - 64px)' } },
  f = e(
    {
      __name: 'executor',
      setup(e) {
        const f = s({ LOGON: null, chainId: 'chain1', args: { P1: '123' }, response: {} }),
          y = function () {
            const e = APP_GLOBAL.API.BASE['kernel-execute'],
              s = { chainId: f.chainId, args: JSON.stringify(f.args) }
            p.request('post', e, s).then((e) => {
              f.response = e
            })
          }
        return (
          a(() => {}),
          (e, s) => {
            const a = t('el-input'),
              p = t('el-button')
            return (
              l(),
              n('div', u, [
                o('div', h, [
                  o('div', m, [
                    o('div', x, [
                      d(
                        a,
                        {
                          modelValue: f.chainId,
                          'onUpdate:modelValue': s[0] || (s[0] = (e) => (f.chainId = e)),
                          style: { width: '200px' },
                          size: 'small',
                          placeholder: 'chainId'
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                      d(
                        p,
                        { type: 'primary', size: 'small', style: { 'margin-left': '4px' }, onClick: y },
                        { default: i(() => [c('执行')]), _: 1 }
                      )
                    ])
                  ]),
                  o('div', g, r(f.response), 1)
                ])
              ])
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-ce7e3a95']]
  )
export { f as default }
