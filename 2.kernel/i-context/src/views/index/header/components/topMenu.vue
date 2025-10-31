<template>
  <div style="overflow: hidden">
    <el-menu
      :default-active="activeIndex"
      class="header-menu"
      mode="horizontal"
      text-color="#fff"
      @select="handleSelect"
      popper-class="header-menu-popover"
    >
      <template v-for="item in menuTree.filter((it) => it.menuState !== 'N')" :key="item.menuCode">
        <subMenu v-if="item.children" :index="item.menuCode" :item="item" />
        <el-menu-item v-else :index="item.menuCode">
          <v-icon :value="item.menuIcon" style="margin-right: 8px" />
          <div>{{ item.menuName }}</div>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script setup>
  import { VScrollPane, VIcon } from '@e-hit/shared--modules'
  import { ref, computed, h } from 'vue'
  import { useViewStore } from '@e-hit/shared--stores'
  import subMenu from './subMenu.vue'
  import { useAppStore } from '@e-hit/shared--stores'
  import { useRouter, useRoute } from 'vue-router'
  import { generateRoute } from '../../../../router'
  const AppStore = useAppStore()
  const router = useRouter()
  const route = useRoute()

  const theme = computed(() => AppStore.GET_THEME())

  const menuTree = computed(() => useViewStore().GET_TREE())

  const activeIndex = computed(() => route.name)

  const handleSelect = (menucode) => {
    generateRoute(menucode, {}, null, router)
  }
</script>

<style lang="scss" scoped></style>
