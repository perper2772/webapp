'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  u = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const f = e.defineComponent({
  name: 'v_dialogue_config',
  props: { module: { type: Object, default: null } },
  components: { eventList: u.eventList },
  setup(o, t) {
    e.getCurrentInstance()
    const a = e.computed(() => o.module.type === 'v_dialogue')
    return (o.module.config = o.module.config || { ...u.basicFormConfig }), { isShow: a }
  },
})
function p(o, t, a, v, _, g) {
  const n = e.resolveComponent('el-radio-button'),
    i = e.resolveComponent('el-radio-group'),
    d = e.resolveComponent('el-form-item'),
    r = e.resolveComponent('el-input-number'),
    m = e.resolveComponent('el-input'),
    s = e.resolveComponent('el-switch'),
    c = e.resolveComponent('eventList')
  return o.isShow
    ? (e.openBlock(),
      e.createElementBlock(
        e.Fragment,
        { key: 0 },
        [
          e.createVNode(
            d,
            { label: '\u6807\u7B7E\u5BF9\u9F50\u65B9\u5F0F' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  i,
                  {
                    modelValue: o.module.config.labelPosition,
                    'onUpdate:modelValue': t[0] || (t[0] = (l) => (o.module.config.labelPosition = l)),
                  },
                  {
                    default: e.withCtx(() => [
                      e.createVNode(
                        n,
                        { value: 'left' },
                        { default: e.withCtx(() => [e.createTextVNode('\u5DE6\u5BF9\u9F50')]), _: 1 }
                      ),
                      e.createVNode(
                        n,
                        { value: 'right' },
                        { default: e.withCtx(() => [e.createTextVNode('\u53F3\u5BF9\u9F50')]), _: 1 }
                      ),
                      e.createVNode(
                        n,
                        { value: 'top' },
                        { default: e.withCtx(() => [e.createTextVNode('\u9876\u90E8\u5BF9\u9F50')]), _: 1 }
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
            d,
            { label: '\u7EC4\u4EF6\u5C3A\u5BF8' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  i,
                  { modelValue: o.module.config.size, 'onUpdate:modelValue': t[1] || (t[1] = (l) => (o.module.config.size = l)) },
                  {
                    default: e.withCtx(() => [
                      e.createVNode(n, { value: 'large' }, { default: e.withCtx(() => [e.createTextVNode('\u5927')]), _: 1 }),
                      e.createVNode(
                        n,
                        { value: 'default' },
                        { default: e.withCtx(() => [e.createTextVNode('\u9ED8\u8BA4')]), _: 1 }
                      ),
                      e.createVNode(n, { value: 'small' }, { default: e.withCtx(() => [e.createTextVNode('\u5C0F')]), _: 1 }),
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
            d,
            { label: '\u6807\u7B7E\u5BBD\u5EA6' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  r,
                  {
                    modelValue: o.module.config.labelWidth,
                    'onUpdate:modelValue': t[2] || (t[2] = (l) => (o.module.config.labelWidth = l)),
                    modelModifiers: { number: !0 },
                    min: 0,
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
            d,
            { label: '\u5F39\u7A97\u6846\u5BBD\u5EA6' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  m,
                  {
                    modelValue: o.module.config.floatWidth,
                    'onUpdate:modelValue': t[3] || (t[3] = (l) => (o.module.config.floatWidth = l)),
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
            d,
            { label: '\u662F\u5426\u663E\u793A\u8868\u5355\u63D0\u4EA4\u6309\u94AE' },
            {
              default: e.withCtx(() => [
                e.createVNode(
                  s,
                  {
                    modelValue: o.module.config.isShowSubmitBtn,
                    'onUpdate:modelValue': t[4] || (t[4] = (l) => (o.module.config.isShowSubmitBtn = l)),
                    'active-color': '#13ce66',
                    'inactive-color': '#ff4949',
                  },
                  null,
                  8,
                  ['modelValue']
                ),
              ]),
              _: 1,
            }
          ),
          e.createVNode(c, { module: o.module }, null, 8, ['module']),
        ],
        64
      ))
    : e.createCommentVNode('', !0)
}
var V = u._export_sfc(f, [['render', p]])
exports.default = V
