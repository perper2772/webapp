<template>
  <dictSelect
    v-model="modelinput"
    v-model:inputlabel="labelValue"
    :options="codeOptions"
    code="dictItemCode"
    label="dictItemName"
    :params="{ dictCode: code, orgId: state.LOGON['ORG.ID'], pageNum: 1, pageSize: 1000 }"
    :placeholder="placeholder"
    v-bind="$attrs"
  />
</template>

<script lang="ts" setup>
  import { getCurrentInstance, reactive, computed } from 'vue'
  import { useDictStore } from '@e-hit/shared--stores'
  import { GET_LOGON } from '@e-hit/shared--utils'
  import dictSelect from './dictSelect.vue'

  defineOptions({ name: 'v-dictionary' })
  const DictStore = useDictStore()

  export interface Option {
    label: string
    code: string
  }

  export type modelValue = string | number | null | (String | Number)[]
  export type url = string
  export type inputlabel = string | number
  export type placeholder = string
  export type code = string
  export type label = string
  export type params = Record<string, unknown>
  export type type = string
  export type options = Option[]
  export type filterable = true | false // 是否过滤搜索
  export type remote = true | false // 是否远程搜索
  export type autoSelect = true | false // 默认是否选中第一条
  export type initFetch = true | false //首次是否请求   默认请求
  export interface Props {
    modelValue?: modelValue
    inputlabel?: inputlabel
    placeholder?: placeholder
    url?: url
    code?: code
    label?: label
    params?: params
    type?: type
    options?: options
    filterable?: filterable
    remote?: remote
    autoSelect?: autoSelect
    initFetch?: initFetch
  }

  const { proxy } = getCurrentInstance()

  const dictsList = DictStore.GET_DICTS()
  const codeOptions = computed(() => dictsList.filter((it) => it.dictCode === props.code))

  // console.log(`dictList->ttt`, ttt)

  const state = reactive<{
    loading: boolean
    options: options
  }>({
    loading: false,
    options: [],
    LOGON: GET_LOGON(),
  })

  const props = withDefaults(defineProps<Props>(), {
    type: 'post',
    modelValue: '',
    placeholder: '请选择',
    label: 'label',
    code: 'value',
    filterable: true, // 默认都可以搜索
    remote: false,
    autoSelect: false,
    initFetch: true,
  })
  const emits = defineEmits(['update:modelValue', 'update:inputlabel'])

  // 默认值
  const modelinput = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  // 显示值
  const labelValue = computed({
    get: () => props.inputlabel,
    set: (val) => {
      console.log(`output->val`, val)
      emits('update:inputlabel', val)
    },
  })
</script>

<style lang="scss" scoped></style>
