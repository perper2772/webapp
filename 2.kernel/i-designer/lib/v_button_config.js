'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue')
const V = {
  __name: 'v_button_config',
  props: { module: { type: Object, default: null } },
  emits: ['update:modelValue'],
  setup(t, { emit: r }) {
    const i = t,
      c = r,
      d = e.ref({ text: '\u6309\u94AE', type: 'primary', size: 'default' })
    return (
      e.watch(
        () => i.modelValue,
        (u) => {
          d.value = { ...d.value, ...u }
        },
        { immediate: !0 }
      ),
      e.watch(
        d,
        (u) => {
          c('update:modelValue', u)
        },
        { deep: !0 }
      ),
      (u, o) => {
        const s = e.resolveComponent('el-input'),
          n = e.resolveComponent('el-form-item'),
          l = e.resolveComponent('el-option'),
          m = e.resolveComponent('el-select'),
          p = e.resolveComponent('el-form')
        return (
          e.openBlock(),
          e.createBlock(
            p,
            { 'label-width': '70px', 'label-position': 'left' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  n,
                  { label: '\u6309\u94AE\u6587\u5B57' },
                  {
                    default: e.withCtx(() => [
                      e.createVNode(
                        s,
                        {
                          modelValue: t.module.options.defaultValue,
                          'onUpdate:modelValue': o[0] || (o[0] = (a) => (t.module.options.defaultValue = a)),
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
                  n,
                  { label: '\u6309\u94AE\u7C7B\u578B' },
                  {
                    default: e.withCtx(() => [
                      e.createVNode(
                        m,
                        {
                          modelValue: t.module.options.type,
                          'onUpdate:modelValue': o[1] || (o[1] = (a) => (t.module.options.type = a)),
                        },
                        {
                          default: e.withCtx(() => [
                            e.createVNode(l, { label: '\u9ED8\u8BA4', value: 'default' }),
                            e.createVNode(l, { label: '\u7070\u8272', value: 'info' }),
                            e.createVNode(l, { label: '\u84DD\u8272', value: 'primary' }),
                            e.createVNode(l, { label: '\u7EFF\u8272', value: 'success' }),
                            e.createVNode(l, { label: '\u6A59\u8272', value: 'warning' }),
                            e.createVNode(l, { label: '\u7EA2\u8272', value: 'danger' }),
                          ]),
                          _: 1,
                        },
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ),
                e.createVNode(
                  n,
                  { label: '\u6309\u94AE\u5C3A\u5BF8' },
                  {
                    default: e.withCtx(() => [
                      e.createVNode(
                        m,
                        {
                          modelValue: t.module.options.size,
                          'onUpdate:modelValue': o[2] || (o[2] = (a) => (t.module.options.size = a)),
                        },
                        {
                          default: e.withCtx(() => [
                            e.createVNode(l, { label: 'large', value: 'large' }),
                            e.createVNode(l, { label: 'default', value: 'default' }),
                            e.createVNode(l, { label: 'small', value: 'small' }),
                          ]),
                          _: 1,
                        },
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
    )
  },
}
exports.default = V
