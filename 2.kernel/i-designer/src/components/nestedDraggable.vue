<template>
  <draggable
    :list="list"
    :class="class"
    :item-key="itemKey"
    :ghostClass="ghostClass"
    :handle="handle"
    :animation="animation"
    :group="group"
    @add="handleMoveAdd"
    @end="positionMoveEnd"
    @start="positionMoveStart"
    v-bind="$attrs"
  >
    <template #item="{ element, index }">
      <transition-group :name="name" :tag="tag">
        <slot name="item" :element="element" :index="index"></slot>
      </transition-group>
    </template>
  </draggable>
</template>

<script setup>
  import draggable from 'vuedraggable'

  defineOptions({ name: 'nested-draggable' })

  // 接收父组件传来的方法
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    module: {
      type: Object,
      default: () => ({}),
    },
    group: {
      type: Object,
      default: () => ({ name: 'form-design' }),
    },
    handle: {
      type: String,
      default: '',
    },
    animation: {
      type: Number,
      default: 200,
    },
    class: {
      type: String,
      default: '',
    },
    itemKey: {
      type: String,
      default: 'key',
    },
    ghostClass: {
      type: String,
      default: 'ghost',
    },
    configType: String,
    list: Array,
    name: {
      type: String,
      default: 'fade',
    },
    tag: {
      type: String,
      default: 'div',
    },
  })

  const emit = defineEmits(['add', 'end', 'start'])

  const handleMoveAdd = (e) => {
    console.log('addadd', e)
    emit('add', e)
  }

  const positionMoveEnd = (e) => {
    emit('end', e)
  }

  const positionMoveStart = (e) => {
    console.log(`output->start, e`, e)
    emit('start', e)
  }
</script>
