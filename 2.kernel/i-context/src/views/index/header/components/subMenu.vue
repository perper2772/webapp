<template>
  <el-sub-menu :index="item.menuCode">
    <template #title>
      <v-icon :value="item.menuIcon" />
      <span>{{ item.menuName }}</span>
    </template>
    <!-- <sub-menu v-for="item in item.children" :key="item.menuCode" :item="item" /> -->
    <template v-for="it in item.children" :key="it.menuCode">
      <el-menu-item v-if="!it.children" :index="it.menuCode">
        <v-icon :value="it.menuIcon" />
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
  .el-sub-menu__title .v-icon,
  .el-menu-item .v-icon {
    margin-right: var(--small-padding);
    width: 20px;
    color: white;
    font-size: var(--font-size);

    :deep(img) {
      width: 1.4rem;
      vertical-align: middle;
    }
  }
  .el-sub-menu__title .v-icon {
    margin-right: 0;
  }
</style>
