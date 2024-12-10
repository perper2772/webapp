<template>
  <div class="vTitle">
    <div class="vTitle-left">
      <div v-if="required" class="vTitle-required">*</div>
      <slot name="left"></slot>
      <v-icon v-if="props.icon" :value="props.icon" :size="props.size ? props.size + 'px' : ''" class="vTitle-icon" />
      <div v-if="props.text" class="vTitle-text" :style="{ 'font-size': props.size ? props.size + 'px' : '' }">{{
        props.text
      }}</div>
      <slot></slot>
    </div>
    <div class="vTitle-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>
<script setup>
  import { onMounted, onUnmounted } from 'vue'
  defineOptions({ name: 'vTitle' })
  import { VIcon } from '@e-hit/shared--modules'

  const props = defineProps({
    text: [String, undefined],
    icon: {
      type: String,
      default: 'Tickets',
    },
    size: [String, Number],
    required: {
      type: Boolean,
      default: false,
    },
  })

  onMounted(() => {})

  onUnmounted(() => {})
</script>
<style scoped rel="stylesheet/scss" lang="scss">
  .vTitle {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    font-size: var(--v-base-font-size);
    font-weight: bold;
    border-bottom: 0.5px solid #409eff;
    padding-top: 2px;
    padding-bottom: 2px;
    border-color: var(--theme-color);
  }
  .vTitle-required {
    color: red;
    margin-right: 6px;
  }
  .vTitle-left {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    justify-content: flex-start;
    align-items: center;
  }
  .vTitle-right {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    justify-content: flex-start;
    align-items: center;
  }
  .vTitle-icon {
    font-size: var(--v-base-font-size);
    color: var(--theme-color);
    margin-right: 2px;
  }
  .vTitle-text {
    display: inline-block;
    font-size: var(--v-base-font-size);
    color: #303133;
  }
</style>
