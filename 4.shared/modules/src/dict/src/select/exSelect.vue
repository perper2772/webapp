<template>
  <el-tooltip :visible="state.visible" ref="dropdownRef" placement="bottom" effect="light">
    <template #default>
      <div class="head" v-bind="$attrs">
        <slot name="head">
          <el-input
            v-model="modelinput"
            ref="Input"
            @focus="focus"
            :placeholder="placeholder"
            @change="change"
            @input="inputChage"
            @blur="blur"
          />
        </slot>
      </div>
    </template>
    <template #content>
      <div class="popbox" v-click-outside:[dropdownRef]="handleClose"> <slot /> </div>
    </template>
  </el-tooltip>
</template>
<script lang="ts" setup>
  import { reactive, computed, ref, nextTick } from 'vue'

  export interface Props {
    modelValue?: string | number | null | undefined
    placeholder?: string
    Id?: string | number
  }

  const props = withDefaults(defineProps<Props>(), {
    placeholder: '请输入',
  })

  const Input = ref<null | HTMLElement>(null)
  const dropdownRef = ref<null | HTMLElement>(null)
  const emits = defineEmits(['update:modelValue', 'focus', 'input', 'change', 'blur'])

  // input 值
  const modelinput = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })
  const state = reactive({
    collectIcons: [],
    visible: false,
  })

  // 弹框显示隐藏值
  const blur = () => {
    emits('blur')
  }

  const focus = () => {
    state.visible = true
    emits('focus')
  }

  const inputChage = (val: string | Number) => {
    emits('input', val)
  }

  const change = (oldvalue: string | Number) => {
    emits('change', modelinput.value)
  }

  const handleClose = (e: EventTarget) => {
    if (!Input.value.$el.contains(e.target) && !dropdownRef.value.$el.contains(e.target)) {
      state.visible = false
    }
  }

  // 关闭弹框事件
  const closeBox = () => {
    state.visible = false
    nextTick(() => {
      Input.value.blur()
      state.visible = false
    })
  }

  defineExpose({ closeBox })
</script>

<script></script>
<style lang="scss" scoped>
  .head {
    width: inherit;
    height: inherit;
    box-sizing: border-box;
  }

  .popbox {
    display: flex;
    min-width: 180px;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    max-height: 210px;
    overflow-y: auto;
  }
</style>
