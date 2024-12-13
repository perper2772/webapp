<template>
  <el-menu
    :default-active="activeIndex"
    class="top-menu"
    mode="horizontal"
    :background-color="theme.color"
    text-color="#fff"
    active-text-color="#ffd04b"
    @select="handleSelect"
  >
    <v-scroll-pane class="tabs-view-wrapper" ref="scrollPane">
      <template v-for="item in menuTree" :key="item.menuCode">
        <subMenu v-if="item.children" :index="item.menuCode" :item="item" />
        <el-menu-item v-else :index="item.menuCode">{{ item.menuName }}</el-menu-item>
      </template>
    </v-scroll-pane>
  </el-menu>
</template>

<script setup>
  import { VScrollPane, VIcon } from '@e-hit/shared--modules'
  import menusJSON from '../../adminMenu.json'
  import { ref, computed, h } from 'vue'
  import { useViewStore } from '@e-hit/shared--stores'
  import subMenu from './subMenu.vue'
  import { message } from '@e-hit/shared--utils'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'

  // message('ddddddd', 'error')
  const { theme } = useTheme()
  console.log('ttttttttttttt', theme)

  const visitedViews = computed(() => {
    const ViewStore = useViewStore()
    return ViewStore.GET_TAB_VIEWS()
  })
  const menuTree = computed(() => useViewStore().GET_TREE())

  const activeIndex = ref('1')

  const handleSelect = () => {}

  const elSubMenu = (item) => {
    return h('el-menu-item', {
      index: item.menuCode,
      title: item.menuName,
    })
  }

  // const
</script>
<style lang="scss" scoped>
  .top-menu {
    height: 100%;
    background-color: #545c64;
    .top-menu-item {
      min-width: 80px;
      padding: 0 10px;
    }
  }
</style>
