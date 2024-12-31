<template>
  <div class="vuniv-form-item flex-row" :style="[{ width: state.width }, state.style]" :class="[state.class]">
    <div v-if="state.label" class="univ-form-label" :style="{ left: 0, width: state.labelWidth }">
      {{ state.label }}
    </div>
    <div class="univ-form-value" :style="{ left: state.labelWidth, width: 'calc(100% - ' + state.labelWidth + ')' }">
      <slot></slot>
    </div>
  </div>
</template>
<script setup>
  import {
    inject,
    ref,
    unref,
    toRefs,
    reactive,
    defineComponent,
    getCurrentInstance,
    computed,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
    watch,
    nextTick,
  } from 'vue'
  const { proxy } = getCurrentInstance()
  const _this = proxy
  defineOptions({ name: 'vunivFormItem' })

  const props = defineProps({
    label: {
      type: String,
      default: () => '',
    },
    width: {
      type: String,
      default: () => '100%',
    },
    labelWidth: {
      type: String,
      default: () => '80px',
    },
  })
  const state = reactive({
    label: props.label,
    width: props.width,
    labelWidth: props.labelWidth,
  })
  watch(
    () => props,
    (newVal, oldVal) => {
      state.label = props.label
      state.width = props.width
      state.labelWidth = props.labelWidth
    },
    { deep: true }
  )
  const init = () => {}

  onMounted(() => {})

  onUnmounted(() => {})
</script>
<style scoped rel="stylesheet/scss" lang="scss">
  .vuniv-form-item {
    min-height: 30px;
    position: relative;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    border-right: 1px solid #409eff;
    border-bottom: 1px solid #409eff;
    border-color: var(--theme-color);
  }

  .univ-form-label {
    width: 120px;
    height: 100%;
    position: absolute;
    //min-height: 30px;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: flex-end;
    align-items: center;
    font-size: var(--theme-font-size);
    font-weight: 700;
    color: #000;
    //background: rgb(160, 207, 255);
    border-right: 1px solid #409eff;
    padding-left: 4px;
    padding-right: 4px;
    border-color: var(--theme-color);
  }
  .univ-form-value {
    width: calc(100% - 120px);
    height: 100%;
    position: absolute;
    //min-height: 30px;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    color: #000;
    background-color: #fff;
    //border: 0.5px solid #409EFF;
    font-size: var(--theme-font-size);
    padding-left: 4px;
    padding-right: 4px;
  }
</style>
