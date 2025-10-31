<template>
  <el-sub-menu :index="item.menuCode">
    <template #title>
      <v-icon :value="item.menuIcon" style="margin-right: 8px" color="#fff" />
      <span>{{ item.menuName }}</span>
    </template>
    <template v-for="it in item.children.filter((it) => it.menuState !== 'N')" :key="it.menuCode">
      <el-menu-item v-if="!it.children" :index="it.menuCode">
        <span class="mark"></span>
        <span>{{ it.menuName }}</span>
      </el-menu-item>
      <sub-menu v-else :item="it" />
    </template>
  </el-sub-menu>
</template>

<script setup>
  const props = defineProps({
    item: {
      type: Object,
      default: {},
    },
  })
</script>
<style lang="scss" scoped>
  .mark {
    width: 6px;
    height: 6px;
    background: var(--theme-color);
    border-radius: 50%;
    margin-right: 10px;
  }
</style>
