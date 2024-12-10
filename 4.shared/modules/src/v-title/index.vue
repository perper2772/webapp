<template>
  <div class="vTitle" :style="[{ 'border-color': theme.color }, props.style]">
    <div class="vTitle-left">
      <slot name="left"></slot>
      <v-icon
        v-if="props.icon"
        :value="props.icon"
        :size="props.size ? props.size + 'px' : '12px'"
        :color="theme.color"
        class="vTitle-icon"
      />
      <span v-if="props.text" class="vTitle-text" :style="{ 'font-size': props.size ? props.size + 'px' : '12px' }">{{
        props.text
      }}</span>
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
  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  const props = defineProps({
    text: [String, undefined],
    icon: {
      type: String,
      default: '',
    },
    size: [String, Number],
    style: {
      type: Object,
      default: {},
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
    align-content: center;
    width: 100%;
    height: auto;
    font-size: 12px;
    font-weight: bold;
    border-bottom: 0.5px solid #409eff;
    padding-top: 2px;
    padding-bottom: 2px;
  }
  .vTitle-left {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
  }
  .vTitle-right {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
  }
  .vTitle-icon {
    display: inline-block;
    font-size: 12px;
    color: #409eff;
    margin-right: 2px;
  }
  .vTitle-text {
    display: inline-block;
    font-size: 12px;
    color: #303133;
  }
</style>
