<template>
  <VSelect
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
  import VSelect from './vselect.vue'
  import { baseProps } from './baseProps'

  defineOptions({ name: 'v-dictionary' })
  const DictStore = useDictStore()

  const { proxy } = getCurrentInstance()!

  const dictsList = DictStore.GET_DICTS()
  const codeOptions = computed(() => dictsList.filter((it) => it.dictCode === props.code))

  // console.log(`dictList->ttt`, ttt)

  const state = reactive<{
    loading: boolean
    options: Record<string, any>[]
    LOGON: String
  }>({
    loading: false,
    options: [],
    LOGON: GET_LOGON(),
  })
  const props = defineProps(baseProps)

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
