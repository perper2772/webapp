'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var e = require('vue'),
  l = require('./index.js')
require('element-plus')
require('lodash')
const d = e.defineComponent({
  name: 'v_upload',
  components: { SvgIcon: l.SvgIcon },
  props: { module: { type: Object, default: null } },
  components: {},
  setup(o, c) {
    const { proxy: i } = e.getCurrentInstance(),
      t = i,
      s = { defaultValue: [], name: '', action: '', method: '', listType: '', accept: '', limit: 1, multiple: !1, disabled: !1 },
      p = function () {
        t.module.options && (t.module.options = l.cjs(s, t.module.options))
      },
      n = (u, a, f) => {}
    return p(), { handleUploadSuccess: n }
  },
})
function r(o, c, i, t, s, p) {
  const n = e.resolveComponent('SvgIcon'),
    u = e.resolveComponent('el-button'),
    a = e.resolveComponent('el-upload')
  return (
    e.openBlock(),
    e.createBlock(
      a,
      {
        name: o.module.options.file,
        action: o.module.options.action,
        accept: o.module.options.accept,
        'file-list': o.module.options.defaultValue,
        listType: o.module.options.listType,
        multiple: o.module.options.multiple,
        limit: o.module.options.limit,
        disabled: o.disabled || o.module.options.disabled,
        'on-success': o.handleUploadSuccess,
      },
      {
        default: e.withCtx(() => [
          e.createVNode(u, null, {
            default: e.withCtx(() => [
              e.createVNode(n, { iconClass: 'Plus', style: { 'margin-right': '10px' } }),
              e.createTextVNode('\u70B9\u51FB\u4E0A\u4F20 '),
            ]),
            _: 1,
          }),
        ]),
        _: 1,
      },
      8,
      ['name', 'action', 'accept', 'file-list', 'listType', 'multiple', 'limit', 'disabled', 'on-success']
    )
  )
}
var m = l._export_sfc(d, [['render', r]])
exports.default = m
