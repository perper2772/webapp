<template>
  <router-view />
</template>

<script lang="ts" setup>
  console.log(`VITE_APP_ENVenv`, import.meta.env)
  console.log(`output->import.meta.env`, import.meta.env.VITE_APP_ENV)
</script>
