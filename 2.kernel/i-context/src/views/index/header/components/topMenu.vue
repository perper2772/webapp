<template>
  <div class="header-menu-container">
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
          <v-icon :value="item.menuIcon" style="margin-right: 6px" size="14px" />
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

<style lang="scss" scoped>
  .header-menu-container {
    overflow: hidden;
    :deep(.header-menu) {
      width: 100%;
      height: 100%;
      background: var(--theme-color);
      border: none;
      .el-menu-item,
      .el-sub-menu__title {
        height: 30px !important;
        line-height: 30px !important;
        font-size: 14px;
        border: none !important;
        border-radius: 4px;
        margin: 2px;
        padding: 0 28px 0 15px;
        &:hover {
          background: #fff;
          color: var(--theme-color) !important;
          .v-icon {
            color: var(--theme-color) !important;
          }
        }
        .el-icon {
          right: 12px;
        }
      }

      .is-active .el-sub-menu__title {
        color: var(--theme-color) !important;
        background: #fff;
        .v-icon {
          color: var(--theme-color) !important;
        }
      }

      .el-menu-item.is-active {
        color: var(--theme-color) !important;
        background: #fff;
        .v-icon {
          color: var(--theme-color) !important;
        }
      }

      .el-sub-menu__icon-arrow {
        font-size: 14px;
      }
      .v-icon {
        color: #fff;
      }
    }
  }
</style>
