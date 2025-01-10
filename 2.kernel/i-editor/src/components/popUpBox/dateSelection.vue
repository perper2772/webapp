<template>
  <div class="date-selector">
    <date-picker v-model="selectedDate" :format="format"></date-picker>
  </div>
</template>

<script setup>
  import { ref, defineProps } from 'vue'

  const props = defineProps({
    format: {
      type: String,
      default: 'yyyy-MM-dd',
    },
  })

  const selectedDate = ref(new Date())
</script>

<style scoped></style>
