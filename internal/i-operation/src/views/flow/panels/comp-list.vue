<template>
  <div class="flex-column comp-content">
    <v-title text="组件列表" size="12" icon="el#Menu" style="height: 32px"></v-title>
    <div class="comp-list">
      <el-collapse v-model="state.activeNames" @change="handleChange" style="width: 100%; flex: none">
        <el-collapse-item v-for="(item, index) in state.compAry" :name="item.key" :key="index">
          <template #title>
            <div class="flex-row group-title">
              <el-icon size="14" color="#409EFF" style="display: block">
                <Tools />
              </el-icon>
              <span style="margin-left: 2px">{{ item.name }}</span>
            </div>
          </template>
          <div class="flex-row" style="width: 100%; height: auto">
            <div v-for="cell in item.cellTypes" :key="cell.type">
              <div style="width: 140px; height: 64px; margin-left: 4px; margin-top: 4px">
                <node-view :data="cell" @mousedown="startDrag($event, cell)"></node-view>
              </div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<script setup>
  import { reactive, watch, onMounted, inject } from 'vue'
  import { VTitle } from '@e-hit/shared--modules'
  import { NODE_GROUP, SEQUENCE_GROUP, BRANCH_GROUP, CONTROL_GROUP, OTHER_GROUP } from '../cells'
  import NodeView from '../components/node-view.vue'
  import { Graph, Node } from '@antv/x6'
  import { Dnd } from '@antv/x6-plugin-dnd'
  import ELBuilder from '../model/builder'

  const props = defineProps({
    flowGraph: Graph | null,
    flowDnd: Dnd | null,
  })

  const state = reactive({
    flowGraph: props.flowGraph,
    flowDnd: props.flowDnd,
    activeNames: [],
    compAry: [NODE_GROUP, SEQUENCE_GROUP, BRANCH_GROUP, CONTROL_GROUP, OTHER_GROUP],
  })

  const handleChange = (val) => {
    // 处理折叠面板变化
  }

  /**
   * 自定义拖拽源事件
   * @param {*} e
   * @param {*} data 根据需要传入要添加的参数
   */
  const startDrag = (e, data) => {
    if (!state.flowGraph || !state.flowDnd) {
      console.warn('flowGraph or flowDnd is not initialized')
      return
    }
    //补充节点数据
    //将创建节点的配置全部放到data中

    console.log('eeeeeeeee', e)
    console.log('datadatadata', data)
    const node = ELBuilder.createELNode(data.type)
    const node1 = state.flowGraph.createNode(data.node)
    console.log('node1node1node1', node1)
    console.log('nodenodenodenodenodenode', node)
    /*
      const node = state.flowGraph.createNode({
          shape: data.shape, // 必须与注册的 shape 一致
          data: { ...data }, // 传递业务数据
          ports: { ...ports },
      })
      */
    state.flowDnd.start(node1, e)
  }

  onMounted(() => {
    state.compAry.forEach((item) => {
      state.activeNames.push(item.key)
    })
  })

  // 监听flowGraph和flowDnd的变化
  watch(
    () => props,
    (newVal) => {
      state.flowGraph = newVal.flowGraph
      state.flowDnd = newVal.flowDnd
    },
    { deep: true }
  )
</script>

<style scoped lang="scss">
  .comp-content {
    width: 100%;
    height: 100%;
  }
  .comp-list {
    width: 100%;
    height: calc(100% - 32px);
    overflow-y: auto;
    flex: none;
  }
  .group-title {
    height: 100%;
    width: 100%;
    padding-left: 2px;
    justify-content: flex-start;
    align-content: center;
    align-items: center;
    font-size: 12px;
  }
  .graph-panel {
    width: calc(100% - 300px);
    height: 100%;
  }
  :deep(.el-collapse-item__content) {
    padding-bottom: 8px;
  }
  :deep(.el-collapse-item__header) {
    height: 32px;
  }
</style>
