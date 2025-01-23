import {
  defineComponent as k,
  getCurrentInstance as F,
  computed as B,
  resolveComponent as i,
  openBlock as b,
  createElementBlock as U,
  Fragment as E,
  createVNode as e,
  withCtx as t,
  createTextVNode as m,
  createElementVNode as v,
  createBlock as h,
} from 'vue'
import { D as $, S as A, _ as I } from './index-EEmAF30X.js'
const N = k({
    name: 'v_combogrid_config',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {
      Draggable: $,
      SvgIcon: A,
    },
    setup(l, n) {
      const { proxy: C } = F(),
        a = C,
        y = (u) => {
          a.module.type, a.module.options.columns.splice(u, 1)
        },
        _ = () => {
          const u = a.module.options.columns.length + 1
          a.module.options.columns.push({
            label: `label ${u}`,
            prop: `prop ${u}`,
          })
        },
        V = () => {
          const u = a.module.options.options.length + 1
          a.module.options.options.push({
            label: `label ${u}`,
            value: `value ${u}`,
          })
        },
        r = () => {
          const u = a.module.options.requestArgs.length + 1
          a.module.options.requestArgs.push({
            label: `label ${u}`,
            value: `value ${u}`,
          })
        },
        d = (u) => {
          a.module.type, a.module.options.options.splice(u, 1)
        },
        g = (u) => {
          a.module.options.requestArgs.splice(u, 1)
        },
        p = B({
          get() {
            return JSON.stringify(a.module.options.options)
          },
          set(u) {
            a.module.options.options = JSON.parse(u)
          },
        })
      return {
        handleColumnsRemove: y,
        handleInsertColumns: _,
        handleOptionsRemove: d,
        handleInsertOption: V,
        handleInparameterRemove: g,
        handleInparameterOption: r,
        staticData: p,
      }
    },
  }),
  O = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } },
  R = { style: { display: 'flex' } },
  S = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } }
function q(l, n, C, a, y, _) {
  const V = i('el-button'),
    r = i('SvgIcon'),
    d = i('el-input'),
    g = i('Draggable'),
    p = i('el-form-item'),
    u = i('el-radio-button'),
    f = i('el-radio-group'),
    D = i('el-space')
  return (
    b(),
    U(
      E,
      null,
      [
        e(
          p,
          { label: '表格列设置' },
          {
            default: t(() => [
              e(
                V,
                {
                  type: 'primary',
                  onClick: l.handleInsertColumns,
                },
                {
                  default: t(() => [m('添加列')]),
                  _: 1,
                },
                8,
                ['onClick']
              ),
              e(
                g,
                {
                  tag: 'ul',
                  'item-key': 'index',
                  ghostClass: 'ghost',
                  handle: '.drag-item',
                  group: { name: 'columns' },
                  list: l.module.options.columns,
                },
                {
                  item: t(({ element: o, index: c }) => [
                    v('div', O, [
                      e(r, {
                        style: { margin: '0 5px', cursor: 'move' },
                        iconClass: 'RemoveFilled',
                        className: 'drag-item',
                      }),
                      e(
                        d,
                        {
                          modelValue: o.prop,
                          'onUpdate:modelValue': (s) => (o.prop = s),
                        },
                        null,
                        8,
                        ['modelValue', 'onUpdate:modelValue']
                      ),
                      e(
                        d,
                        {
                          modelValue: o.label,
                          'onUpdate:modelValue': (s) => (o.label = s),
                        },
                        null,
                        8,
                        ['modelValue', 'onUpdate:modelValue']
                      ),
                      e(
                        d,
                        {
                          modelValue: o.width,
                          'onUpdate:modelValue': (s) => (o.width = s),
                          modelModifiers: { number: !0 },
                          placeholder: '列宽',
                        },
                        null,
                        8,
                        ['modelValue', 'onUpdate:modelValue']
                      ),
                      e(
                        r,
                        {
                          iconClass: 'delete',
                          onClick: (s) => l.handleColumnsRemove(c),
                        },
                        null,
                        8,
                        ['onClick']
                      ),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ['list']
              ),
            ]),
            _: 1,
          }
        ),
        e(
          p,
          { label: '表单选中数据回显值' },
          {
            default: t(() => [
              v('div', R, [
                e(
                  d,
                  {
                    modelValue: l.module.options.fields[0],
                    'onUpdate:modelValue': n[0] || (n[0] = (o) => (l.module.options.fields[0] = o)),
                    modelModifiers: { number: !0 },
                  },
                  null,
                  8,
                  ['modelValue']
                ),
                e(
                  d,
                  {
                    modelValue: l.module.options.fields[1],
                    'onUpdate:modelValue': n[1] || (n[1] = (o) => (l.module.options.fields[1] = o)),
                    modelModifiers: { number: !0 },
                  },
                  null,
                  8,
                  ['modelValue']
                ),
              ]),
            ]),
            _: 1,
          }
        ),
        e(
          p,
          { label: '选项' },
          {
            default: t(() => [
              e(
                f,
                {
                  modelValue: l.module.options.remote,
                  'onUpdate:modelValue': n[2] || (n[2] = (o) => (l.module.options.remote = o)),
                },
                {
                  default: t(() => [
                    e(
                      u,
                      { value: !1 },
                      {
                        default: t(() => [m('静态数据')]),
                        _: 1,
                      }
                    ),
                    e(
                      u,
                      { value: !0 },
                      {
                        default: t(() => [m('远端数据')]),
                        _: 1,
                      }
                    ),
                  ]),
                  _: 1,
                },
                8,
                ['modelValue']
              ),
              l.module.options.remote
                ? (b(),
                  U(
                    E,
                    { key: 0 },
                    [
                      e(
                        D,
                        {
                          alignment: 'start',
                          direction: 'vertical',
                          style: { 'margin-top': '6px', 'margin-bottom': '6px' },
                        },
                        {
                          default: t(() => [
                            e(
                              d,
                              {
                                modelValue: l.module.options.remoteFunc,
                                'onUpdate:modelValue': n[3] || (n[3] = (o) => (l.module.options.remoteFunc = o)),
                              },
                              {
                                prepend: t(() => [m(' 远端方法 ')]),
                                _: 1,
                              },
                              8,
                              ['modelValue']
                            ),
                            e(
                              d,
                              {
                                modelValue: l.module.options.props.label,
                                'onUpdate:modelValue': n[4] || (n[4] = (o) => (l.module.options.props.label = o)),
                              },
                              {
                                prepend: t(() => [m(' 标签 ')]),
                                _: 1,
                              },
                              8,
                              ['modelValue']
                            ),
                            e(
                              d,
                              {
                                modelValue: l.module.options.props.value,
                                'onUpdate:modelValue': n[5] || (n[5] = (o) => (l.module.options.props.value = o)),
                              },
                              {
                                prepend: t(() => [m(' 值 ')]),
                                _: 1,
                              },
                              8,
                              ['modelValue']
                            ),
                          ]),
                          _: 1,
                        }
                      ),
                      e(
                        g,
                        {
                          tag: 'ul',
                          'item-key': 'index',
                          ghostClass: 'ghost',
                          handle: '.drag-item1',
                          group: { name: 'params' },
                          list: l.module.options.requestArgs,
                        },
                        {
                          item: t(({ element: o, index: c }) => [
                            v('li', S, [
                              e(
                                d,
                                {
                                  modelValue: o.value,
                                  'onUpdate:modelValue': (s) => (o.value = s),
                                },
                                null,
                                8,
                                ['modelValue', 'onUpdate:modelValue']
                              ),
                              e(
                                d,
                                {
                                  modelValue: o.label,
                                  'onUpdate:modelValue': (s) => (o.label = s),
                                },
                                null,
                                8,
                                ['modelValue', 'onUpdate:modelValue']
                              ),
                              e(r, {
                                style: { margin: '0 5px', cursor: 'move' },
                                iconClass: 'item',
                                className: 'drag-item1',
                              }),
                              e(
                                V,
                                {
                                  type: 'primary',
                                  circle: '',
                                  onClick: (s) => l.handleInparameterRemove(c),
                                },
                                {
                                  default: t(() => [e(r, { iconClass: 'delete' })]),
                                  _: 2,
                                },
                                1032,
                                ['onClick']
                              ),
                            ]),
                          ]),
                          _: 1,
                        },
                        8,
                        ['list']
                      ),
                      e(
                        V,
                        {
                          type: 'primary',
                          onClick: l.handleInparameterOption,
                        },
                        {
                          default: t(() => [m('添加入参')]),
                          _: 1,
                        },
                        8,
                        ['onClick']
                      ),
                      e(
                        p,
                        {
                          label: '搜索关键字',
                          style: { width: '100%', 'margin-top': '6px' },
                        },
                        {
                          default: t(() => [
                            e(
                              d,
                              {
                                modelValue: l.module.options.filterCode,
                                'onUpdate:modelValue': n[6] || (n[6] = (o) => (l.module.options.filterCode = o)),
                              },
                              null,
                              8,
                              ['modelValue']
                            ),
                          ]),
                          _: 1,
                        }
                      ),
                    ],
                    64
                  ))
                : (b(),
                  h(
                    d,
                    {
                      key: 1,
                      type: 'textarea',
                      modelValue: l.staticData,
                      'onUpdate:modelValue': n[7] || (n[7] = (o) => (l.staticData = o)),
                      placeholder: '',
                    },
                    null,
                    8,
                    ['modelValue']
                  )),
            ]),
            _: 1,
          }
        ),
        e(
          p,
          { label: '是否分页' },
          {
            default: t(() => [
              e(
                f,
                {
                  modelValue: l.module.options.pagination,
                  'onUpdate:modelValue': n[8] || (n[8] = (o) => (l.module.options.pagination = o)),
                },
                {
                  default: t(() => [
                    e(
                      u,
                      { value: !1 },
                      {
                        default: t(() => [m('否')]),
                        _: 1,
                      }
                    ),
                    e(
                      u,
                      { value: !0 },
                      {
                        default: t(() => [m('是')]),
                        _: 1,
                      }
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
        e(
          p,
          { label: '自定义查询区域' },
          {
            default: t(() => [
              e(
                f,
                {
                  modelValue: l.module.options.slotHeader,
                  'onUpdate:modelValue': n[9] || (n[9] = (o) => (l.module.options.slotHeader = o)),
                },
                {
                  default: t(() => [
                    e(
                      u,
                      { value: !1 },
                      {
                        default: t(() => [m('否')]),
                        _: 1,
                      }
                    ),
                    e(
                      u,
                      { value: !0 },
                      {
                        default: t(() => [m('是')]),
                        _: 1,
                      }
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
      ],
      64
    )
  )
}
const H = /* @__PURE__ */ I(N, [['render', q]])
export { H as default }
