<template>
  <el-menu
    :default-active="activeIndex"
    class="top-menu"
    mode="horizontal"
    :background-color="theme.color"
    text-color="#fff"
    active-text-color="#ffd04b"
    @select="handleSelect"
    :ellipsis="false"
    popper-class="top-menu-popover"
  >
    <v-scroll-pane class="tabs-view-wrapper" ref="scrollPane">
      <template v-for="item in menuTree" :key="item.menuCode">
        <subMenu v-if="item.children" :index="item.menuCode" :item="item" />
        <el-menu-item v-else :index="item.menuCode">
          <v-icon :value="item.menuIcon" class="menu-icon" />
          <div>{{ item.menuName }}</div>
        </el-menu-item>
      </template>
    </v-scroll-pane>
  </el-menu>
</template>

<script setup>
  import { VScrollPane, VIcon } from '@e-hit/shared--modules'
  import { ref, computed, h } from 'vue'
  import { useViewStore } from '@e-hit/shared--stores'
  import subMenu from './subMenu.vue'
  import { message } from '@e-hit/shared--utils'
  import { useAppStore } from '@e-hit/shared--stores'
  import { useRouter } from 'vue-router'
  import { generateRoute } from '../../../../router'
  const AppStore = useAppStore()
  const router = useRouter()

  const theme = computed(() => AppStore.GET_THEME())
  const menuTree = computed(() => useViewStore().GET_TREE())

  const activeIndex = ref('1')

  const handleSelect = (menucode) => {
    generateRoute(menucode, {}, null, router)
  }
</script>
