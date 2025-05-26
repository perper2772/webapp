<template>
  <div class="content flex-row">
    <Tools :flowGraph="state.flowGraph" :flowDnd="state.flowDnd" />

    <div class="flex-column" style="width: calc(100% - 300px); height: 100%">
      <v-title text="流程编辑" size="12" icon="el#Menu" style="height: 32px"></v-title>
      <div class="graph-context flex-row" style="width: 100%; height: calc(100% - 32px)">
        <div ref="container" id="graph-container"></div>
        <TeleportContainer />
        <!-- 必须添加 -->
      </div>
    </div>

    <Config :flowGraph="state.flowGraph" />
    <el-select
      v-if="showDropdown"
      :style="{ position: 'fixed', width: '210px', top: `${dropdownPosition.y}px`, left: `${dropdownPosition.x}px` }"
      placeholder="选择要添加的节点"
      @change="handleNodeSelect"
    >
      <el-option v-for="item in nodeTemplates" :key="item.id" :label="item.label" :value="item.id" />
    </el-select>
  </div>
</template>

<script setup>
  import { defineComponent, ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'
  import { VTitle } from '@e-hit/shared--modules'
  import { Graph, Shape } from '@antv/x6'
  import { getTeleport } from '@antv/x6-vue-shape'
  import { registerNode } from './cells'
  import flowJSON from './json.json'
  import Tools from './panels/tool.vue'
  import { flowOptions } from './common/options'
  import registerEvents from './common/events'
  import { registerUse } from './common/registerUse'
  import Config from './panels/config/config.vue'

  const TeleportContainer = defineComponent(getTeleport())
  const container = ref(null)

  const state = reactive({
    flowGraph: null,
    flowDnd: null,
  })

  const nodeTemplates = [
    { label: '串行', value: 111111 },
    { label: '并行', value: 222222 },
  ]

  const showDropdown = ref(false)

  const dropdownPosition = ref({ x: 0, y: 0 })

  const selectedEdge = ref({})

  const createFlowGraph = () => {
    if (!container.value) {
      return
    }
    // 基础配置
    state.flowGraph = new Graph(flowOptions(container.value))
    //插件
    registerUse(state.flowGraph)

    //  注册事件
    registerEvents(state.flowGraph)

    registerNode()

    console.log(`output->flowJSON`, flowJSON)
    state.flowGraph.fromJSON(flowJSON)
  }

  const handleNodeSelect = (nodeId) => {
    const edge = selectedEdge.value
    if (!edge) return

    const source = edge.getSource()
    const target = edge.getTarget()

    const newNodeData = nodeTemplates.find((n) => n.id === nodeId)
    const midPoint = edge.getPointAtRatio(0.5)

    const newNode = graph.addNode({
      x: midPoint.x - 40,
      y: midPoint.y - 20,
      width: 80,
      height: 40,
      label: newNodeData.label,
      data: newNodeData,
    })
  }

  const resize = () => {
    // 添加具体的resize逻辑
  }

  const initializer = () => {
    window.addEventListener('resize', resize)
    resize()
  }

  const cleanup = () => {
    window.removeEventListener('resize', resize)
  }

  onMounted(() => {
    createFlowGraph()
    initializer()
  })

  onUnmounted(() => {
    cleanup()
  })
</script>

<style scoped lang="scss">
  .content {
    width: 100%;
    height: 100%;
  }
  .comp-panel {
    width: 300px;
    height: 100%;
  }
</style>
