<template>
  <v-window v-if="dialogueVisible" title="" v-model="dialogueVisible">
    dialogueVisible
    {{ state.component }}
    <component :is="state.component" />
  </v-window>
</template>

<script setup>
  import { reactive, computed, getCurrentInstance } from 'vue'
  import microApp from '@micro-zoe/micro-app'

  // 子组件触发父组件方法
  const emits = defineEmits(['update:modelValue', 'done'])

  // 弹框开关
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  // 接收父组件传来的方法
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    form: {
      type: Object,
      default: () => ({}),
    },
  })

  console.log('addGlobalDataListener')
  microApp.addGlobalDataListener((data) => {
    console.log(`output->data222222222222222222222`, data)
  })

  // microApp.addDataListener('i-hos-dts', callback)
</script>

<style lang="scss" scoped></style>
