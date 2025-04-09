'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  cjs = require('./cjs.js'),
  index = require('./index.js')
require('element-plus')
require('lodash')
require('axios')
require('@element-plus/icons-vue')
var v_editor_vue_vue_type_style_index_0_scoped_cbf3d65e_lang = ''
const _sfc_main = require$$0.defineComponent({
    name: 'v_editor',
    props: { module: { type: Object, default: null } },
    components: {},
    setup(props, context) {
      const { proxy } = require$$0.getCurrentInstance(),
        _this = proxy,
        editors = require$$0.ref(),
        initConfig = {},
        randowId = require$$0.ref(`edit${new Date().getTime()}`),
        wangeditor = () => {
          ;(editors.value = new index.E(`#${randowId.value}`)),
            (editors.value.config.uploadImgShowBase64 = !0),
            (editors.value.config.onchangeTimeout = 400),
            (editors.value.config.customAlert = (o) => {
              console.log(o)
            }),
            (editors.value.customConfig = editors.value.customConfig ? editors.value.customConfig : editors.value.config),
            (editors.value.customConfig.onchange = (o) => {
              console.log(o)
            })
          const e = [
            'head',
            'bold',
            'fontSize',
            'fontName',
            'italic',
            'underline',
            'indent',
            'lineHeight',
            'foreColor',
            'backColor',
            'link',
            'list',
            'justify',
            'image',
          ]
          ;(editors.value.config.menus = [...e]),
            (editors.value.config.fontNames = [
              '\u9ED1\u4F53',
              '\u4EFF\u5B8B',
              '\u6977\u4F53',
              '\u6807\u6977\u4F53',
              '\u534E\u6587\u4EFF\u5B8B',
              '\u534E\u6587\u6977\u4F53',
              '\u5B8B\u4F53',
              '\u5FAE\u8F6F\u96C5\u9ED1',
            ]),
            (editors.value.config.height = 245),
            editors.value.create(),
            editors.value.txt.html(_this.module.options.defaultValue)
        },
        Initializer = function () {
          _this.module.options && (_this.module.options = cjs.cjs(initConfig, _this.module.options))
        },
        focus = () => {
          eval(_this.module.options.event.focus)
        },
        change = () => {
          eval(_this.module.options.event.change)
        },
        blur = () => {
          eval(_this.module.options.event.blur)
        }
      return (
        require$$0.onMounted(() => {
          Initializer(), wangeditor()
        }),
        { focus, change, blur, randowId }
      )
    },
  }),
  _hoisted_1 = { class: 'Wedit', style: { width: '100%' } },
  _hoisted_2 = ['type', 'id']
function _sfc_render(e, o, t, i, n, r) {
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock('div', _hoisted_1, [
      require$$0.createElementVNode('div', { type: e.module.type, name: 'editors', id: e.randowId }, null, 8, _hoisted_2),
    ])
  )
}
var v_editor = index._export_sfc(_sfc_main, [
  ['render', _sfc_render],
  ['__scopeId', 'data-v-cbf3d65e'],
])
exports.default = v_editor
