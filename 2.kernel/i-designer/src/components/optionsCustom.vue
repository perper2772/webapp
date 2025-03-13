<template>
  <Draggable tag="ul" item-key="index" ghostClass="ghost" handle=".drag-item1" :group="{ name: 'params' }" :list="options">
    <template #item="{ element, index }">
      <li style="display: flex; align-items: center; margin-bottom: 5px">
        key:<el-input v-model="element.value" /> label: <el-input v-model="element.label" />
        <v-icon style="margin: 0 5px; cursor: move" iconClass="item" className="drag-item1" />
        <el-button type="primary" circle @click="handleInparameterRemove(index)">
          <v-icon value="el#Delete" />
        </el-button>
      </li>
    </template>
  </Draggable>
  <el-button type="primary" @click="handleInparameterOption">添加选项</el-button>
</template>

<script lang="ts" setup>
  import { computed } from 'vue'
  import Draggable from 'vuedraggable'

  const props = defineProps({
    modelValue: {
      type: Array,
      default: () => [],
    },
  })

  const emits = defineEmits(['update:modelValue'])

  // 绑定值
  const options = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  const handleInparameterOption = () => {
    options.value = options.value || []
    const index = options.value.length + 1
    options.value.push({
      label: `label ${index}`,
      value: `value ${index}`,
    })
  }

  const handleInparameterRemove = (index: number) => {
    options.value.splice(index, 1)
  }
</script>
