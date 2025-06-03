<!--
 * @Description: 基础字典
-->
<template>
  <v-main>
    <div class="basi-dict">
      <!-- 左侧菜单栏目 -->
      <div class="left">
        <Left />
      </div>
      <!-- 右侧主体内容 -->
      <div class="right">
        <Right />
      </div>
    </div>
  </v-main>
</template>
<script setup lang="ts">
  import Left from './Left.vue'
  import Right from './Right.vue'
</script>
<style lang="scss" scoped>
  .basi-dict {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    .left {
      width: 480px;
      height: 100%;
      margin-right: 5px;
    }
    .right {
      flex: 1;
      width: 0;
    }
  }
</style>
