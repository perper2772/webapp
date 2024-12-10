<template>
  <router-view />
</template>
<script setup lang="ts">
  import { onMounted } from 'vue'
  onMounted(() => {})
</script>

<style lang="scss">
  body {
    height: 100%;
    width: 100%;
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    font-family:
      Helvetica Neue,
      Helvetica,
      PingFang SC,
      Hiragino Sans GB,
      Microsoft YaHei,
      Arial,
      sans-serif;
    margin: 0;
    padding: 0;
  }
  html {
    height: 100%;
    box-sizing: border-box;
  }
  #app {
    height: 100%;
  }
</style>
