'use strict'
var a = require('vue'),
  g = require('./index.js')
const u = Object.assign(
  { name: 'nested-draggable' },
  {
    __name: 'nestedDraggable',
    props: {
      modelValue: { type: Boolean, default: !1 },
      module: { type: Object, default: () => ({}) },
      group: { type: Object, default: () => ({ name: 'form-design' }) },
      handle: { type: String, default: '' },
      animation: { type: Number, default: 200 },
      class: { type: String, default: '' },
      itemKey: { type: String, default: 'key' },
      ghostClass: { type: String, default: 'ghost' },
      configType: String,
      list: Array,
      name: { type: String, default: 'fade' },
      tag: { type: String, default: 'div' },
    },
    emits: ['add', 'end', 'start'],
    setup(t, { emit: s }) {
      const n = s,
        i = (e) => {
          console.log('addadd', e), n('add', e)
        },
        d = (e) => {
          n('end', e)
        },
        l = (e) => {
          console.log('output->start, e', e), n('start', e)
        }
      return (e, c) => (
        a.openBlock(),
        a.createBlock(
          a.unref(g.Draggable),
          a.mergeProps(
            {
              list: t.list,
              class: t.class,
              'item-key': t.itemKey,
              ghostClass: t.ghostClass,
              handle: t.handle,
              animation: t.animation,
              group: t.group,
              onAdd: i,
              onEnd: d,
              onStart: l,
            },
            e.$attrs
          ),
          {
            item: a.withCtx(({ element: o, index: r }) => [
              a.createVNode(
                a.TransitionGroup,
                { name: t.name, tag: t.tag },
                { default: a.withCtx(() => [a.renderSlot(e.$slots, 'item', { element: o, index: r })]), _: 2 },
                1032,
                ['name', 'tag']
              ),
            ]),
            _: 3,
          },
          16,
          ['list', 'class', 'item-key', 'ghostClass', 'handle', 'animation', 'group']
        )
      )
    },
  }
)
var m = u
exports.NestedDraggable = m
