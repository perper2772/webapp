import {
  defineComponent as I,
  ref as F,
  getCurrentInstance as D,
  resolveComponent as p,
  openBlock as C,
  createElementBlock as v,
  Fragment as b,
  createVNode as e,
  withCtx as n,
  createTextVNode as m,
  createElementVNode as f,
} from 'vue'
import { D as E, S as $, _ as B } from './index-EEmAF30X.js'
const R = I({
    name: 'v_combogrid_config',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {
      Draggable: E,
      SvgIcon: $,
    },
    setup(o, a) {
      const y = F(!1),
        { proxy: h } = D(),
        d = h
      return {
        scriptVisible: y,
        handleColumnsRemove: (t) => {
          d.module.type, d.module.options.columns.splice(t, 1)
        },
        handleInsertColumns: () => {
          const t = d.module.options.columns.length + 1
          console.log('output->_this', d),
            d.module.options.columns.push({
              label: `label ${t}`,
              prop: `prop ${t}`,
            })
        },
        handleOptionsRemove: (t) => {
          d.module.type, d.module.options.data.splice(t, 1)
        },
        handleInsertOption: () => {
          const t = d.module.options.data.length + 1
          d.module.options.data.push({
            label: `label ${t}`,
            value: `value ${t}`,
          })
        },
        handleInparameterRemove: (t) => {
          d.module.options.requestArgs.splice(t, 1)
        },
        handleInparameterOption: () => {
          const t = d.module.options.requestArgs.length + 1
          d.module.options.requestArgs.push({
            label: `label ${t}`,
            value: `value ${t}`,
          })
        },
      }
    },
  }),
  O = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } },
  A = { style: { display: 'flex' } },
  N = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } },
  q = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } }
function w(o, a, y, h, d, U) {
  const r = p('el-button'),
    i = p('SvgIcon'),
    s = p('el-input'),
    c = p('Draggable'),
    g = p('el-form-item'),
    t = p('el-radio-button'),
    _ = p('el-radio-group'),
    k = p('el-space')
  return (
    C(),
    v(
      b,
      null,
      [
        e(
          g,
          { label: '表格列设置' },
          {
            default: n(() => [
              e(
                r,
                {
                  type: 'primary',
                  onClick: o.handleInsertColumns,
                },
                {
                  default: n(() => [m('添加列')]),
                  _: 1,
                },
                8,
                ['onClick']
              ),
              e(
                c,
                {
                  tag: 'ul',
                  'item-key': 'index',
                  ghostClass: 'ghost',
                  handle: '.drag-item',
                  group: { name: 'columns' },
                  list: o.module.options.columns,
                },
                {
                  item: n(({ element: l, index: V }) => [
                    f('div', O, [
                      e(i, {
                        style: { margin: '0 5px', cursor: 'move' },
                        iconClass: 'RemoveFilled',
                        className: 'drag-item',
                      }),
                      e(
                        s,
                        {
                          modelValue: l.prop,
                          'onUpdate:modelValue': (u) => (l.prop = u),
                        },
                        null,
                        8,
                        ['modelValue', 'onUpdate:modelValue']
                      ),
                      e(
                        s,
                        {
                          modelValue: l.label,
                          'onUpdate:modelValue': (u) => (l.label = u),
                        },
                        null,
                        8,
                        ['modelValue', 'onUpdate:modelValue']
                      ),
                      e(
                        s,
                        {
                          modelValue: l.width,
                          'onUpdate:modelValue': (u) => (l.width = u),
                          modelModifiers: { number: !0 },
                          placeholder: '列宽',
                        },
                        null,
                        8,
                        ['modelValue', 'onUpdate:modelValue']
                      ),
                      e(
                        i,
                        {
                          iconClass: 'delete',
                          onClick: (u) => o.handleColumnsRemove(V),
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
          g,
          { label: '表单选中数据回显值' },
          {
            default: n(() => [
              f('div', A, [
                e(
                  s,
                  {
                    modelValue: o.module.options.fields[0],
                    'onUpdate:modelValue': a[0] || (a[0] = (l) => (o.module.options.fields[0] = l)),
                    modelModifiers: { number: !0 },
                  },
                  null,
                  8,
                  ['modelValue']
                ),
                e(
                  s,
                  {
                    modelValue: o.module.options.fields[1],
                    'onUpdate:modelValue': a[1] || (a[1] = (l) => (o.module.options.fields[1] = l)),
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
          g,
          { label: '选项' },
          {
            default: n(() => [
              e(
                _,
                {
                  modelValue: o.module.options.remote,
                  'onUpdate:modelValue': a[2] || (a[2] = (l) => (o.module.options.remote = l)),
                },
                {
                  default: n(() => [
                    e(
                      t,
                      { value: !1 },
                      {
                        default: n(() => [m('静态数据')]),
                        _: 1,
                      }
                    ),
                    e(
                      t,
                      { value: !0 },
                      {
                        default: n(() => [m('远端数据')]),
                        _: 1,
                      }
                    ),
                  ]),
                  _: 1,
                },
                8,
                ['modelValue']
              ),
              o.module.options.remote
                ? (C(),
                  v(
                    b,
                    { key: 0 },
                    [
                      e(
                        k,
                        {
                          alignment: 'start',
                          direction: 'vertical',
                          style: { 'margin-top': '6px', 'margin-bottom': '6px' },
                        },
                        {
                          default: n(() => [
                            e(
                              s,
                              {
                                modelValue: o.module.options.remoteFunc,
                                'onUpdate:modelValue': a[3] || (a[3] = (l) => (o.module.options.remoteFunc = l)),
                              },
                              {
                                prepend: n(() => [m(' 远端方法 ')]),
                                _: 1,
                              },
                              8,
                              ['modelValue']
                            ),
                            e(
                              s,
                              {
                                modelValue: o.module.options.props.label,
                                'onUpdate:modelValue': a[4] || (a[4] = (l) => (o.module.options.props.label = l)),
                              },
                              {
                                prepend: n(() => [m(' 标签 ')]),
                                _: 1,
                              },
                              8,
                              ['modelValue']
                            ),
                            e(
                              s,
                              {
                                modelValue: o.module.options.props.value,
                                'onUpdate:modelValue': a[5] || (a[5] = (l) => (o.module.options.props.value = l)),
                              },
                              {
                                prepend: n(() => [m(' 值 ')]),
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
                        c,
                        {
                          tag: 'ul',
                          'item-key': 'index',
                          ghostClass: 'ghost',
                          handle: '.drag-item1',
                          group: { name: 'params' },
                          list: o.module.options.requestArgs,
                        },
                        {
                          item: n(({ element: l, index: V }) => [
                            f('li', N, [
                              e(
                                s,
                                {
                                  modelValue: l.value,
                                  'onUpdate:modelValue': (u) => (l.value = u),
                                },
                                null,
                                8,
                                ['modelValue', 'onUpdate:modelValue']
                              ),
                              e(
                                s,
                                {
                                  modelValue: l.label,
                                  'onUpdate:modelValue': (u) => (l.label = u),
                                },
                                null,
                                8,
                                ['modelValue', 'onUpdate:modelValue']
                              ),
                              e(i, {
                                style: { margin: '0 5px', cursor: 'move' },
                                iconClass: 'item',
                                className: 'drag-item1',
                              }),
                              e(
                                r,
                                {
                                  type: 'primary',
                                  circle: '',
                                  onClick: (u) => o.handleInparameterRemove(V),
                                },
                                {
                                  default: n(() => [e(i, { iconClass: 'delete' })]),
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
                        r,
                        {
                          type: 'primary',
                          onClick: o.handleInparameterOption,
                        },
                        {
                          default: n(() => [m('添加入参')]),
                          _: 1,
                        },
                        8,
                        ['onClick']
                      ),
                      e(
                        g,
                        {
                          label: '搜索关键字',
                          style: { width: '100%', 'margin-top': '6px' },
                        },
                        {
                          default: n(() => [
                            e(
                              s,
                              {
                                modelValue: o.module.options.filterCode,
                                'onUpdate:modelValue': a[6] || (a[6] = (l) => (o.module.options.filterCode = l)),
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
                : (C(),
                  v(
                    b,
                    { key: 1 },
                    [
                      e(
                        c,
                        {
                          tag: 'ul',
                          'item-key': 'index',
                          ghostClass: 'ghost',
                          handle: '.drag-item1',
                          group: { name: 'options' },
                          list: o.module.options.options,
                        },
                        {
                          item: n(({ element: l, index: V }) => [
                            f('li', q, [
                              e(i, {
                                style: { margin: '0 5px', cursor: 'move' },
                                iconClass: 'RemoveFilled',
                                className: 'drag-item1',
                              }),
                              e(
                                s,
                                {
                                  modelValue: l.value,
                                  'onUpdate:modelValue': (u) => (l.value = u),
                                },
                                null,
                                8,
                                ['modelValue', 'onUpdate:modelValue']
                              ),
                              e(
                                s,
                                {
                                  modelValue: l.label,
                                  'onUpdate:modelValue': (u) => (l.label = u),
                                },
                                null,
                                8,
                                ['modelValue', 'onUpdate:modelValue']
                              ),
                              e(i, {
                                style: { margin: '0 5px', cursor: 'move' },
                                iconClass: 'item',
                                className: 'drag-item1',
                              }),
                              e(
                                r,
                                {
                                  type: 'primary',
                                  circle: '',
                                  onClick: (u) => o.handleOptionsRemove(V),
                                },
                                {
                                  default: n(() => [e(i, { iconClass: 'delete' })]),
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
                        r,
                        {
                          type: 'primary',
                          onClick: o.handleInsertOption,
                        },
                        {
                          default: n(() => [m('添加选项')]),
                          _: 1,
                        },
                        8,
                        ['onClick']
                      ),
                    ],
                    64
                  )),
            ]),
            _: 1,
          }
        ),
        e(
          g,
          { label: '是否分页' },
          {
            default: n(() => [
              e(
                _,
                {
                  modelValue: o.module.options.pagination,
                  'onUpdate:modelValue': a[7] || (a[7] = (l) => (o.module.options.pagination = l)),
                },
                {
                  default: n(() => [
                    e(
                      t,
                      { value: !1 },
                      {
                        default: n(() => [m('否')]),
                        _: 1,
                      }
                    ),
                    e(
                      t,
                      { value: !0 },
                      {
                        default: n(() => [m('是')]),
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
const j = /* @__PURE__ */ B(R, [['render', w]])
export { j as default }
