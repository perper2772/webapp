<template>
  <div
    class="tree_container"
    :style="{
      height: module.options.height,
      width: module.options.width,
    }"
  >
    <el-tree
      ref="tree"
      :data="module.options.data"
      :props="module.options.defaultProps"
      show-checkbox
      :expand-on-click-node="false"
      :node-key="module.options.nodeKey"
      :default-expanded-keys="module.options.exkeys"
      :default-checked-keys="module.options.ckkeys"
    >
      <template v-slot="node">
        <div class="tree-node">
          <div class="tree-node-name">
            <!-- <v-icon :value="node.data.menuIcon" /> -->
            <!-- <span style="display: inline-block; width: 2px"></span> -->
            <span style="display: inline-block">{{ node.data.labelName }}</span>
          </div>
        </div>
      </template>
    </el-tree>
  </div>
</template>
<script>
  import { computed, defineComponent, getCurrentInstance, inject } from 'vue'
  export default defineComponent({
    name: 'v_tree',
    props: {
      module: {
        type: Object,
        default: null,
      },
      model: {
        type: Object,
      },
    },
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      return {}
    },
  })
</script>

<style lang="scss" scoped>
  .tree_container {
    :deep(.el-tree) {
      height: var(--tree-height, 100%);
      width: var(--tree-width, 100%);

      // 增强滚动条样式
      &::-webkit-scrollbar {
        width: 6px;
        height: 6px;
        background-color: #f5f5f5;
      }

      &::-webkit-scrollbar-thumb {
        border-radius: 4px;
        background: rgba(0, 0, 0, 0.2);
      }
    }

    .tree-node {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex: 1;

      .tree-node-name {
        display: inline-flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;

        .v-icon {
          width: var(--theme-font-size);
        }

        .tree-node-label {
          font-size: var(--theme-font-size);
        }
      }

      .tree-node-right {
        display: flex;
        display: inline-flex;
        display: -webkit-flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        padding-right: 10px;
      }
    }
  }
</style>
