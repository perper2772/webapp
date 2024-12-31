<template>
  <div
    class="v-form"
    :style="[
      {
        /*'border-color': theme.color*/
      },
      state.style,
    ]"
    :class="[state.class]"
  >
    <slot></slot>
  </div>
</template>
<script setup>
  import { reactive, getCurrentInstance, computed, onMounted, onUnmounted } from 'vue'

  const props = defineProps({})
  const state = reactive({})

  const init = () => {}

  onMounted(() => {})

  onUnmounted(() => {})
</script>
<style scoped rel="stylesheet/scss" lang="scss">
  .v-form {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    border-left: 1px solid #dcdfe6;
    border-top: 1px solid #dcdfe6;
    width: 100%;
    -webkit-user-select: auto;
    -moz-user-select: auto;
    -ms-user-select: auto;
    user-select: auto;
  }
</style>
