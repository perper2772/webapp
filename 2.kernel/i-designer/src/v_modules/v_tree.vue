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
      :check-strictly="module.options.checkStrictly"
      :default-expand-all="module.options.defaultExpandAll"
      :default-expanded-keys="module.options.exkeys"
      :default-checked-keys="module.options.ckkeys"
      class="tree-line"
      :class="{ 'hide-expand': module.options.hideExpandIcon }"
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
  // 树样式

  .tree-line {
    height: 100%;
    width: 100%;
    :deep(.el-tree-node) {
      position: relative;
    }

    :deep(.el-tree-node__children) {
      padding-left: 16px; // 缩进量
    }

    // 显示折叠按钮时的竖线
    :deep(.el-tree-node::before) {
      content: '';
      height: 100%;
      width: 1px;
      position: absolute;
      left: 18px; //left: -16px;
      top: -26px;
      border-width: 1px;
      border-left: 1px solid #ccc;
    }
    // 当前层最后⼀个节点的竖线⾼度固定
    :deep(.el-tree-node:last-child::before) {
      height: 38px;
    }

    // 显示折叠按钮时的横线
    :deep(.el-tree-node::after) {
      content: '';
      width: 14px;
      height: 20px;
      position: absolute;
      left: 18px;
      top: 12px;
      border-width: 1px;
      border-top: 1px solid #ccc;
    }

    // 去掉最顶层的虚线
    & > :deep(.el-tree-node::after) {
      border-top: none;
    }
    & > :deep(.el-tree-node::before) {
      border-left: none;
    }

    // 展开关闭的icon
    :deep(.el-tree-node__expand-icon) {
      font-size: 16px;
      :deep(&.is-leaf) {
        color: transparent;
      }
    }

    // 当节点没有展开按钮时，将展开按钮的宽度设置为0
    :deep(.el-tree-node__expand-icon.is-leaf) {
      width: 0px;
      margin-right: 0;
    }

    // 如果需要进一步调整没有子节点的节点内容宽度
    :deep(.el-tree-node.is-leaf > .el-tree-node__content) {
      .el-tree-node__expand-icon {
        width: 0;
        margin-right: 0;
      }
    }

    //展开后的指示线位置改变
    &.hide-expand {
      :deep(.el-tree-node__expand-icon) {
        display: none !important;
      }

      :deep(.el-tree-node__content) {
        padding-left: 8px;
        margin-left: -10px;
      }
      :deep(.el-tree-node) {
        padding-left: 0;

        &::before {
          height: 100%;
          width: 1px;
          left: -16px;
          top: -26px;
          border-width: 1px;
        }

        &::after {
          left: -16px;
          width: 30px;
        }

        .el-tree-node__content {
          padding-left: 8px;
        }
      }
      :deep(.el-tree-node:last-child::before) {
        height: 38px !important;
      }
    }
  }
</style>
