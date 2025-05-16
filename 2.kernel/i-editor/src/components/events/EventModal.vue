<template>
  <v-window
    close-on-click-modal
    style="box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.25)"
    :modal="false"
    v-model="dialogVisible"
    :title="title"
    :width="width"
    :height="height"
    align-center
    @close="props.close()"
  >
    <component :is="component" />
  </v-window>
</template>
<script setup lang="ts">
  import { ref, VNode } from 'vue'

  const props = defineProps<{
    width: string | number
    height?: string | number
    title: string
    component: () => VNode
    close: () => void
  }>()

  const dialogVisible = ref<boolean>(true)
</script>

<style lang="scss" scoped></style>
