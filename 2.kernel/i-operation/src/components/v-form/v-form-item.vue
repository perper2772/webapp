<template>
  <div
    class="v-form-item flex-row"
    :style="[{ /*'border-color': theme.color,*/ width: state.width }, state.style]"
    :class="[state.class]"
  >
    <div v-if="state.label" class="v-form-label" :style="{ left: 0, /*'border-color': theme.color,*/ width: state.labelWidth }">
      {{ state.label }}
    </div>
    <div class="v-form-value" :style="{ left: state.labelWidth, width: 'calc(100% - ' + state.labelWidth + ')' }">
      <slot></slot>
    </div>
  </div>
</template>
<script setup>
  import { reactive, onMounted, onUnmounted, watch } from 'vue'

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
  .v-form-item {
    min-height: 30px;
    height: auto;
    position: relative;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    border-right: 1px solid #dcdfe6;
    border-bottom: 1px solid #dcdfe6;
    user-select: auto;
  }

  .v-form-label {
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
    font-size: 12px;
    font-weight: 700;
    color: #000;
    //background: rgb(160, 207, 255);
    border-right: 1px solid #dcdfe6;
    padding-left: 4px;
    padding-right: 4px;
    -webkit-user-select: auto;
    -moz-user-select: auto;
    -ms-user-select: auto;
    user-select: auto;
  }
  .v-form-value {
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
    font-size: 12px;
    padding-left: 4px;
    padding-right: 4px;
    -webkit-user-select: auto;
    -moz-user-select: auto;
    -ms-user-select: auto;
    user-select: auto;
    white-space: normal;
    word-wrap: break-word;
    word-break: break-all;
  }
</style>
