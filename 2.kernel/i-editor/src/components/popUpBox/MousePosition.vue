<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-27 17:17:36
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-30 09:47:46
 * @FilePath: \webapp\2.kernel\i-editor\src\components\popUpBox\MousePosition.vue
 * @Description: 下拉框-根据鼠标位置弹出
-->
<template>
  <div class="MousePosition">
    <DropDownBox :data="state.data" :label="state.label"></DropDownBox>
  </div>
</template>

<script setup lang="ts">
  import { reactive, defineAsyncComponent } from 'vue'
  const DropDownBox = defineAsyncComponent(() => import('./DropDownBox.vue'))
  const state = reactive({
    data: [],
    label: '',
  })
</script>

<style scoped lang="scss">
  .MousePosition {
  }
</style>
