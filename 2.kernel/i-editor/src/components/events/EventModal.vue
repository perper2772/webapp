<template>
  <v-window v-model="dialogVisible" :title="title" :width="width" :height="height" align-center @close="handleClose">
    <component :is="body" />
  </v-window>
</template>
<script setup lang="ts">
  import { ref, VNode } from 'vue'

  const props = defineProps<{
    width: string | number
    height?: string | number
    title: string
    body: () => VNode
    close: () => void
  }>()

  const dialogVisible = ref<boolean>(true)

  //销毁弹窗
  const handleClose = () => {
    props.close()
  }
</script>

<style lang="scss" scoped></style>
