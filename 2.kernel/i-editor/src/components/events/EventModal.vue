<template>
  <v-window v-model="dialogVisible" :title="title" :width="width" :height="height" align-center @close="props.close()">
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
