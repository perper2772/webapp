<template>
  <div class="vuniv-form" :style="[state.style]" :class="[state.class]">
    <slot></slot>
  </div>
</template>
<script lang="ts" setup>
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
  defineOptions({ name: 'vunivForm' })
  const props = defineProps({})
  const state = reactive({})

  const init = () => {}

  onMounted(() => {})

  onUnmounted(() => {})
</script>
<style scoped lang="scss">
  .vuniv-form {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    border-left: 1px solid #409eff;
    border-top: 1px solid #409eff;
    width: 100%;
    border-color: var(--theme-color);
  }
</style>
