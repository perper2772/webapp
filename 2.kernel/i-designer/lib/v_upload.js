'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var o = require('vue'),
  t = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
const d = o.defineComponent({
  name: 'v_upload',
  components: { SvgIcon: t.SvgIcon },
  props: { module: { type: Object, default: null } },
  components: {},
  setup(e, l) {
    return o.getCurrentInstance(), { handleUploadSuccess: (s, i, u) => {} }
  },
})
function r(e, l, n, s, i, u) {
  const p = o.resolveComponent('el-button'),
    a = o.resolveComponent('el-upload')
  return (
    o.openBlock(),
    o.createBlock(
      a,
      {
        name: e.module.options.file,
        action: e.module.options.action,
        accept: e.module.options.accept,
        'file-list': e.module.options.defaultValue,
        listType: e.module.options.listType,
        multiple: e.module.options.multiple,
        limit: e.module.options.limit,
        disabled: e.module.options.disabled,
        'on-success': e.handleUploadSuccess,
      },
      {
        default: o.withCtx(() => [
          o.createVNode(p, null, { default: o.withCtx(() => [o.createTextVNode(' \u70B9\u51FB\u4E0A\u4F20 ')]), _: 1 }),
        ]),
        _: 1,
      },
      8,
      ['name', 'action', 'accept', 'file-list', 'listType', 'multiple', 'limit', 'disabled', 'on-success']
    )
  )
}
var c = t._export_sfc(d, [['render', r]])
exports.default = c
