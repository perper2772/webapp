'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  i = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const m = e.defineComponent({
  name: 'v_upload_config',
  props: { module: { type: Object, default: null } },
  components: {},
  setup(t, o) {
    return e.getCurrentInstance(), {}
  },
})
function p(t, o, V, c, f, N) {
  const d = e.resolveComponent('el-radio-button'),
    n = e.resolveComponent('el-radio-group'),
    u = e.resolveComponent('el-form-item'),
    a = e.resolveComponent('el-input'),
    r = e.resolveComponent('el-input-number')
  return (
    e.openBlock(),
    e.createElementBlock(
      e.Fragment,
      null,
      [
        e.createVNode(
          u,
          { label: '\u6A21\u5F0F' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                n,
                {
                  modelValue: t.module.options.listType,
                  'onUpdate:modelValue': o[0] || (o[0] = (l) => (t.module.options.listType = l)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(d, { value: 'text' }, { default: e.withCtx(() => [e.createTextVNode('text')]), _: 1 }),
                    e.createVNode(d, { value: 'picture' }, { default: e.withCtx(() => [e.createTextVNode('picture')]), _: 1 }),
                    e.createVNode(
                      d,
                      { value: 'picture-card' },
                      { default: e.withCtx(() => [e.createTextVNode('picture-card')]), _: 1 }
                    ),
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
          u,
          { label: '\u6587\u4EF6\u53C2\u6570\u540D' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                a,
                { modelValue: t.module.options.name, 'onUpdate:modelValue': o[1] || (o[1] = (l) => (t.module.options.name = l)) },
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
          { label: '\u4E0A\u4F20\u5730\u5740' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                a,
                {
                  modelValue: t.module.options.action,
                  'onUpdate:modelValue': o[2] || (o[2] = (l) => (t.module.options.action = l)),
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
          { label: '\u63A5\u53D7\u4E0A\u4F20\u7684\u6587\u4EF6\u7C7B\u578B(\u591A\u4E2A\u4F7F\u7528 , \u9694\u5F00)' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                a,
                {
                  modelValue: t.module.options.accept,
                  'onUpdate:modelValue': o[3] || (o[3] = (l) => (t.module.options.accept = l)),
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
          { label: '\u6700\u5927\u4E0A\u4F20\u6570\u91CF' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                r,
                {
                  modelValue: t.module.options.limit,
                  'onUpdate:modelValue': o[4] || (o[4] = (l) => (t.module.options.limit = l)),
                  modelModifiers: { number: !0 },
                  min: 1,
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
          { label: '\u4E0A\u4F20\u8BF7\u6C42\u65B9\u6CD5' },
          {
            default: e.withCtx(() => [
              e.createVNode(
                n,
                {
                  modelValue: t.module.options.method,
                  'onUpdate:modelValue': o[5] || (o[5] = (l) => (t.module.options.method = l)),
                },
                {
                  default: e.withCtx(() => [
                    e.createVNode(d, { value: 'post' }, { default: e.withCtx(() => [e.createTextVNode('POST')]), _: 1 }),
                    e.createVNode(d, { value: 'put' }, { default: e.withCtx(() => [e.createTextVNode('PUT')]), _: 1 }),
                    e.createVNode(d, { value: 'get' }, { default: e.withCtx(() => [e.createTextVNode('GET')]), _: 1 }),
                    e.createVNode(d, { value: 'delete' }, { default: e.withCtx(() => [e.createTextVNode('DELETE')]), _: 1 }),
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
      ],
      64
    )
  )
}
var s = i._export_sfc(m, [['render', p]])
exports.default = s
