<template>
  <div ref="adaptor" class="v-adaptor">
    <template v-if="props.data.layout == 'singlepanel'">
      <view-render v-model="props.data" :render-type="props.renderType"></view-render>
    </template>
    <template v-if="props.data.layout == 'drawpanel'">
      <view-canvas v-model="props.data.children" :z-index="props.zIndex" :render-type="props.renderType"></view-canvas>
    </template>
    <template v-if="props.data.layout == 'tabpanel'">
      <view-tabs v-model="props.data.children" :z-index="props.zIndex" :render-type="props.renderType"> </view-tabs>
    </template>
    <template v-if="props.data.layout == 'gridpanel'">
      <view-grid v-model="props.data.children" :z-index="props.zIndex" :render-type="props.renderType"> </view-grid>
    </template>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  import ViewCanvas from './view-canvas.vue'
  import ViewRender from './view-render.vue'
  import ViewTabs from './view-tabs.vue'
  import ViewGrid from './view-grid.vue'
  const adaptor = ref(null)
  const props = defineProps({
    data: {
      type: Object,
      default: function () {
        return {}
      },
    },
    zIndex: {
      type: [String, Number],
      default: function () {
        return ''
      },
    },
    renderType: {
      type: [String],
      default: function () {
        return ''
      },
    },
  })
</script>
<style lang="scss" scoped>
  .v-adaptor {
    width: 100%;
    height: 100%;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.12);
    border-radius: 5px;
  }
</style>
