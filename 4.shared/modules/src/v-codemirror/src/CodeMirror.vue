<script setup lang="ts">
  import type { CSSProperties } from 'vue'
  import { ref, watch } from 'vue'
  import { Codemirror } from 'vue-codemirror'
  import { vue } from '@codemirror/lang-vue'
  import { oneDark } from '@codemirror/theme-one-dark'
  import { xml } from '@codemirror/lang-xml'
  import { javascript } from '@codemirror/lang-javascript'
  import { java } from '@codemirror/lang-java'
  // import { yaml } from '@codemirror/lang-yaml'

  interface Props {
    codeStyle?: CSSProperties // 代码样式
    dark?: boolean // 是否暗黑主题
    code?: string // 代码字符串
    // placeholder?: string // 占位文本
    // autofocus?: boolean // 自动聚焦
    // disabled?: boolean // 禁用输入行为和更改状态
    // indentWithTab?: boolean // 启用tab按键
    // tabSize?: number // tab按键缩进空格数
  }
  const props = withDefaults(defineProps<Props>(), {
    // placeholder: 'Code goes here...',
    codeStyle: () => {
      return {}
    },
    dark: false,
    code: '',
    // autofocus: false,
    // disabled: false,
    // indentWithTab: true,
    // tabSize: 2
  })
  const extensions = props.dark
    ? [yaml(), vue(), oneDark, xml(), javascript(), java()]
    : [yaml(), vue(), xml(), javascript(), java()]
  const codeValue = ref(props.code)
  defineOptions({ name: 'v-codemirror' })
  watch(
    () => props.code,
    (newVal, oldVal) => {
      codeValue.value = newVal
    },
    { deep: true }
  )

  const emits = defineEmits(['update:code', 'ready', 'change', 'focus', 'blur'])
  function handleReady(payload: any) {
    // console.log('ready')
    emits('ready', payload)
  }
  function onChange(value: string, viewUpdate: any) {
    emits('change', value, viewUpdate)
    emits('update:code', value)
  }
  function onFocus(viewUpdate: any) {
    emits('focus', viewUpdate)
  }
  function onBlur(viewUpdate: any) {
    emits('blur', viewUpdate)
  }
</script>
<template>
  <Codemirror
    v-model="codeValue"
    :style="codeStyle"
    :extensions="extensions"
    @ready="handleReady"
    @change="onChange"
    @focus="onFocus"
    @blur="onBlur"
    v-bind="$attrs"
  />
</template>
<style lang="scss" scoped>
  :deep(.cm-editor) {
    border-radius: 8px;
    outline: none;
    border: 1px solid transparent;
    .cm-scroller {
      border-radius: 8px;
    }
  }
</style>
