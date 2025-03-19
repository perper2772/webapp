'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  c = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
var f = e.defineComponent({
  name: 'v_tree_config',
  props: { module: { type: Object, required: !0 } },
  setup(l) {
    const o = e.ref(''),
      d = e.ref('')
    let s = ''
    const p = (n) => {
        try {
          const u = n
              .replace(/([{,]\s*)(\w+)(\s*:)/g, '$1"$2"$3')
              .replace(/'/g, '"')
              .replace(/,\s*]/g, ']')
              .replace(/,\s*}/g, '}'),
            r = u.trim().startsWith('[') ? u : `[${u}]`
          return JSON.parse(r)
        } catch (u) {
          throw new Error(`JSON\u89E3\u6790\u5931\u8D25\uFF1A${u.message}`)
        }
      },
      i = c.debounce((n) => {
        try {
          const u = p(n)
          ;(d.value = ''), (l.module.options.data = u), (o.value = JSON.stringify(u, null, 2))
        } catch (u) {
          ;(d.value = u.message), (o.value = n)
        }
      }, 800),
      a = (n) => {
        n !== s && i(n)
      }
    return (
      e.onMounted(() => {
        ;(s = JSON.stringify(l.module.options.data, null, 2)), (o.value = s)
      }),
      e.onBeforeUnmount(() => {
        i.cancel()
      }),
      { localValue: o, handleDataInput: a, jsonError: d }
    )
  },
})
function V(l, o, d, s, p, i) {
  const a = e.resolveComponent('el-input'),
    n = e.resolveComponent('el-alert'),
    u = e.resolveComponent('el-form-item'),
    r = e.resolveComponent('el-switch'),
    m = e.resolveComponent('el-form')
  return (
    e.openBlock(),
    e.createBlock(
      m,
      { 'label-width': '100px' },
      {
        default: e.withCtx(() => [
          e.createVNode(
            u,
            { label: '\u8282\u70B9\u6570\u636E', 'label-position': 'top' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  a,
                  {
                    type: 'textarea',
                    modelValue: l.localValue,
                    'onUpdate:modelValue': o[0] || (o[0] = (t) => (l.localValue = t)),
                    onInput: l.handleDataInput,
                    rows: 10,
                    class: e.normalizeClass({ 'error-border': l.jsonError }),
                    placeholder: `\u8F93\u5165\u793A\u4F8B\uFF08\u652F\u6301\u4EE5\u4E0B\u683C\u5F0F\uFF09\uFF1A\r
            [\r
                { labelName: '\u8282\u70B91', children: [] },\r
                { labelName: '\u8282\u70B92', children: [...] }\r
            ]\r
            \u6216\u591A\u4E2A\u5BF9\u8C61\u9017\u53F7\u5206\u9694\uFF1A\r
            { labelName: '\u8282\u70B9A', id: 1 }, { labelName: '\u8282\u70B9B', id: 2 }`,
                  },
                  null,
                  8,
                  ['modelValue', 'onInput', 'class']
                ),
                l.jsonError
                  ? (e.openBlock(),
                    e.createBlock(
                      n,
                      { key: 0, title: l.jsonError, type: 'error', 'show-icon': '', class: 'error-alert' },
                      null,
                      8,
                      ['title']
                    ))
                  : (e.openBlock(),
                    e.createBlock(n, {
                      key: 1,
                      title: '\u6570\u636E\u683C\u5F0F\u6821\u9A8C\u901A\u8FC7',
                      type: 'success',
                      'show-icon': '',
                      closable: !1,
                      class: 'success-alert',
                    })),
              ]),
              _: 1,
            }
          ),
          e.createVNode(
            u,
            { label: '\u5BB9\u5668\u9AD8\u5EA6', 'label-position': 'left' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  a,
                  {
                    modelValue: l.module.options.height,
                    'onUpdate:modelValue': o[1] || (o[1] = (t) => (l.module.options.height = t)),
                  },
                  null,
                  8,
                  ['modelValue']
                ),
              ]),
              _: 1,
            }
          ),
          e.createVNode(
            u,
            { label: '\u5BB9\u5668\u5BBD\u5EA6', 'label-position': 'left' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  a,
                  {
                    modelValue: l.module.options.width,
                    'onUpdate:modelValue': o[2] || (o[2] = (t) => (l.module.options.width = t)),
                  },
                  null,
                  8,
                  ['modelValue']
                ),
              ]),
              _: 1,
            }
          ),
          e.createVNode(
            u,
            { label: '\u9ED8\u8BA4\u5C55\u5F00\u6240\u6709\u8282\u70B9', 'label-position': 'left' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  r,
                  {
                    modelValue: l.module.options.defaultExpandAll,
                    'onUpdate:modelValue': o[3] || (o[3] = (t) => (l.module.options.defaultExpandAll = t)),
                  },
                  null,
                  8,
                  ['modelValue']
                ),
              ]),
              _: 1,
            }
          ),
          e.createVNode(
            u,
            {
              label: '\u52FE\u9009\u7236\u8282\u70B9\u662F\u5426\u9009\u4E2D\u5B50\u8282\u70B9',
              'label-position': 'left',
              'label-width': '150px',
            },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  r,
                  {
                    modelValue: l.module.options.checkStrictly,
                    'onUpdate:modelValue': o[4] || (o[4] = (t) => (l.module.options.checkStrictly = t)),
                    'active-text': '\u662F',
                    'inactive-text': '\u5426',
                  },
                  null,
                  8,
                  ['modelValue']
                ),
              ]),
              _: 1,
            }
          ),
          e.createVNode(
            u,
            { label: '\u9690\u85CF\u5C55\u5F00\u6309\u94AE', 'label-position': 'left' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  r,
                  {
                    modelValue: l.module.options.hideExpandIcon,
                    'onUpdate:modelValue': o[5] || (o[5] = (t) => (l.module.options.hideExpandIcon = t)),
                    'active-text': '\u9690\u85CF',
                    'inactive-text': '\u663E\u793A',
                  },
                  null,
                  8,
                  ['modelValue']
                ),
              ]),
              _: 1,
            }
          ),
        ]),
        _: 1,
      }
    )
  )
}
var b = c._export_sfc(f, [
  ['render', V],
  ['__scopeId', 'data-v-060fb3c3'],
])
exports.default = b
