import { defineComponent, getCurrentInstance, ref, onMounted, openBlock, createElementBlock, createElementVNode } from 'vue'
import { _ as _export_sfc, E, m as merge } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
    name: 'v_editor',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {},
    setup(props, context) {
      const { proxy } = getCurrentInstance(),
        _this = proxy,
        editors = ref(),
        initConfig = {},
        randowId = ref(`edit${/* @__PURE__ */ new Date().getTime()}`),
        wangeditor = () => {
          ;(editors.value = new E(`#${randowId.value}`)),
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
            //工具栏里有哪些工具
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
              /* 字体工具提供哪些字体? */
              '黑体',
              '仿宋',
              '楷体',
              '标楷体',
              '华文仿宋',
              '华文楷体',
              '宋体',
              '微软雅黑',
            ]),
            (editors.value.config.height = 245),
            editors.value.create(),
            editors.value.txt.html(_this.module.options.defaultValue)
        },
        Initializer = function () {
          _this.module.options && (_this.module.options = merge(initConfig, _this.module.options))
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
        onMounted(() => {
          Initializer(), wangeditor()
        }),
        {
          focus,
          change,
          blur,
          randowId,
          // ...toRefs(state),
        }
      )
    },
  }),
  _hoisted_1 = {
    class: 'Wedit',
    style: { width: '100%' },
  },
  _hoisted_2 = ['type', 'id']
function _sfc_render(e, o, t, n, i, s) {
  return (
    openBlock(),
    createElementBlock('div', _hoisted_1, [
      createElementVNode(
        'div',
        {
          type: e.module.type,
          name: 'editors',
          id: e.randowId,
        },
        null,
        8,
        _hoisted_2
      ),
    ])
  )
}
const v_editor = /* @__PURE__ */ _export_sfc(_sfc_main, [
  ['render', _sfc_render],
  ['__scopeId', 'data-v-175e55d2'],
])
export { v_editor as default }
