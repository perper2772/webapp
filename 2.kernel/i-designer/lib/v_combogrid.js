'use strict'
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
var require$$0 = require('vue'),
  nestedDraggable = require('./nestedDraggable.js'),
  index = require('./index.js')
require('element-plus')
require('@element-plus/icons-vue')
require('lodash')
require('axios')
var _sfc_main = require$$0.defineComponent({
  name: 'v_combogrid',
  props: { module: { type: Object, default: null } },
  components: {
    nestedDraggable: nestedDraggable.NestedDraggable,
    widgetFormItem: index.WidgetFormItem,
    draggable: index.Draggable,
    SvgIcon: index.SvgIcon,
  },
  setup(props, context) {
    const { proxy } = require$$0.getCurrentInstance(),
      _this = proxy,
      widgetFormSelect = require$$0.inject('widgetFormSelect', {}),
      mode = require$$0.inject('mode', ''),
      handleItemClick = (e) => {
        setSelectWidget(e)
      },
      handleDeleteClick = (e, t) => {
        t.splice(e, 1)
      },
      setSelectWidget = require$$0.inject('setSelectWidget', (e) => {}),
      focus = () => {
        eval(_this.module.options.event.focus)
      },
      change = () => {
        eval(_this.module.options.event.change)
      },
      blur = () => {
        eval(_this.module.options.event.blur)
      },
      rowDblclick = (row, column, event, close) => {
        eval(_this.module.options.event.rowDblclick)
      },
      aryToObj = (e) => {
        const t = {}
        return (
          e.forEach((n) => {
            const l = n.value.replace(/\s+/g, '')
            t[l] = n.label
          }),
          t
        )
      },
      requestArgsComputed = require$$0.computed(() => {
        const e = { ...aryToObj(props.module.options.requestArgs) }
        return (
          props.module.options.elements.forEach((t) => {
            e[t.model] = t.options.defaultValue
          }),
          e
        )
      }),
      handleMoveAdd = (e) => {
        console.log('\u6D41\u7A0B\u5F15\u64CE\u6D41\u7A0B\u5F15\u64CE\u6D41\u7A0B\u5F15\u64CE', e),
          e.item._underlying_vm_.type == 'position' &&
            ((e.item._underlying_vm_.options.top = e.originalEvent.offsetY + 'px'),
            (e.item._underlying_vm_.options.left = e.originalEvent.offsetX + 'px'))
        const { newIndex: t } = e,
          n = index.guid(),
          l = JSON.parse(JSON.stringify(props.module.options.elements || []))
        ;(l[t] = { ...l[t], key: n, model: `${l[t].type}_${n}`, rules: [] }),
          console.log('eventt event', e),
          console.log('output->list', n, t),
          (props.module.options.elements = l),
          setSelectWidget(l[t])
      },
      requestApi = require$$0.computed(() => window.APP_GLOBAL.CONFIG.BASE_URL + props.module.options.remoteFunc)
    return {
      focus,
      change,
      blur,
      rowDblclick,
      handleMoveAdd,
      handleItemClick,
      handleDeleteClick,
      widgetFormSelect,
      mode,
      requestApi,
      requestArgsComputed,
    }
  },
})
const _hoisted_1 = { key: 0, class: 'v_combogrid_header_slot' },
  _hoisted_2 = { key: 0, class: 'widget-view-action widget-col-action' },
  _hoisted_3 = { key: 1, class: 'widget-view-drag widget-col-drag' }
function _sfc_render(e, t, n, l, v, b) {
  const u = require$$0.resolveComponent('widgetFormItem'),
    $ = require$$0.resolveComponent('nestedDraggable'),
    k = require$$0.resolveComponent('el-col'),
    c = require$$0.resolveComponent('SvgIcon'),
    C = require$$0.resolveComponent('el-row'),
    m = require$$0.resolveComponent('el-button'),
    p = require$$0.resolveComponent('v-combogrid')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock(
      require$$0.Fragment,
      null,
      [
        e.module.options.slotHeader && e.mode === 'design'
          ? (require$$0.openBlock(),
            require$$0.createElementBlock('div', _hoisted_1, [
              require$$0.createVNode(
                $,
                {
                  class: 'widget-col-item',
                  'item-key': 'key',
                  ghostClass: 'ghost',
                  handle: '.drag-widget',
                  animation: 200,
                  group: { name: 'form-design' },
                  onAdd: t[0] || (t[0] = (o) => e.handleMoveAdd(o)),
                  list: e.module.options.elements,
                },
                {
                  item: require$$0.withCtx(({ element: o, index: r }) => {
                    var s
                    return [
                      o.type === 'grid'
                        ? (require$$0.openBlock(),
                          require$$0.createBlock(
                            C,
                            {
                              class: 'widget-col widget-view',
                              type: 'flex',
                              key: o.key,
                              gutter: (s = o.options.gutter) != null ? s : 0,
                              justify: o.options.justify,
                              align: o.options.align,
                              onClick: require$$0.withModifiers((i) => e.handleItemClick(o), ['stop']),
                            },
                            {
                              default: require$$0.withCtx(() => {
                                var i, g
                                return [
                                  (require$$0.openBlock(!0),
                                  require$$0.createElementBlock(
                                    require$$0.Fragment,
                                    null,
                                    require$$0.renderList(o.columns, (d, f) => {
                                      var q
                                      return (
                                        require$$0.openBlock(),
                                        require$$0.createBlock(
                                          k,
                                          { key: f, span: (q = d.span) != null ? q : 0 },
                                          {
                                            default: require$$0.withCtx(() => [
                                              require$$0.createVNode(
                                                $,
                                                {
                                                  class: 'widget-col-list',
                                                  'item-key': 'key',
                                                  ghostClass: 'ghost',
                                                  handle: '.drag-widget',
                                                  animation: 200,
                                                  group: { name: 'form-design' },
                                                  'no-transition-on-drag': !0,
                                                  list: d.list,
                                                },
                                                {
                                                  item: require$$0.withCtx(({ element: a, index: w }) => [
                                                    require$$0.createVNode(
                                                      require$$0.TransitionGroup,
                                                      { name: 'fade', tag: 'div' },
                                                      {
                                                        default: require$$0.withCtx(() => [
                                                          (require$$0.openBlock(),
                                                          require$$0.createBlock(
                                                            u,
                                                            {
                                                              key: a.key,
                                                              element: a,
                                                              selectWidget: e.widgetFormSelect,
                                                              onClick: require$$0.withModifiers(
                                                                (h) => e.handleItemClick(a),
                                                                ['stop']
                                                              ),
                                                              onDelete: (h) => e.handleDeleteClick(w, d.list),
                                                            },
                                                            null,
                                                            8,
                                                            ['element', 'selectWidget', 'onClick', 'onDelete']
                                                          )),
                                                        ]),
                                                        _: 2,
                                                      },
                                                      1024
                                                    ),
                                                  ]),
                                                  _: 2,
                                                },
                                                1032,
                                                ['list']
                                              ),
                                            ]),
                                            _: 2,
                                          },
                                          1032,
                                          ['span']
                                        )
                                      )
                                    }),
                                    128
                                  )),
                                  ((i = e.widgetFormSelect) == null ? void 0 : i.key) === o.key
                                    ? (require$$0.openBlock(),
                                      require$$0.createElementBlock('div', _hoisted_2, [
                                        require$$0.createVNode(
                                          c,
                                          {
                                            iconClass: 'delete',
                                            onClick: require$$0.withModifiers(
                                              (d) => e.handleDeleteClick(r, e.module.options.elements),
                                              ['stop']
                                            ),
                                          },
                                          null,
                                          8,
                                          ['onClick']
                                        ),
                                      ]))
                                    : require$$0.createCommentVNode('', !0),
                                  ((g = e.widgetFormSelect) == null ? void 0 : g.key) === o.key
                                    ? (require$$0.openBlock(),
                                      require$$0.createElementBlock('div', _hoisted_3, [
                                        require$$0.createVNode(c, { iconClass: 'Rank', className: 'drag-widget' }),
                                      ]))
                                    : require$$0.createCommentVNode('', !0),
                                ]
                              }),
                              _: 2,
                            },
                            1032,
                            ['gutter', 'justify', 'align', 'onClick']
                          ))
                        : (require$$0.openBlock(),
                          require$$0.createBlock(
                            u,
                            {
                              key: o.key,
                              selectWidget: e.widgetFormSelect,
                              element: o,
                              onClick: require$$0.withModifiers((i) => e.handleItemClick(o), ['stop']),
                              onDelete: (i) => e.handleDeleteClick(r, e.module.options.elements),
                            },
                            null,
                            8,
                            ['selectWidget', 'element', 'onClick', 'onDelete']
                          )),
                    ]
                  }),
                  _: 1,
                },
                8,
                ['list']
              ),
            ]))
          : require$$0.createCommentVNode('', !0),
        e.module.options.remoteFunc
          ? (require$$0.openBlock(),
            require$$0.createBlock(
              p,
              {
                key: 1,
                modelValue: e.module.options.defaultValue,
                'onUpdate:modelValue': t[1] || (t[1] = (o) => (e.module.options.defaultValue = o)),
                inputlabel: e.module.options.inputlabel,
                'onUpdate:inputlabel': t[2] || (t[2] = (o) => (e.module.options.inputlabel = o)),
                fields: e.module.options.fields,
                width: e.module.options.floatWidth,
                disabled: e.module.options.disabled,
                columns: e.module.options.columns,
                url: e.requestApi,
                requestArgs: e.requestArgsComputed,
                filterCode: e.module.options.filterCode,
                pagination: e.module.options.pagination,
                onRowDblclick: e.rowDblclick,
              },
              require$$0.createSlots({ _: 2 }, [
                e.module.options.elements.length > 0
                  ? {
                      name: 'search',
                      fn: require$$0.withCtx(({ query: o }) => [
                        (require$$0.openBlock(!0),
                        require$$0.createElementBlock(
                          require$$0.Fragment,
                          null,
                          require$$0.renderList(
                            e.module.options.elements,
                            (r, s) => (
                              require$$0.openBlock(),
                              require$$0.createBlock(
                                u,
                                {
                                  key: r.key,
                                  selectWidget: e.widgetFormSelect,
                                  element: r,
                                  onClick: require$$0.withModifiers((i) => e.handleItemClick(r), ['stop']),
                                  onDelete: (i) => e.handleDeleteClick(s, e.module.options.elements),
                                },
                                null,
                                8,
                                ['selectWidget', 'element', 'onClick', 'onDelete']
                              )
                            )
                          ),
                          128
                        )),
                        e.module.options.elements.length > 0
                          ? (require$$0.openBlock(),
                            require$$0.createBlock(
                              m,
                              { key: 0, type: 'primary', onClick: o },
                              { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u67E5\u8BE2')]), _: 2 },
                              1032,
                              ['onClick']
                            ))
                          : require$$0.createCommentVNode('', !0),
                      ]),
                      key: '0',
                    }
                  : void 0,
              ]),
              1032,
              [
                'modelValue',
                'inputlabel',
                'fields',
                'width',
                'disabled',
                'columns',
                'url',
                'requestArgs',
                'filterCode',
                'pagination',
                'onRowDblclick',
              ]
            ))
          : (require$$0.openBlock(),
            require$$0.createBlock(
              p,
              {
                key: 2,
                modelValue: e.module.options.defaultValue,
                'onUpdate:modelValue': t[3] || (t[3] = (o) => (e.module.options.defaultValue = o)),
                inputlabel: e.module.options.inputlabel,
                'onUpdate:inputlabel': t[4] || (t[4] = (o) => (e.module.options.inputlabel = o)),
                fields: e.module.options.fields,
                width: e.module.options.floatWidth,
                data: e.module.options.options,
                disabled: e.module.options.disabled,
                requestArgs: e.requestArgsComputed,
                filterCode: e.module.options.filterCode,
                columns: e.module.options.columns,
                pagination: e.module.options.pagination,
                onRowDblclick: e.rowDblclick,
              },
              require$$0.createSlots({ _: 2 }, [
                e.module.options.elements.length > 0
                  ? {
                      name: 'search',
                      fn: require$$0.withCtx(({ query: o }) => [
                        (require$$0.openBlock(!0),
                        require$$0.createElementBlock(
                          require$$0.Fragment,
                          null,
                          require$$0.renderList(
                            e.module.options.elements,
                            (r, s) => (
                              require$$0.openBlock(),
                              require$$0.createBlock(
                                u,
                                {
                                  key: r.key,
                                  selectWidget: e.widgetFormSelect,
                                  element: r,
                                  onClick: require$$0.withModifiers((i) => e.handleItemClick(r), ['stop']),
                                  onDelete: (i) => e.handleDeleteClick(s, e.module.options.elements),
                                },
                                null,
                                8,
                                ['selectWidget', 'element', 'onClick', 'onDelete']
                              )
                            )
                          ),
                          128
                        )),
                        e.module.options.elements.length > 0
                          ? (require$$0.openBlock(),
                            require$$0.createBlock(
                              m,
                              { key: 0, type: 'primary', onClick: o },
                              { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u67E5\u8BE2')]), _: 2 },
                              1032,
                              ['onClick']
                            ))
                          : require$$0.createCommentVNode('', !0),
                      ]),
                      key: '0',
                    }
                  : void 0,
              ]),
              1032,
              [
                'modelValue',
                'inputlabel',
                'fields',
                'width',
                'data',
                'disabled',
                'requestArgs',
                'filterCode',
                'columns',
                'pagination',
                'onRowDblclick',
              ]
            )),
      ],
      64
    )
  )
}
var v_combogrid = index._export_sfc(_sfc_main, [['render', _sfc_render]])
exports.default = v_combogrid
