<!--
 * @Author: actor
 * @Date: 2024-12-04 14:36:23
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-04 17:00:32
 * @FilePath: \webapp\1.deploy\i-openform-deploy\src\App.vue
 * @Description: 
-->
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
