import {
  defineComponent,
  getCurrentInstance,
  inject,
  resolveComponent,
  openBlock,
  createElementBlock,
  Fragment,
  createVNode,
  withCtx,
  createBlock,
  withModifiers,
  renderList,
  TransitionGroup,
  createCommentVNode,
  createElementVNode,
} from 'vue'
import {
  a as _sfc_main$1,
  w as widgetFormItem,
  D as Draggable,
  S as SvgIcon,
  g as guid,
  _ as _export_sfc,
} from './index-EEmAF30X.js'
import 'element-plus'
import '@element-plus/icons-vue'
const _sfc_main = defineComponent({
    name: 'v_combogrid',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {
      nestedDraggable: _sfc_main$1,
      widgetFormItem,
      draggable: Draggable,
      SvgIcon,
    },
    setup(props, context) {
      const { proxy } = getCurrentInstance(),
        _this = proxy,
        widgetFormSelect = inject('widgetFormSelect', () => {}),
        handleItemClick = (e) => {
          setSelectWidget(e)
        },
        handleDeleteClick = (e, t) => {
          t.splice(e, 1)
        },
        setSelectWidget = inject('setSelectWidget', (e) => {}),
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
              const l = n.label.replace(/\s+/g, '')
              t[l] = n.value
            }),
            t
          )
        },
        handleMoveAdd = (e) => {
          console.log('流程引擎流程引擎流程引擎', e),
            e.item._underlying_vm_.type == 'position' &&
              ((e.item._underlying_vm_.options.top = e.originalEvent.offsetY + 'px'),
              (e.item._underlying_vm_.options.left = e.originalEvent.offsetX + 'px'))
          const { newIndex: t } = e,
            n = guid(),
            l = JSON.parse(JSON.stringify(props.module.options.elements || []))
          ;(l[t] = {
            ...l[t],
            key: n,
            model: `${l[t].type}_${n}`,
            rules: [],
          }),
            console.log('eventt event', e),
            console.log('output->list', n, t),
            (props.module.options.elements = l),
            setSelectWidget(l[t])
        }
      return {
        focus,
        change,
        blur,
        rowDblclick,
        aryToObj,
        handleMoveAdd,
        handleItemClick,
        handleDeleteClick,
        widgetFormSelect,
        // ...toRefs(state),
      }
    },
  }),
  _hoisted_1 = {
    key: 0,
    class: 'v_combogrid_header_slot',
  },
  _hoisted_2 = {
    key: 0,
    class: 'widget-view-action widget-col-action',
  },
  _hoisted_3 = {
    key: 1,
    class: 'widget-view-drag widget-col-drag',
  },
  _hoisted_4 = /* @__PURE__ */ createElementVNode('div', null, ' ffff ', -1),
  _hoisted_5 = /* @__PURE__ */ createElementVNode('div', null, ' ffff ', -1)
function _sfc_render(e, t, n, l, C, b) {
  const a = resolveComponent('widgetFormItem'),
    r = resolveComponent('nestedDraggable'),
    g = resolveComponent('el-col'),
    c = resolveComponent('SvgIcon'),
    k = resolveComponent('el-row'),
    m = resolveComponent('v-combogrid')
  return (
    openBlock(),
    createElementBlock(
      Fragment,
      null,
      [
        e.module.options.slotHeader
          ? (openBlock(),
            createElementBlock('div', _hoisted_1, [
              createVNode(
                r,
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
                  item: withCtx(({ element: o, index: p }) => [
                    o.type === 'grid'
                      ? (openBlock(),
                        createBlock(
                          k,
                          {
                            class: 'widget-col widget-view',
                            type: 'flex',
                            key: o.key,
                            gutter: o.options.gutter ?? 0,
                            justify: o.options.justify,
                            align: o.options.align,
                            onClick: withModifiers((i) => e.handleItemClick(o), ['stop']),
                          },
                          {
                            default: withCtx(() => {
                              var i, u
                              return [
                                (openBlock(!0),
                                createElementBlock(
                                  Fragment,
                                  null,
                                  renderList(
                                    o.columns,
                                    (s, f) => (
                                      openBlock(),
                                      createBlock(
                                        g,
                                        {
                                          key: f,
                                          span: s.span ?? 0,
                                        },
                                        {
                                          default: withCtx(() => [
                                            createVNode(
                                              r,
                                              {
                                                class: 'widget-col-list',
                                                'item-key': 'key',
                                                ghostClass: 'ghost',
                                                handle: '.drag-widget',
                                                animation: 200,
                                                group: { name: 'form-design' },
                                                'no-transition-on-drag': !0,
                                                list: s.list,
                                              },
                                              {
                                                item: withCtx(({ element: d, index: w }) => [
                                                  createVNode(
                                                    TransitionGroup,
                                                    {
                                                      name: 'fade',
                                                      tag: 'div',
                                                    },
                                                    {
                                                      default: withCtx(() => [
                                                        (openBlock(),
                                                        createBlock(
                                                          a,
                                                          {
                                                            key: d.key,
                                                            element: d,
                                                            selectWidget: e.widgetFormSelect,
                                                            onClick: withModifiers((h) => e.handleItemClick(d), ['stop']),
                                                            onDelete: (h) => e.handleDeleteClick(w, s.list),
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
                                  ),
                                  128
                                )),
                                ((i = e.widgetFormSelect) == null ? void 0 : i.key) === o.key
                                  ? (openBlock(),
                                    createElementBlock('div', _hoisted_2, [
                                      createVNode(
                                        c,
                                        {
                                          iconClass: 'delete',
                                          onClick: withModifiers(
                                            (s) => e.handleDeleteClick(p, e.module.options.elements),
                                            ['stop']
                                          ),
                                        },
                                        null,
                                        8,
                                        ['onClick']
                                      ),
                                    ]))
                                  : createCommentVNode('', !0),
                                ((u = e.widgetFormSelect) == null ? void 0 : u.key) === o.key
                                  ? (openBlock(),
                                    createElementBlock('div', _hoisted_3, [
                                      createVNode(c, {
                                        iconClass: 'Rank',
                                        className: 'drag-widget',
                                      }),
                                    ]))
                                  : createCommentVNode('', !0),
                              ]
                            }),
                            _: 2,
                          },
                          1032,
                          ['gutter', 'justify', 'align', 'onClick']
                        ))
                      : (openBlock(),
                        createBlock(
                          a,
                          {
                            key: o.key,
                            selectWidget: e.widgetFormSelect,
                            element: o,
                            onClick: withModifiers((i) => e.handleItemClick(o), ['stop']),
                            onDelete: (i) => e.handleDeleteClick(p, e.module.options.elements),
                          },
                          null,
                          8,
                          ['selectWidget', 'element', 'onClick', 'onDelete']
                        )),
                  ]),
                  _: 1,
                },
                8,
                ['list']
              ),
            ]))
          : createCommentVNode('', !0),
        e.module.options.remoteFunc
          ? (openBlock(),
            createBlock(
              m,
              {
                key: 1,
                modelValue: e.module.options.defaultValue,
                'onUpdate:modelValue': t[1] || (t[1] = (o) => (e.module.options.defaultValue = o)),
                inputlabel: e.module.options.inputlabel,
                'onUpdate:inputlabel': t[2] || (t[2] = (o) => (e.module.options.inputlabel = o)),
                fields: e.module.options.fields,
                width: e.module.options.width,
                disabled: e.module.options.disabled,
                columns: e.module.options.columns,
                url: e.module.options.remoteFunc,
                requestArgs: e.aryToObj(e.module.options.requestArgs),
                filterCode: e.module.options.filterCode,
                pagination: e.module.options.pagination,
                onRowDblclick: e.rowDblclick,
              },
              {
                search: withCtx(() => [_hoisted_4]),
                _: 1,
              },
              8,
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
          : (openBlock(),
            createBlock(
              m,
              {
                key: 2,
                modelValue: e.module.options.defaultValue,
                'onUpdate:modelValue': t[3] || (t[3] = (o) => (e.module.options.defaultValue = o)),
                inputlabel: e.module.options.inputlabel,
                'onUpdate:inputlabel': t[4] || (t[4] = (o) => (e.module.options.inputlabel = o)),
                fields: e.module.options.fields,
                width: e.module.options.width,
                data: e.module.options.options,
                disabled: e.module.options.disabled,
                columns: e.module.options.columns,
                pagination: e.module.options.pagination,
                onRowDblclick: e.rowDblclick,
              },
              {
                search: withCtx(() => [_hoisted_5]),
                _: 1,
              },
              8,
              ['modelValue', 'inputlabel', 'fields', 'width', 'data', 'disabled', 'columns', 'pagination', 'onRowDblclick']
            )),
      ],
      64
    )
  )
}
const v_combogrid = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_combogrid as default }
