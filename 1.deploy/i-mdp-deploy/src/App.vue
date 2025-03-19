<template>
  <router-view />
</template>
<script setup lang="ts">
  import { onMounted } from 'vue'
  onMounted(() => {})
  import { useRouter, useRoute } from 'vue-router'
  const router = useRouter()
</script>

<style lang="scss"></style>
