<template>
  <div class="tool-panel">
    <el-popover placement="right" trigger="click" ref="popoverRef">
      <template #reference>
        <el-button style="margin-right: 16px">新增 Node</el-button>
      </template>
      <div v-for="item in toolList" class="node-item" :key="item.type" @click="createNode(item)"> {{ item.label }}</div>
    </el-popover>
  </div>
</template>
<script setup lang="ts">
  import { getCurrentInstance, ref } from 'vue'
  import { NODE_GROUP, SEQUENCE_GROUP, BRANCH_GROUP, CONTROL_GROUP, OTHER_GROUP } from '../cells'
  import { Graph, Node } from '@antv/x6'
  import { Dnd } from '@antv/x6-plugin-dnd'

  const instances = getCurrentInstance()
  const proxy = instances?.proxy

  console.log(`output->proxy`)
  const props = defineProps({
    flowGraph: Graph | null,
    flowDnd: Dnd | null,
  })

  const toolList = [NODE_GROUP, SEQUENCE_GROUP, BRANCH_GROUP, CONTROL_GROUP, OTHER_GROUP].map((group) => group.cellTypes).flat(1)

  console.log(`output->toolList`, toolList)

  const popoverRef = ref(null)

  const createNode = (item) => {
    console.log(`output->item`, item)
    popoverRef.value?.hide()

    props.flowGraph.addNode({
      x: 200,
      y: 160,
      shape: item.type,
    })
  }
</script>

<style scoped lang="scss">
  .tool-panel {
    display: flex;
    position: fixed;
    bottom: 0;
    left: 6vw;
    background: white;
    padding: 12px 6px;
    border-radius: 8px;
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
    z-index: 10;
    user-select: none;
  }
  .node-item {
    padding: 6px 12px;
    border-radius: 4px;
    margin: 4px 0;
    border-bottom: 1px solid #f5f5f5;
    cursor: pointer;
    user-select: none;

    &:hover {
      background: #f5f5f5;
    }
  }
</style>
