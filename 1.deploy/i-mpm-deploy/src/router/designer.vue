<template>
  <designForm ref="designFormRef" />
</template>

<script setup>
  import { designForm, displayForm } from '@e-hit/shared--i-designer'
  import { ref } from 'vue'

  const designFormRef = ref('')
</script>

<style lang="scss" scoped></style>
