import {
  defineComponent as m,
  getCurrentInstance as r,
  resolveComponent as o,
  openBlock as f,
  createBlock as _,
  withCtx as t,
  createVNode as l,
  createTextVNode as b,
} from 'vue'
import { _ as S, S as g } from './index-EEmAF30X.js'
const h = m({
  name: 'v_upload',
  components: {
    SvgIcon: g,
  },
  props: {
    module: {
      type: Object,
      default: null,
    },
  },
  components: {},
  setup(e, n) {
    return (
      r(),
      {
        handleUploadSuccess: (p, i, a) => {},
        // ...toRefs(state),
      }
    )
  },
})
function v(e, n, s, p, i, a) {
  const c = o('SvgIcon'),
    d = o('el-button'),
    u = o('el-upload')
  return (
    f(),
    _(
      u,
      {
        name: e.module.options.file,
        action: e.module.options.action,
        accept: e.module.options.accept,
        'file-list': e.module.options.defaultValue,
        listType: e.module.options.listType,
        multiple: e.module.options.multiple,
        limit: e.module.options.limit,
        disabled: e.disabled || e.module.options.disabled,
        'on-success': e.handleUploadSuccess,
      },
      {
        default: t(() => [
          l(d, null, {
            default: t(() => [
              l(c, {
                iconClass: 'Plus',
                style: { 'margin-right': '10px' },
              }),
              b('点击上传 '),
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
const I = /* @__PURE__ */ S(h, [['render', v]])
export { I as default }
