<template>
  <el-radio-group v-model="modelinput" v-bind="$attrs" @change="change">
    <el-radio v-for="item in state.options" :label="item[code]">
      <slot :item="item">
        {{ item[label] }}
        <el-input v-if="modelinput === enterkey && item[code] === enterkey" v-model="supplementMsg" />
      </slot>
    </el-radio>
  </el-radio-group>
</template>

<script lang="ts" setup>
  import { getCurrentInstance, reactive, computed, watch } from 'vue'
  import { baseProps } from './baseProps'

  const props = defineProps(baseProps)

  defineOptions({ name: 'v-dictRadio' })
  const { proxy } = getCurrentInstance()!

  const state = reactive<{
    loading: boolean
    options: Record<string, any>[]
  }>({
    loading: false,
    options: [],
  })

  const emits = defineEmits(['update:modelValue', 'update:inputlabel', 'change'])

  // 默认值
  const modelinput = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  // 输入值
  const supplementMsg = computed({
    get: () => props.inputlabel,
    set: (val) => {
      emits('update:inputlabel', val)
    },
  })

  watch(
    () => props.params,
    (n, o) => {
      if (JSON.stringify(n) !== JSON.stringify(o)) {
        initData()
      }
    },
    { immediate: true }
  )

  watch(
    () => props.options,
    (n, o) => {
      state.options = n
    },
    { immediate: true }
  )

  //初始化请求
  function initData() {
    state.options = props.options || []

    if (state.options.length && props.url) console.warn(`dictSelect组件只需传一种数据展示的方法, url 和 options 只有一种可以使用`)
    if (!props.url && state.options.length) return

    proxy.$http.requestJSON(props.type || 'post', props.url, props.params).then((res: any) => {
      if (res.data) {
        state.options = Array.isArray(res.data) ? res.data : res.data.records
      }
    })
  }

  const change = (oldvalue: string | Number) => {
    // 将补充输入的内容清空
    if (supplementMsg.value) {
      supplementMsg.value = ''
    }

    // 返回选中数据行
    const item = state.options.find((it) => it[props.code] === oldvalue)
    emits('change', oldvalue, item)
  }
</script>

<style lang="scss" scoped></style>
