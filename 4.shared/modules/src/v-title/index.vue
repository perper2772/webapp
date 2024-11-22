<template>
  <div class="v-title" :style="[{ 'border-color': theme.color }, props.style]">
    <div class="v-title-left">
      <slot name="left"></slot>
      <v-icon
        v-if="props.icon"
        :value="props.icon"
        :size="props.size ? props.size + 'px' : '12px'"
        :color="theme.color"
        class="v-title-icon"
      />
      <span v-if="props.text" class="v-title-text" :style="{ 'font-size': props.size ? props.size + 'px' : '12px' }">{{
        props.text
      }}</span>
    </div>
    <div class="v-title-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>
<script setup>
  import { onMounted, onUnmounted } from 'vue'
  defineOptions({ name: 'v-title' })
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
  .v-title {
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
  .v-title-left {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
  }
  .v-title-right {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
  }
  .v-title-icon {
    display: inline-block;
    font-size: 12px;
    color: #409eff;
    margin-right: 2px;
  }
  .v-title-text {
    display: inline-block;
    font-size: 12px;
    color: #303133;
  }
</style>
